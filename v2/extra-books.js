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
      title: '蓝色的海洋 · 绘本 02',
      desc: '中英双语有声绘本',
      hex: '#2f7fc1',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/blue-ocean/'
    },
    {
      host: '咪咪和小刺猬',
      title: '红苹果的秘密 · 绘本 03',
      desc: '中英双语有声绘本',
      hex: '#C8413A',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/red-apple/'
    },
    {
      host: '咪咪和小刺猬',
      title: '绿色的小花园 · 绘本 04',
      desc: '中英双语有声绘本',
      hex: '#5C9A4B',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/green-garden/'
    },
    {
      host: '咪咪和小刺猬',
      title: '蝴蝶的彩色翅膀 · 绘本 05',
      desc: '中英双语有声绘本',
      hex: '#E08A2E',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/butterfly-wings/'
    },
    {
      host: '咪咪和小刺猬',
      title: '白雪真的只是白色吗 · 绘本 06',
      desc: '中英双语有声绘本',
      hex: '#A9C4DE',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/white-snow/'
    },
    {
      host: '咪咪和小刺猬',
      title: '紫色的黄昏 · 绘本 07',
      desc: '中英双语有声绘本',
      hex: '#7B5AA6',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/purple-dusk/'
    },
    {
      host: '咪咪和小刺猬',
      title: '寻找彩虹 · 绘本 08',
      desc: '中英双语有声绘本',
      hex: '#E2557B',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/rainbow-search/'
    },
    {
      host: '咪咪和小刺猬',
      title: '湖水里的另一个世界 · 绘本 09',
      desc: '中英双语有声绘本',
      hex: '#3E8C8A',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/lake-reflection/'
    },
    {
      host: '咪咪和小刺猬',
      title: '温暖的小屋 · 绘本 10',
      desc: '中英双语有声绘本',
      hex: '#D9822B',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/warm-cabin/'
    },
    {
      host: '咪咪和小刺猬',
      title: '花儿们的音乐会 · 绘本 11',
      desc: '中英双语有声绘本',
      hex: '#D95C8A',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/flower-concert/'
    },
    {
      host: '咪咪和小刺猬',
      title: '美丽的世界 · 绘本 12',
      desc: '中英双语有声绘本',
      hex: '#E0A526',
      url: 'https://pomosherry-hue.github.io/Yellow-Umbrella/beautiful-world/'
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
