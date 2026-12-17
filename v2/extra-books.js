/* 网站专用：首页系列卡片后面加「小刺猬绘本」卡片（小程序里没有）。
   v2 是从小程序生成的；重新生成 v2 后，要把 index.html 里加载本文件的那一行加回去。 */
(function () {
  var BOOKS = [
    {
      host: '咪咪和小刺猬',
      title: '黄色雨伞 · 绘本 01',
      desc: '中英双语有声绘本',
      hex: '#E9B300',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/'
    },
    {
      host: '咪咪和小刺猬',
      title: '蓝色海洋 · 绘本 02',
      desc: '中英双语有声绘本',
      hex: '#2f7fc1',
      url: 'https://pomosherry-hue.github.io/mimi-web-member/blue-ocean/'
    }
  ];

  function addCards() {
    var row = document.querySelector('.p-pages-index-index .series');
    if (!row || row.querySelector('.yu-book')) return;
    BOOKS.forEach(function (b) {
      var a = document.createElement('a');
      a.className = 's-card yu-book';
      a.href = b.url;
      a.style.borderColor = b.hex;
      a.style.textDecoration = 'none';
      a.style.color = 'inherit';
      a.innerHTML =
        '<div class="s-top"><span class="dot" style="background:' + b.hex + '"></span>' +
        '<span class="s-host"></span></div><div class="s-title"></div><div class="s-desc"></div>';
      a.querySelector('.s-host').textContent = b.host;
      a.querySelector('.s-title').textContent = b.title;
      a.querySelector('.s-desc').textContent = b.desc;
      row.appendChild(a);
    });
  }

  // 页面会重新渲染，卡片被去掉时再加回来。
  new MutationObserver(addCards).observe(document.getElementById('pages') || document.body, { childList: true, subtree: true });
  addCards();
})();
