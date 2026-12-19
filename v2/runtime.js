/* 小程序网页壳：让 miniprogram/ 里的页面原样在浏览器里跑。
 * 由 tools/build_web.py 打包，window.__MP__ 里放着所有模块、WXML、页面配置。
 * 只实现了本小程序用到的组件和 wx 接口。 */
(function () {
  'use strict';
  var MP = window.__MP__;
  var morphdom = window.morphdom;
  var NAV_H = 44;
  var STALL_MS = 6000;

  // ---------------- 模块（CommonJS） ----------------
  var cache = {};
  function norm(path) {
    var out = [];
    path.split('/').forEach(function (p) {
      if (!p || p === '.') return;
      if (p === '..') out.pop(); else out.push(p);
    });
    return out.join('/').replace(/\.js$/, '');
  }
  function dirOf(p) { var i = p.lastIndexOf('/'); return i < 0 ? '' : p.slice(0, i); }
  function requireFrom(base) {
    return function (req) {
      var p = req.charAt(0) === '/' ? norm(req) : norm(dirOf(base) + '/' + req);
      return load(p);
    };
  }
  function load(p) {
    if (cache[p]) return cache[p].exports;
    var fn = MP.modules[p] || MP.modules[p + '/index'];
    if (!fn) throw new Error('module not found: ' + p);
    var mod = { exports: {} };
    cache[p] = mod;
    fn(requireFrom(p), mod, mod.exports);
    return mod.exports;
  }

  // ---------------- 小工具 ----------------
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function clone(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }
  function camel(s) { return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }
  function rpx(s) {
    return String(s).replace(/(-?\d*\.?\d+)rpx/g, 'calc(var(--rpx) * $1)')
      .replace(/(\d*\.?\d+)vh/g, 'calc((100vh - var(--nav-h)) * $1 / 100)');
  }
  function parseUrl(url) {
    var q = {}, i = url.indexOf('?'), path = i < 0 ? url : url.slice(0, i);
    if (i >= 0) url.slice(i + 1).split('&').forEach(function (kv) {
      if (!kv) return;
      var j = kv.indexOf('=');
      q[decodeURIComponent(j < 0 ? kv : kv.slice(0, j))] = j < 0 ? '' : decodeURIComponent(kv.slice(j + 1));
    });
    return { route: norm(path), query: q };
  }
  function setPath(obj, path, val) {
    var keys = [];
    path.replace(/\[(\d+)\]|([^.[\]]+)/g, function (_, n, k) { keys.push(n !== undefined ? +n : k); });
    var o = obj;
    for (var i = 0; i < keys.length - 1; i++) {
      if (o[keys[i]] == null || typeof o[keys[i]] !== 'object') o[keys[i]] = typeof keys[i + 1] === 'number' ? [] : {};
      o = o[keys[i]];
    }
    o[keys[keys.length - 1]] = val;
  }

  // ---------------- WXML 解析 ----------------
  function parseWxml(src) {
    src = src.replace(/<!--[\s\S]*?-->/g, '');
    var root = { tag: '#root', attrs: {}, children: [] };
    var stack = [root];
    var re = /<\/?([a-zA-Z][\w-]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>|([^<]+)/g;
    var m;
    while ((m = re.exec(src))) {
      var top = stack[stack.length - 1];
      if (m[4] !== undefined) {
        if (m[4].trim()) top.children.push({ text: m[4].replace(/\s+/g, ' ') });
        continue;
      }
      if (m[0].charAt(1) === '/') { if (stack.length > 1) stack.pop(); continue; }
      var node = { tag: m[1], attrs: {}, children: [] };
      var ar = /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g, a;
      while ((a = ar.exec(m[2] || ''))) node.attrs[a[1]] = a[2] !== undefined ? a[2] : (a[3] !== undefined ? a[3] : true);
      top.children.push(node);
      if (!m[3] && !/^(image|input|icon)$/.test(m[1])) stack.push(node);
    }
    return root;
  }
  var tplCache = {};
  function template(path) {
    if (!tplCache[path]) tplCache[path] = parseWxml(MP.wxml[path] || '');
    return tplCache[path];
  }

  // ---------------- 表达式 ----------------
  var fnCache = {};
  var scopeHandler = {
    has: function () { return true; },
    get: function (t, k) { return k === Symbol.unscopables ? undefined : t[k]; }
  };
  function evalExpr(expr, scope) {
    var f = fnCache[expr];
    if (!f) {
      try { f = fnCache[expr] = new Function('s', 'with(s){return (' + expr + ')}'); }
      catch (e) { console.warn('bad expr', expr); f = fnCache[expr] = function () { return ''; }; }
    }
    try { return f(new Proxy(scope, scopeHandler)); } catch (e) { return undefined; }
  }
  // 只有一个 {{}} 时返回原值，否则拼字符串
  function val(raw, scope) {
    if (raw === true) return true;
    var m = /^\s*\{\{([\s\S]*?)\}\}\s*$/.exec(raw);
    if (m && raw.indexOf('{{', 2) < 0) return evalExpr(m[1], scope);
    return raw.replace(/\{\{([\s\S]*?)\}\}/g, function (_, e) {
      var v = evalExpr(e, scope);
      return v == null ? '' : v;
    });
  }

  // ---------------- 实例 ----------------
  var instances = {};
  var nextId = 1;
  function makeInstance(kind, def, path) {
    var inst = { __id: 'i' + (nextId++), __kind: kind, __path: path, __def: def, data: {} };
    instances[inst.__id] = inst;
    return inst;
  }

  // ---------------- 渲染 ----------------
  var TAGS = { view: 'div', text: 'span', 'scroll-view': 'div', 'cover-view': 'div', label: 'label', navigator: 'a', button: 'button', icon: 'span', swiper: 'div', 'swiper-item': 'div' };

  function renderChildren(nodes, scope, ctx, key) {
    var out = '', chainDone = false;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.text !== undefined) { out += esc(val(n.text, scope)); chainDone = false; continue; }
      var a = n.attrs;
      if (a['wx:if'] !== undefined) {
        chainDone = !!val(a['wx:if'], scope);
        if (!chainDone) continue;
      } else if (a['wx:elif'] !== undefined) {
        if (chainDone) continue;
        chainDone = !!val(a['wx:elif'], scope);
        if (!chainDone) continue;
      } else if (a['wx:else'] !== undefined) {
        if (chainDone) continue;
        chainDone = true;
      } else {
        chainDone = false;
      }
      out += renderFor(n, scope, ctx, key + '.' + i);
    }
    return out;
  }

  function renderFor(n, scope, ctx, key) {
    var a = n.attrs;
    if (a['wx:for'] === undefined) return renderNode(n, scope, ctx, key);
    var list = val(a['wx:for'], scope);
    var itemName = a['wx:for-item'] || 'item', indexName = a['wx:for-index'] || 'index';
    var out = '';
    if (typeof list === 'number') { var arr = []; for (var j = 0; j < list; j++) arr.push(j); list = arr; }
    if (!list) return '';
    var keys = Array.isArray(list) ? list.map(function (_, i) { return i; }) : Object.keys(list);
    keys.forEach(function (k) {
      var s = Object.create(scope);
      s[itemName] = list[k];
      s[indexName] = k;
      out += renderNode(n, s, ctx, key + '[' + k + ']');
    });
    return out;
  }

  function renderNode(n, scope, ctx, key) {
    var tag = n.tag, a = n.attrs;
    if (tag === 'block') return renderChildren(n.children, scope, ctx, key);
    var comp = ctx.using && ctx.using[tag];
    if (comp) return renderComponent(n, comp, scope, ctx, key);

    var cls = a['class'] ? String(val(a['class'], scope)) : '';
    var style = a.style ? rpx(val(a.style, scope)) : '';
    var attrs = '', ds = {}, ev = {}, hasDs = false, hasEv = false;
    Object.keys(a).forEach(function (name) {
      if (/^wx:/.test(name) || name === 'class' || name === 'style') return;
      var m;
      if (/^data-/.test(name)) { ds[camel(name.slice(5))] = val(a[name], scope); hasDs = true; return; }
      if ((m = /^(bind|catch|capture-bind|capture-catch):?([a-z]+)$/.exec(name))) {
        ev[m[2]] = [a[name], /catch/.test(m[1]) ? 1 : 0]; hasEv = true; return;
      }
    });
    var htmlTag = TAGS[tag] || 'div';
    var v = function (k) { return a[k] === undefined ? undefined : val(a[k], scope); };
    if (a.id) attrs += ' id="' + esc(v('id')) + '"';
    if (a.hidden !== undefined && v('hidden')) attrs += ' hidden';
    if (tag === 'scroll-view') {
      cls += ' wx-scroll' + (a['scroll-x'] !== undefined && v('scroll-x') !== false ? ' wx-scroll-x' : '') + (a['scroll-y'] !== undefined && v('scroll-y') !== false ? ' wx-scroll-y' : '');
      if (a['scroll-into-view']) attrs += ' data-siv="' + esc(v('scroll-into-view')) + '"';
    }
    if (tag === 'image') {
      var mode = v('mode') || 'scaleToFill';
      var src = v('src');
      if (typeof src === 'string' && /^\/[^/]/.test(src)) src = src.slice(1);
      if (src && fellBack[src]) src = fellBack[src]; // 小程序里的 /images/… 换成网站里的相对路径
      cls += ' wx-image wx-mode-' + mode;
      if (mode === 'widthFix') style += ';height:auto';
      if (mode === 'heightFix') style += ';width:auto';
      attrs += ' src="' + esc(src || 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==') + '" alt=""';
      if (a['lazy-load'] !== undefined) attrs += ' loading="lazy"';
      return wrap('img', cls, style, attrs, '', ds, hasDs, ev, hasEv, ctx, true);
    }
    if (tag === 'input') {
      cls += ' wx-input';
      attrs += ' value="' + esc(v('value') == null ? '' : v('value')) + '"';
      if (a.placeholder) attrs += ' placeholder="' + esc(v('placeholder')) + '"';
      if (a.maxlength) attrs += ' maxlength="' + esc(v('maxlength')) + '"';
      if (a.type === 'number' || a.type === 'digit') attrs += ' inputmode="decimal"';
      if (a.focus !== undefined && v('focus')) attrs += ' data-focus="1"';
      attrs += ' autocomplete="off" autocapitalize="characters" spellcheck="false"';
      return wrap('input', cls, style, attrs, '', ds, hasDs, ev, hasEv, ctx, true);
    }
    if (tag === 'video') {
      cls += ' wx-video';
      var vsrc = v('src') || '';
      if (vsrc && fellBack[vsrc]) vsrc = fellBack[vsrc];
      attrs += ' src="' + esc(vsrc) + '" playsinline webkit-playsinline controls preload="metadata"';
      if (a.poster) attrs += ' poster="' + esc(v('poster') || '') + '"';
      if (a.autoplay !== undefined && v('autoplay') !== false) attrs += ' data-autoplay="1"';
      var fit = v('object-fit') || 'contain';
      style += ';object-fit:' + (fit === 'fill' ? 'fill' : fit === 'cover' ? 'cover' : 'contain');
      return wrap('video', cls, style, attrs, '', ds, hasDs, ev, hasEv, ctx, false);
    }
    if (tag === 'text') cls += ' wx-text';
    return wrap(htmlTag, cls, style, attrs, renderChildren(n.children, scope, ctx, key), ds, hasDs, ev, hasEv, ctx, false);
  }

  function wrap(tag, cls, style, attrs, inner, ds, hasDs, ev, hasEv, ctx, isVoid) {
    var s = '<' + tag;
    if (cls.trim()) s += ' class="' + esc(cls.trim()) + '"';
    if (style) s += ' style="' + esc(style) + '"';
    s += attrs;
    if (hasDs) s += ' data-ds="' + esc(JSON.stringify(ds)) + '"';
    if (hasEv) s += ' data-ev="' + esc(JSON.stringify(ev)) + '" data-o="' + ctx.inst.__id + '"';
    return isVoid ? s + '>' : s + '>' + inner + '</' + tag + '>';
  }

  // 自定义组件
  function renderComponent(n, compPath, scope, ctx, key) {
    var ikey = ctx.inst.__id + key;
    var inst = ctx.seen[ikey] || ctx.inst.__children[ikey];
    if (!inst) {
      inst = createComponent(compPath, ctx.inst);
      ctx.inst.__children[ikey] = inst;
      inst.__new = true;
    }
    ctx.seen[ikey] = inst;
    var props = inst.__def.properties || {};
    var binds = {};
    Object.keys(n.attrs).forEach(function (name) {
      var m = /^(bind|catch):?([a-zA-Z]+)$/.exec(name);
      if (m) { binds[m[2]] = n.attrs[name]; return; }
      if (/^wx:|^class$|^style$/.test(name)) return;
      var pk = camel(name);
      if (props[pk] !== undefined) inst.data[pk] = val(n.attrs[name], scope);
    });
    inst.__binds = binds;
    inst.__owner = ctx.inst;
    var cls = 'wx-comp c-' + compPath.split('/').pop() + (n.attrs['class'] ? ' ' + val(n.attrs['class'], scope) : '');
    var inner = renderChildren(template(compPath).children, inst.data, { inst: inst, using: inst.__using, seen: ctx.seen }, ':c');
    return '<div class="' + esc(cls) + '" data-inst="' + inst.__id + '">' + inner + '</div>';
  }

  function createComponent(path, owner) {
    var def = MP.componentDefs[path];
    var inst = makeInstance('component', def, path);
    var props = def.properties || {};
    Object.keys(props).forEach(function (k) {
      var p = props[k];
      inst.data[k] = p && typeof p === 'object' && 'value' in p ? clone(p.value) : (p === Object ? {} : p === Array ? [] : p === Number ? 0 : p === Boolean ? false : '');
    });
    Object.assign(inst.data, clone(def.data || {}));
    var methods = def.methods || {};
    Object.keys(methods).forEach(function (k) { inst[k] = methods[k].bind(inst); });
    inst.__children = {};
    inst.__using = (MP.json[path] || {}).usingComponents ? usingMap(path) : {};
    inst.setData = function (d, cb) { applyData(inst, d); scheduleRender(owner || inst, cb); };
    inst.triggerEvent = function (name, detail) {
      var h = inst.__binds && inst.__binds[name];
      var o = inst.__owner;
      if (h && o && typeof o[h] === 'function') o[h]({ type: name, detail: detail || {}, currentTarget: { dataset: {} }, target: { dataset: {} } });
    };
    inst.__root = function () { return owner; };
    var lt = def.lifetimes || {};
    inst.__attached = lt.attached || def.attached;
    inst.__detached = lt.detached || def.detached;
    return inst;
  }

  function usingMap(path) {
    var map = {};
    var u = (MP.json[path] || {}).usingComponents || {};
    Object.keys(u).forEach(function (k) { map[k] = norm(u[k].charAt(0) === '/' ? u[k] : dirOf(path) + '/' + u[k]); });
    return map;
  }

  function applyData(inst, d) {
    Object.keys(d || {}).forEach(function (k) {
      if (/[.[]/.test(k)) setPath(inst.data, k, d[k]);
      else inst.data[k] = d[k];
    });
  }

  // ---------------- 页面 ----------------
  var stack = [];
  var tabPages = {};
  var appJson = MP.json['app'] || {};
  var tabList = ((appJson.tabBar || {}).list || []).map(function (t) { return norm(t.pagePath); });
  var tabBar = null;
  var dirty = new Set(), dirtyCbs = [], scheduled = false;

  function scheduleRender(inst, cb) {
    dirty.add(inst);
    if (cb) dirtyCbs.push(cb);
    if (scheduled) return;
    scheduled = true;
    Promise.resolve().then(function () {
      scheduled = false;
      var list = Array.from(dirty); dirty.clear();
      var cbs = dirtyCbs; dirtyCbs = [];
      list.forEach(function (i) { if (i === tabBar) renderTabBar(); else if (i.__el) renderPage(i); });
      cbs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
    });
  }

  function createPage(route, query) {
    var def = MP.pageDefs[route];
    if (!def) throw new Error('page not found: ' + route);
    var inst = makeInstance('page', def, route);
    inst.route = route;
    inst.options = query;
    inst.data = clone(def.data || {});
    Object.keys(def).forEach(function (k) {
      if (k === 'data') return;
      inst[k] = typeof def[k] === 'function' ? def[k].bind(inst) : def[k];
    });
    inst.__children = {};
    inst.__using = usingMap(route);
    inst.setData = function (d, cb) { applyData(inst, d); scheduleRender(inst, cb); };
    if (tabList.indexOf(route) >= 0) inst.getTabBar = function () { return tabBar; };
    var el = document.createElement('div');
    el.className = 'wx-page p-' + route.replace(/\//g, '-');
    if (tabList.indexOf(route) >= 0) el.classList.add('wx-tab-page');
    el.setAttribute('data-inst', inst.__id);
    document.getElementById('pages').appendChild(el);
    inst.__el = el;
    return inst;
  }

  function renderPage(inst) {
    var seen = {};
    var html = renderChildren(template(inst.route).children, inst.data, { inst: inst, using: inst.__using, seen: seen }, '');
    var wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    morphdom(inst.__el, wrapper, {
      childrenOnly: true,
      onBeforeElUpdated: function (from, to) {
        if (from.tagName === 'INPUT' && from === document.activeElement) {
          Array.prototype.forEach.call(to.attributes, function (at) { if (at.name !== 'value') from.setAttribute(at.name, at.value); });
          return false;
        }
        if (from.tagName === 'VIDEO' && from.getAttribute('src') === to.getAttribute('src')) {
          ['class', 'style', 'poster'].forEach(function (k) { if (to.getAttribute(k) !== from.getAttribute(k)) { if (to.hasAttribute(k)) from.setAttribute(k, to.getAttribute(k)); else from.removeAttribute(k); } });
          return false;
        }
        return true;
      }
    });
    // 组件生命周期
    Object.keys(inst.__children).forEach(function (k) {
      var c = inst.__children[k];
      if (!seen[k]) { if (c.__detached) c.__detached.call(c); delete inst.__children[k]; delete instances[c.__id]; }
    });
    Object.keys(seen).forEach(function (k) {
      var c = seen[k];
      inst.__children[k] = c;
      if (c.__new) { c.__new = false; if (c.__attached) c.__attached.call(c); }
    });
    afterRender(inst.__el);
  }

  function afterRender(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-focus="1"]'), function (el) {
      if (!el.__focused) { el.__focused = true; setTimeout(function () { try { el.focus(); } catch (e) {} }, 300); }
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-siv]'), function (el) {
      var id = el.getAttribute('data-siv');
      if (id && el.__siv !== id) {
        el.__siv = id;
        var t = el.querySelector('#' + CSS.escape(id));
        if (t) {
          var horizontal = el.classList.contains('wx-scroll-x');
          if (horizontal) el.scrollTo({ left: t.offsetLeft - el.offsetLeft, behavior: 'smooth' });
          else el.scrollTo({ top: el.scrollTop + t.getBoundingClientRect().top - el.getBoundingClientRect().top, behavior: 'smooth' });
        }
      }
    });
    Array.prototype.forEach.call(root.querySelectorAll('video'), function (v) {
      var s = v.getAttribute('src');
      if (!s || v.__watch === s) return;
      v.__watch = s;
      // 6 秒还没出画面（iPhone 有时不报错，只是一直转圈）就改用备用地址
      setTimeout(function () {
        if (v.isConnected && v.getAttribute('src') === s && v.readyState < 2) fallbackMedia(v);
      }, STALL_MS);
    });
    Array.prototype.forEach.call(root.querySelectorAll('video[data-autoplay="1"]'), function (v) {
      if (v.__autoTried === v.getAttribute('src')) return;
      v.__autoTried = v.getAttribute('src');
      tryPlay(v);
    });
  }

  function showPage(inst) {
    Array.prototype.forEach.call(document.getElementById('pages').children, function (el) { el.classList.toggle('wx-hidden', el !== inst.__el); });
    updateNav(inst);
    updateTabBarVisibility(inst);
    history.replaceState(history.state, '', '#' + inst.route + qs(inst.options));
  }
  function qs(q) {
    var k = Object.keys(q || {});
    return k.length ? '?' + k.map(function (x) { return encodeURIComponent(x) + '=' + encodeURIComponent(q[x]); }).join('&') : '';
  }

  function call(inst, name, arg) {
    if (inst && typeof inst[name] === 'function') {
      try { return inst[name](arg); } catch (e) { console.error(name, e); }
    }
  }

  function openPage(route, query) {
    var inst = createPage(route, query);
    var top = stack[stack.length - 1];
    if (top) call(top, 'onHide');
    stack.push(inst);
    call(inst, 'onLoad', query);
    // onLoad 里已经 redirectTo 走了（比如分享链接打开的是要兑换码的集）：这一页不用再画出来，否则会盖在会员页上面
    if (stack.indexOf(inst) < 0) return inst;
    renderPage(inst);
    showPage(inst);
    call(inst, 'onShow');
    call(inst, 'onReady');
    return inst;
  }
  function closePage(inst) {
    call(inst, 'onUnload');
    Object.keys(inst.__children).forEach(function (k) { var c = inst.__children[k]; if (c.__detached) c.__detached.call(c); });
    Array.prototype.forEach.call(inst.__el.querySelectorAll('video,audio'), function (m) { try { m.pause(); } catch (e) {} });
    if (tabList.indexOf(inst.route) < 0) { inst.__el.remove(); delete instances[inst.__id]; }
  }

  // ---------------- 导航栏、tabBar ----------------
  function winOpt(inst) {
    var w = Object.assign({}, appJson.window || {}, MP.json[inst.route] || {});
    if (inst.__title) w.navigationBarTitleText = inst.__title;
    return w;
  }
  function updateNav(inst) {
    var w = winOpt(inst);
    var nav = document.getElementById('nav');
    nav.style.background = w.navigationBarBackgroundColor || '#fff';
    nav.style.color = w.navigationBarTextStyle === 'white' ? '#fff' : '#000';
    nav.querySelector('.nav-title').textContent = w.navigationBarTitleText || '';
    nav.querySelector('.nav-back').hidden = stack.length < 2;
    document.title = w.navigationBarTitleText || appJson.window.navigationBarTitleText || '';
    document.body.style.background = w.backgroundColor || (appJson.window || {}).backgroundColor || '#fff';
    document.querySelector('meta[name=theme-color]').setAttribute('content', w.navigationBarBackgroundColor || '#fff');
  }
  function renderTabBar() {
    if (!tabBar) return;
    var el = document.getElementById('tabbar');
    var seen = {};
    var html = renderChildren(template('custom-tab-bar/index').children, tabBar.data, { inst: tabBar, using: {}, seen: seen }, '');
    var w = document.createElement('div');
    w.innerHTML = html;
    morphdom(el, w, { childrenOnly: true });
  }
  function updateTabBarVisibility(inst) {
    var show = tabList.indexOf(inst.route) >= 0;
    document.getElementById('tabbar').hidden = !show;
  }

  // ---------------- 事件 ----------------
  function datasetOf(el) {
    var s = el.getAttribute && el.getAttribute('data-ds');
    return s ? JSON.parse(s) : {};
  }
  function dispatch(type, startEl, detail, domEvent) {
    var el = startEl, target = null;
    while (el && el.nodeType === 1 && el.id !== 'app') {
      if (!target && el.hasAttribute('data-ds')) target = el;
      var evs = el.getAttribute('data-ev');
      if (evs) {
        var map = JSON.parse(evs);
        var h = map[type];
        if (h) {
          var owner = instances[el.getAttribute('data-o')];
          var e = {
            type: type,
            detail: detail || {},
            currentTarget: { id: el.id, dataset: datasetOf(el) },
            target: { id: (target || el).id, dataset: datasetOf(target || el) }
          };
          if (owner && typeof owner[h[0]] === 'function') {
            try { owner[h[0]](e); } catch (err) { console.error(h[0], err); }
          }
          if (h[1]) { if (domEvent) domEvent.stopPropagation(); return true; }
        }
      }
      el = el.parentNode;
    }
    return false;
  }

  var lp = null;
  document.addEventListener('pointerdown', function (e) {
    var t = e.target;
    lp = { x: e.clientX, y: e.clientY, fired: false, timer: setTimeout(function () {
      lp.fired = true;
      if (!dispatch('longpress', t, {}, null)) lp.fired = false;
    }, 400) };
  }, true);
  function cancelLp(e) {
    if (!lp) return;
    if (e.type === 'pointermove' && Math.abs(e.clientX - lp.x) + Math.abs(e.clientY - lp.y) < 10) return;
    clearTimeout(lp.timer);
  }
  document.addEventListener('pointermove', cancelLp, true);
  document.addEventListener('pointerup', cancelLp, true);
  document.addEventListener('pointercancel', cancelLp, true);
  document.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest('[data-ev*="longpress"]')) e.preventDefault(); });

  document.addEventListener('click', function (e) {
    if (e.target.closest('#nav,#wx-overlay')) return;
    if (lp && lp.fired) { lp = null; e.preventDefault(); return; }
    if (e.target.tagName === 'VIDEO') return; // 视频自带控件
    dispatch('tap', e.target, { x: e.clientX, y: e.clientY }, e);
  });
  document.addEventListener('input', function (e) {
    if (e.target.tagName === 'INPUT') dispatch('input', e.target, { value: e.target.value }, null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' && e.key === 'Enter') { dispatch('confirm', e.target, { value: e.target.value }, null); e.target.blur(); }
  });
  document.addEventListener('focusout', function (e) {
    if (e.target.tagName === 'INPUT') dispatch('blur', e.target, { value: e.target.value }, null);
  });
  ['timeupdate', 'play', 'pause', 'ended', 'error', 'loadedmetadata', 'waiting'].forEach(function (t) {
    document.addEventListener(t, function (e) {
      var v = e.target;
      if (v.tagName !== 'VIDEO') return;
      if (t === 'error') return fallbackMedia(v) || dispatch('error', v, { errMsg: 'video error' }, null);
      var d = t === 'timeupdate' ? { currentTime: v.currentTime, duration: v.duration }
        : t === 'loadedmetadata' ? { width: v.videoWidth, height: v.videoHeight, duration: v.duration } : {};
      dispatch(t, v, d, null);
    }, true);
  });
  // 图片 / 视频打不开时改用备用地址
  document.addEventListener('error', function (e) {
    if (e.target.tagName === 'IMG') fallbackMedia(e.target);
  }, true);
  var fellBack = {}; // 打不开的地址 -> 备用地址（重新渲染时直接用备用的）
  function fallbackMedia(el) {
    var src = el.getAttribute('src') || '';
    var f = window.MP_FALLBACK && window.MP_FALLBACK(src);
    if (f && f !== src && !fellBack[src]) {
      fellBack[src] = f;
      el.setAttribute('src', f);
      if (el.tagName === 'VIDEO') { el.load(); tryPlay(el); }
      return true;
    }
    return false;
  }

  // 浏览器不让自动出声：显示一个「点一下开始」按钮
  var pendingPlay = [];
  function tryPlay(media) {
    var p = media.play();
    if (p && p.catch) p.catch(function (err) {
      if (err && err.name === 'NotAllowedError') {
        pendingPlay.push(media);
        document.getElementById('tap-play').hidden = false;
      }
    });
  }

  // ---------------- 弹窗 ----------------
  var toastTimer = null;
  function showToast(o) {
    o = o || {};
    var t = document.getElementById('toast');
    t.textContent = (o.icon === 'success' ? '✓ ' : '') + (o.title || '');
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, o.duration || 1500);
    if (o.success) setTimeout(o.success, 0);
  }
  function showModal(o) {
    o = o || {};
    var ov = document.getElementById('wx-overlay');
    ov.innerHTML = '<div class="wx-modal">' +
      (o.title ? '<div class="wx-modal-t">' + esc(o.title) + '</div>' : '') +
      (o.content ? '<div class="wx-modal-c">' + esc(o.content) + '</div>' : '') +
      '<div class="wx-modal-b">' +
      (o.showCancel === false ? '' : '<button type="button" data-r="0">' + esc(o.cancelText || '取消') + '</button>') +
      '<button type="button" data-r="1" class="ok" style="color:' + esc(o.confirmColor || '#576B95') + '">' + esc(o.confirmText || '确定') + '</button>' +
      '</div></div>';
    ov.hidden = false;
    ov.onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      ov.hidden = true; ov.innerHTML = '';
      var ok = b.getAttribute('data-r') === '1';
      var res = { confirm: ok, cancel: !ok };
      if (o.success) o.success(res);
      if (o.complete) o.complete(res);
    };
    return Promise.resolve();
  }

  // ---------------- 音频 ----------------
  function makeAudio(single) {
    var a = new Audio();
    a.preload = 'auto';
    var cbs = {};
    var api = {
      _a: a,
      play: function () { tryPlay(a); },
      pause: function () { a.pause(); },
      stop: function () { a.pause(); try { a.currentTime = 0; } catch (e) {} fire('Stop'); },
      seek: function (t) { try { a.currentTime = t; } catch (e) {} },
      destroy: function () { a.pause(); a.removeAttribute('src'); a.load(); }
    };
    function fire(n, d) { (cbs[n] || []).forEach(function (f) { try { f(d); } catch (e) { console.error(e); } }); }
    ['Play', 'Pause', 'Stop', 'Ended', 'TimeUpdate', 'Error', 'Canplay', 'Waiting', 'Seeked', 'Next', 'Prev'].forEach(function (n) {
      api['on' + n] = function (f) { if (single) cbs[n] = [f]; else (cbs[n] = cbs[n] || []).push(f); };
      api['off' + n] = function (f) { cbs[n] = (cbs[n] || []).filter(function (x) { return f && x !== f; }); };
    });
    a.addEventListener('play', function () { fire('Play'); });
    a.addEventListener('pause', function () { if (!a.ended) fire('Pause'); });
    a.addEventListener('ended', function () { fire('Ended'); });
    a.addEventListener('timeupdate', function () { fire('TimeUpdate'); });
    a.addEventListener('canplay', function () { fire('Canplay'); });
    a.addEventListener('waiting', function () { fire('Waiting'); });
    a.addEventListener('seeked', function () { fire('Seeked'); });
    a.addEventListener('error', function () {
      var f = window.MP_FALLBACK && window.MP_FALLBACK(a.src);
      if (f && f !== a.src && !a.__fell) { a.__fell = true; var t = a.currentTime; a.src = f; try { a.currentTime = t; } catch (e) {} tryPlay(a); return; }
      fire('Error', { errMsg: 'audio error' });
    });
    var startTime = 0, autoplay = false;
    Object.defineProperty(api, 'src', {
      get: function () { return a.__src || ''; },
      set: function (v) {
        a.__src = v; a.__fell = false;
        a.src = v;
        setTimeout(function () {
          if (a.__src === v && !a.__fell && a.readyState < 2 && !a.paused) {
            var f = window.MP_FALLBACK && window.MP_FALLBACK(v);
            if (f) { a.__fell = true; a.src = f; tryPlay(a); }
          }
        }, STALL_MS);
        if (startTime) { var st = startTime; a.addEventListener('loadedmetadata', function h() { a.removeEventListener('loadedmetadata', h); try { a.currentTime = st; } catch (e) {} }); }
        if (single || autoplay) tryPlay(a);
      }
    });
    Object.defineProperty(api, 'startTime', { get: function () { return startTime; }, set: function (v) { startTime = v || 0; } });
    Object.defineProperty(api, 'autoplay', { get: function () { return autoplay; }, set: function (v) { autoplay = !!v; } });
    Object.defineProperty(api, 'currentTime', { get: function () { return a.currentTime; } });
    Object.defineProperty(api, 'duration', { get: function () { return a.duration || 0; } });
    Object.defineProperty(api, 'paused', { get: function () { return a.paused; } });
    Object.defineProperty(api, 'volume', { get: function () { return a.volume; }, set: function (v) { a.volume = v; } });
    Object.defineProperty(api, 'loop', { get: function () { return a.loop; }, set: function (v) { a.loop = !!v; } });
    ['title', 'epname', 'singer', 'coverImgUrl', 'webUrl', 'protocol', 'obeyMuteSwitch'].forEach(function (k) {
      var x = ''; Object.defineProperty(api, k, { get: function () { return x; }, set: function (v) { x = v; } });
    });
    return api;
  }
  var bgm = null;

  // ---------------- wx ----------------
  function sizeInfo() {
    var w = window.innerWidth, h = window.innerHeight - NAV_H;
    return { windowWidth: w, windowHeight: h, screenWidth: window.screen.width, screenHeight: window.screen.height, pixelRatio: window.devicePixelRatio || 1, statusBarHeight: 0, safeArea: { top: 0, left: 0, right: w, bottom: h, width: w, height: h } };
  }
  function platform() {
    var ua = navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/.test(ua)) return 'android';
    if (/Mac/.test(ua)) return 'mac';
    if (/Win/.test(ua)) return 'windows';
    return 'devtools';
  }
  function done(o, res) {
    o = o || {};
    if (o.success) o.success(res || {});
    if (o.complete) o.complete(res || {});
    return Promise.resolve(res || {});
  }
  var LS = 'mp:';
  var wxImpl = {
    getStorageSync: function (k) { try { var v = localStorage.getItem(LS + k); return v == null ? '' : JSON.parse(v); } catch (e) { return ''; } },
    setStorageSync: function (k, v) { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} },
    removeStorageSync: function (k) { try { localStorage.removeItem(LS + k); } catch (e) {} },
    getStorageInfoSync: function () { return { keys: Object.keys(localStorage).filter(function (k) { return k.indexOf(LS) === 0; }).map(function (k) { return k.slice(LS.length); }) }; },
    getStorage: function (o) { return done(o, { data: wxImpl.getStorageSync(o.key) }); },
    setStorage: function (o) { wxImpl.setStorageSync(o.key, o.data); return done(o); },
    showToast: showToast,
    hideToast: function () { document.getElementById('toast').hidden = true; },
    showLoading: function (o) { showToast({ title: (o && o.title) || '加载中', duration: 60000 }); },
    hideLoading: function () { document.getElementById('toast').hidden = true; },
    showModal: showModal,
    navigateTo: function (o) {
      var u = parseUrl(o.url);
      var inst = openPage(u.route, u.query);
      history.pushState({ depth: stack.length }, '', '#' + u.route + qs(u.query));
      return done(o, { inst: inst });
    },
    redirectTo: function (o) {
      var u = parseUrl(o.url);
      var top = stack.pop();
      if (top) closePage(top);
      openPage(u.route, u.query);
      try { history.replaceState({ depth: stack.length }, '', '#' + u.route + qs(u.query)); } catch (e) { /* ignore */ }
      return done(o);
    },
    navigateBack: function (o) {
      var n = Math.max(1, (o && o.delta) || 1);
      while (n-- > 0 && stack.length > 1) closePage(stack.pop());
      var top = stack[stack.length - 1];
      showPage(top);
      call(top, 'onShow');
      return done(o);
    },
    switchTab: function (o) {
      var u = parseUrl(o.url);
      while (stack.length) {
        var p = stack.pop();
        if (tabList.indexOf(p.route) < 0) closePage(p); else call(p, 'onHide');
      }
      var inst = tabPages[u.route];
      if (!inst) {
        inst = createPage(u.route, {});
        tabPages[u.route] = inst;
        stack.push(inst);
        call(inst, 'onLoad', {});
        renderPage(inst);
        showPage(inst);
        call(inst, 'onShow');
        call(inst, 'onReady');
      } else {
        stack.push(inst);
        showPage(inst);
        call(inst, 'onShow');
      }
      return done(o);
    },
    reLaunch: function (o) { return wxImpl.switchTab(o); },
    setNavigationBarTitle: function (o) {
      var top = stack[stack.length - 1];
      if (top) { top.__title = o.title; updateNav(top); }
      return done(o);
    },
    getWindowInfo: sizeInfo,
    getSystemInfoSync: function () { return Object.assign(sizeInfo(), { platform: platform(), system: navigator.platform, model: navigator.userAgent, SDKVersion: '3.0.0', language: 'zh_CN', version: 'web' }); },
    getSystemInfo: function (o) { return done(o, wxImpl.getSystemInfoSync()); },
    getDeviceInfo: function () { return { platform: platform(), model: navigator.userAgent, system: navigator.platform }; },
    getAppBaseInfo: function () { return { SDKVersion: '3.0.0', language: 'zh_CN', theme: 'light' }; },
    getBackgroundAudioManager: function () { if (!bgm) bgm = makeAudio(true); return bgm; },
    createInnerAudioContext: function () { return makeAudio(false); },
    createVideoContext: function (id, inst) {
      function el() { var root = (inst && inst.__el) || document; return root.querySelector('#' + CSS.escape(id)); }
      return {
        play: function () { var v = el(); if (v) tryPlay(v); },
        pause: function () { var v = el(); if (v) v.pause(); },
        stop: function () { var v = el(); if (v) { v.pause(); v.currentTime = 0; } },
        seek: function (t) { var v = el(); if (v) { try { v.currentTime = t; } catch (e) {} } },
        requestFullScreen: function () { var v = el(); if (v && v.requestFullscreen) v.requestFullscreen(); },
        exitFullScreen: function () { if (document.exitFullscreen) document.exitFullscreen(); }
      };
    },
    // 网络请求：用 fetch 实现 wx.request。云开发的网页工具（兑换码云函数）看到这里有 wx，会按小程序方式发请求，必须真的能发出去。
    request: function (o) {
      o = o || {};
      var method = String(o.method || 'GET').toUpperCase();
      var url = o.url || '';
      var headers = {};
      var h = o.header || {};
      Object.keys(h).forEach(function (k) { if (h[k] != null) headers[k] = String(h[k]); });
      var ctKey = Object.keys(headers).filter(function (k) { return k.toLowerCase() === 'content-type'; })[0];
      var ct = ctKey ? headers[ctKey].toLowerCase() : '';
      var body;
      var data = o.data;
      if (data != null && data !== '') {
        if (method === 'GET' || method === 'HEAD') {
          if (typeof data === 'object') {
            var qs = Object.keys(data).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(typeof data[k] === 'object' ? JSON.stringify(data[k]) : data[k]); }).join('&');
            if (qs) url += (url.indexOf('?') < 0 ? '?' : '&') + qs;
          } else {
            url += (url.indexOf('?') < 0 ? '?' : '&') + String(data);
          }
        } else if (typeof data === 'string' || data instanceof ArrayBuffer) {
          body = data;
        } else if (ct.indexOf('application/x-www-form-urlencoded') >= 0) {
          body = Object.keys(data).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(data[k]); }).join('&');
        } else {
          body = JSON.stringify(data);
          if (!ctKey) headers['content-type'] = 'application/json';
        }
      }
      var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = null;
      var finished = false;
      function finish(ok, res) {
        if (finished) return;
        finished = true;
        if (timer) clearTimeout(timer);
        if (ok && o.success) o.success(res);
        if (!ok && o.fail) o.fail(res);
        if (o.complete) o.complete(res);
      }
      if (ctrl && o.timeout) timer = setTimeout(function () { if (!finished) { ctrl.abort(); finish(false, { errMsg: 'request:fail timeout' }); } }, o.timeout);
      fetch(url, { method: method, headers: headers, body: body, signal: ctrl ? ctrl.signal : undefined, credentials: 'omit' }).then(function (r) {
        var hdr = {};
        r.headers.forEach(function (v, k) { hdr[k] = v; });
        var wantBuffer = o.responseType === 'arraybuffer';
        return (wantBuffer ? r.arrayBuffer() : r.text()).then(function (t) {
          var d = t;
          if (!wantBuffer && o.dataType !== 'text' && o.dataType !== '其他') { try { d = JSON.parse(t); } catch (e) { d = t; } }
          finish(true, { data: d, statusCode: r.status, header: hdr, cookies: [], errMsg: 'request:ok' });
        });
      }).catch(function (e) {
        finish(false, { errMsg: 'request:fail ' + (e && e.message || e) });
      });
      return { abort: function () { if (ctrl) ctrl.abort(); if (!finished) finish(false, { errMsg: 'request:fail abort' }); }, onHeadersReceived: function () {}, offHeadersReceived: function () {} };
    },
    requestPayment: function (o) { var r = { errMsg: 'requestPayment:fail 网页版不支持' }; if (o.fail) o.fail(r); if (o.complete) o.complete(r); return Promise.reject(r); },
    vibrateShort: function () { if (navigator.vibrate) navigator.vibrate(15); },
    pageScrollTo: function (o) { var top = stack[stack.length - 1]; if (top) top.__el.scrollTo({ top: o.scrollTop || 0, behavior: 'smooth' }); return done(o); },
    showShareMenu: function (o) { return done(o); },
    setKeepScreenOn: function (o) { return done(o); },
    onWindowResize: function () {},
    canIUse: function () { return true; },
    cloud: {
      init: function () {},
      callFunction: function (o) { return (window.MP_CLOUD ? window.MP_CLOUD(o) : Promise.reject(new Error('no cloud'))); }
    }
  };
  var wx = new Proxy(wxImpl, {
    get: function (t, k) {
      if (k in t) return t[k];
      return function (o) { console.warn('wx.' + String(k) + ' 网页版没有'); if (o && o.fail) o.fail({ errMsg: 'not supported' }); };
    }
  });

  // ---------------- 全局 ----------------
  var app = null;
  window.wx = wx;
  window.getApp = function () { return app; };
  window.getCurrentPages = function () { return stack.slice(); };
  var registering = null;
  window.App = function (def) { app = def; app.globalData = app.globalData || {}; };
  window.Page = function (def) { MP.pageDefs[registering] = def; };
  window.Component = function (def) { MP.componentDefs[registering] = def; };
  window.Behavior = function (def) { return def; };

  function boot() {
    var tb = document.getElementById('tap-play');
    tb.onclick = function () {
      tb.hidden = true;
      var list = pendingPlay; pendingPlay = [];
      list.forEach(function (m) { m.play().catch(function () {}); });
    };
    document.querySelector('#nav .nav-back').onclick = function () { history.back(); };
    window.addEventListener('popstate', function () { if (stack.length > 1) wxImpl.navigateBack({ delta: 1 }); });
    window.addEventListener('resize', function () {
      document.documentElement.style.setProperty('--rpx', (window.innerWidth / 750) + 'px');
      var top = stack[stack.length - 1];
      if (top && top.onResize) call(top, 'onResize', { size: sizeInfo() });
    });
    document.documentElement.style.setProperty('--rpx', (window.innerWidth / 750) + 'px');
    document.documentElement.style.setProperty('--nav-h', NAV_H + 'px');

    MP.pageDefs = {}; MP.componentDefs = {};
    load('app');
    (appJson.pages || []).forEach(function (p) { registering = p; load(p); });
    Object.keys(MP.json).forEach(function (p) {
      if ((MP.json[p] || {}).component) { registering = p; load(p); }
    });
    registering = null;
    if (app && app.onLaunch) app.onLaunch.call(app, {});
    if (appJson.tabBar && appJson.tabBar.custom && MP.componentDefs['custom-tab-bar/index']) {
      tabBar = createComponent('custom-tab-bar/index', null);
      tabBar.setData = function (d, cb) { applyData(tabBar, d); scheduleRender(tabBar, cb); };
      renderTabBar();
    }
    var h = location.hash.replace(/^#/, '');
    var start = tabList[0] || appJson.pages[0];
    wxImpl.switchTab({ url: '/' + start });
    if (h) {
      var u = parseUrl(h);
      if (u.route && u.route !== start && MP.pageDefs[u.route]) {
        if (tabList.indexOf(u.route) >= 0) wxImpl.switchTab({ url: '/' + h });
        else { history.replaceState({ depth: 1 }, '', '#' + start); wxImpl.navigateTo({ url: '/' + h }); }
      }
    }
    if (app && app.onShow) app.onShow.call(app, {});
  }
  window.__MP_BOOT__ = boot;
})();
