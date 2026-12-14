"use strict";

// Rendered by encyclopedia.js using the same chapters, references and image viewer as other entries.
function workLink(key, label) {
  const work = window.remixWorks[key];
  return `<a href="https://www.bilibili.com/video/${work.id}/">${escapeText(label || work.title)}</a>`;
}

function faceGallery() {
  const faces = [
    ["laugh","笑料","奶蛙捂着肚子，画面中央是倒计时","发一张大笑的动图，只要一秒。这回得先看一小时倒计时，等奶蛙笑出声。","一小时倒计时"],
    ["home","孩子","穿校服的奶蛙在课桌前画画，老师俯身看它的画","穿上校服，奶蛙坐在课桌前画自己的家。老师夸它画得好，观众也跟着看画里都有谁。","一百分的家"],
    ["monster","怪物","巨大的远古奶蛙从窗外探身","小小的黄脸放大到能堵住一扇窗。镜头换成逃跑者的视角，熟悉的笑容就有了威胁。","远古奶蛙的追杀"],
    ["supper","圣王","一群奶蛙按名画《最后的晚餐》的构图围坐在长桌前","奶蛙坐在《最后的晚餐》的长桌中央。名画的构图依旧庄严，围坐的却是一排黄脸。","最唐的晚餐"],
    ["trademark","商品","讨论商标申请的视频展示了企业信息和奶蛙形象","当名字出现在商标申请里，评论区也换了话题。大家一起养大的奶蛙，以后谁能用？","奶蛙商标争议"],
    ["academy","学院","奶蛙与同伴面对摊开的书本","奶蛙有了同学，也有了自己的学院。有人接着编教材、出试卷，连玩笑都能开成一门课。","奶蛙学院"]
  ];
  return `<div class="face-grid">${faces.map(([key,name,alt,description,label],index) => `
    <figure>
      <span class="still still-${key}" role="img" aria-label="${alt}"></span>
      <figcaption>
        <strong><span>0${index+1}</span>${name}</strong>
        <p>${description}</p>
        ${workLink(key, "《"+label+"》")}
      </figcaption>
    </figure>`).join("")}</div>
    <div class="face-credit"><span>画面取自 B 站视频公开预览，图下可直达原作。</span>
      <button type="button" id="show-faces" aria-haspopup="dialog">查看完整图版</button>
    </div>`;
}

function workDirectory() {
  const works = Object.entries(window.remixWorks).sort((a,b) => b[1].views - a[1].views);
  const groups = ["全部", ...new Set(works.map(([,work]) => work.group))];
  return section("works","B 站代表作品",`
    <p>从<a href="#sample">样本</a>中选出 ${works.length} 条视频，按 2026 年 12 月 14 日记录的播放量排列。点击片名可到 B 站观看，部分长标题已简写。</p>
    <div class="work-filters" role="group" aria-label="按题材筛选">
      ${groups.map((group,i)=>`<button type="button" aria-pressed="${i===0}" data-filter="${group}">${group}</button>`).join("")}
      <span role="status" id="work-count">共 ${works.length} 条</span>
    </div>
    <ul class="work-list">${works.map(([key,work]) => `
      <li id="work-${key}" data-group="${work.group}">
        <div>${workLink(key)}
          <small>${escapeText(work.author)} · <time datetime="${work.date}">${work.date}</time></small>
        </div>
        <span>${work.views.toLocaleString("zh-CN")} 次播放</span>
      </li>`).join("")}
    </ul>`);
}

function renderRemix() {
  return `<div class="lead">
    <p>奶蛙低头在课桌上画画。换一条视频，它比窗户还高，屋里的人正想办法逃走。<a href="?view=naiwa#history">一张 AI 头像</a>到了不同作者手里，能演多少种角色？</p>
  </div>` + faceGallery() +
  section("seeking","躲猫猫与等妈妈",`
    <p>在${workLink("hide","《奶家人躲猫猫大赛》")}里，躲得好才能赢。在${workLink("mother","《奶蛙突然回来的妈妈》")}里，奶蛙等的恰恰是有人来找它。把这两部片子放在一起看，像是听见同一个孩子说了两句悄悄话。</p>
    <div class="seeking-lines"><p><small>藏好时</small>千万别找到我。</p><p><small>等久了</small>怎么还没人来找我？</p></div>
    <p>这层牵挂也写在网友给奶蛙编的身世里。最初有人用 AI 给奶龙智能体做头像，意外生成了一只蛙。后来，那个智能体的页面消失了。网友把创作者叫作“生母”，把奶龙当作“胞兄”，替它写下了“生母弃我，胞兄厌我，世人笑我，似龙非龙，似蛙非蛙，我是奶蛙”。${cite(1)}<a href="?view=naiwa#history">历史考据</a>里能查到的是头像和短片的流传记录。</p>
    <p>想到“望子成龙”，也可以把奶蛙看成那个没能长成龙的孩子。它怕自己跟别人不一样，怕被落下。做一只蛙，也会有人来接它回家吗？在${workLink("god","一部讲奶蛙成神的短片")}里，连成神的代价都是再也不能和生母相认。</p>
    <p>还有一群人真的在找。有人翻旧截图，有人对照头像的创建日期，直到看仙碎发布${workLink("origin","《奶蛙，出处确认》")}。他们找的是第一张图，故事里的孩子找的是家。</p>`) +
  section("world","从奶家人到奶国",`
    <p>给老鼠起名叫“奶鼠”，它就有了家人。让它和奶粉做一对欢喜冤家，它就有了故事。把这个办法再玩几轮，家里添了亲戚，孩子有了学校，连<a href="?entry=kingdom-card">奶蛙王国国民身份证</a>也有人做了出来。</p>
    <p>在这些故事里，那个担心没人要的孩子，和一群同样想有个家的伙伴，一起建起了自己的家。不同作者笔下的身世各有出入，但仔细看，能读出四条共同的规律。</p>
    <dl class="remix-rules">
      <div><dt>相似律</dt><dd>保留一双绿眼睛、一个鼓肚子，饭团也能变成<a href="?entry=sushi">奶寿司</a>。把熟悉的东西改出奶蛙的模样，网友叫它“奶化”。</dd></div>
      <div><dt>亲缘律</dt><dd>“奶＋X”就能认亲。从${link("mouse")}、${link("egg")}到${link("cat")}，一个字把不同物种写进了<a href="map.html">同一张族谱</a>。喜欢它们的人也自称“奶家人”。</dd></div>
      <div><dt>转化律</dt><dd>换个场景，身份也跟着换。画画的小学生可以变成远古巨兽，还能以${workLink("dating","奶氏集团总裁")}的身份上恋爱综艺。</dd></div>
      <div><dt>继承律</dt><dd>最先生成头像的人、把它找回来的人、为它写故事的人，都有自己的理由说“这是我们的奶蛙”。分歧往往从这个“我们”开始。</dd></div>
    </dl>
    <p>学校、公司和“奶国”都是大家接力编出来的。有人给奶蛙大学列出 21 个学院、205 个专业，还有人编了 132 页的${workLink("book","《奶蛙学》教材")}，另附期末试题。${cite(2)}翻开<a href="wiki.html#textbook">教材笔记</a>，不妨也试着答一题。同一幅托腮图，什么时候表示思考，什么时候又表示在等人？</p>`) +
  section("making","谁能代表奶家人",`
    <p>有人用 AI 做短剧、搭建能走进去的${workLink("world","奶蛙国度")}，也有人一只只捏出黏土小蛙，给歌重新填词，或把一大家子画进${workLink("song","族谱 MV")}。B 站举办了 AI 创作比赛，也把奶蛙放进了 BILIBILI NEXT 的宣传片。玩的人越来越多，谁能决定这张脸的用法？${cite(4)}</p>
    <p>据 36 氪报道，2026 年 4 月，一家公司提交了与“奶蛙”有关的商标申请。12 月，消息引起集中讨论。申请方称此举是为了防止他人抢注。一些创作者担心，以后再用这个名字还自由吗？有人说“人民的奶蛙”，说的是共同创作的感情。图像的权利归属仍有争议。${cite(3)}</p>
    <p>共同创作也得面对笑话的另一面。有些作品拿长相、智力障碍或亲人缺席开玩笑。后来，观众开始盼着奶蛙不再受欺负。要是奶蛙也能在评论区说句话，它会问什么？</p>
    <p class="remix-question">如果有一天，我不再好笑了，你们还会喜欢我吗？</p>`) +
  section("creation","给奶蛙写个故事",`
    <p>试着从一件小事写起。比如，奶家人想拍一张全家福。拍了好几次，每张照片都少一个人。</p>
    <p>这个开头可以很荒唐。奶豆太小，每次都被奶蛙的肚子挡住了。也可以很温柔。奶蛙数了半天才发现，少的是那个一直给大家拍照的人。</p>
    <p>接下来，让奶蛙自己拿主意。它会怎么把大家都拍进去？给它一次照顾别人的机会，也给读者留个能接着编下去的结尾。</p>`) +
  workDirectory() +
  section("sample","样本与播放量",`
    <p>《奶蛙 B 站二创观察报告》记录了 2026 年 3 月 22 日至 12 月 14 日发布的视频。下列数字截至 12 月 14 日晚。${cite(4)}</p>
    <dl class="sample-numbers">
      <div><dt>相关视频</dt><dd>877 条</dd></div><div><dt>UP 主</dt><dd>671 位</dd></div>
      <div><dt>累计播放</dt><dd>约 1.37 亿</dd></div><div><dt>前 100 条播放占比</dt><dd>85.4%</dd></div>
    </dl>
    <p>播放量前十中，捉迷藏和亲情短剧各占三席。《奶家人躲猫猫大赛》废弃医院篇约 604 万次，排第一。《奶蛙突然回来的妈妈》约 524 万次，排第三。前 100 条中，28 条的标签里含有“AI”字样，只有 55 条在标题中直接写了“奶蛙”。</p>
    <details class="sample-notes"><summary>作品是怎么选出来的？</summary>
      <p>用“奶蛙”“奶蛙 二创”“奶家人”等词在 B 站检索，去重后得到 1,383 条结果。其中 877 条的标题、标签或简介提到了“奶蛙”。有些视频只带了相关标签，主角另有其人。</p>
      <p>报告按播放量取前 100 条，逐条查看页面、封面、预览抽帧和高赞评论，对重点作品补看更多画面。抽看没有覆盖每部片子的全部内容。</p>
      <p>搜索结果容易漏掉冷门作品和没有关键词的视频。播放量包含重复观看，无法说明有多少人看完，也无法推断观众为什么留下来。</p>
    </details>`) +
  sources([
    '<a href="https://m.sohu.com/coo/zmtq/1113619120_220034">VISTA 看天下对奶蛙身世与传播的报道</a>，网友独白与称谓的来历。',
    '<a href="https://static.nfnews.com/content/202611/19/c13003918.html">南方+ 对奶蛙大学的报道</a>。另见爱好者编写的<a href="https://github.com/Chishoo/The-Study-of-Hilarious-Thoughts-and-Milkfrog">《捧腹大笑思想与奶龙学概论》</a>。',
    '<a href="https://eu.36kr.com/zh/p/4098588307178760">36 氪对奶蛙商标申请的报道</a>，申请方回应与社群争议。',
    '《奶蛙 B 站二创观察报告》及所附 877 条检索数据、100 条抽看记录与<a href="assets/remix-faces.jpg">《奶蛙的六张面孔》图版</a>。短片出处见<a href="#works">代表作品</a>。文中的悄悄话、奶蛙的提问和全家福小故事均为本站创作示例。'
  ]);
}

function initRemix() {
  article.classList.add("remix");
  document.getElementById("show-faces").addEventListener("click", () => {
    openView("奶蛙的六张面孔","assets/remix-faces.jpg","《奶蛙 B 站二创观察报告》所附图版。六幅画面均取自对应视频的公开预览。");
    const original = document.createElement("a");
    original.href = "assets/remix-faces.jpg";
    original.textContent = "打开原图（1920 × 1100）";
    document.getElementById("viewer-caption").append(" ",original);
  });
  const buttons = [...document.querySelectorAll(".work-filters button")];
  const rows = [...document.querySelectorAll(".work-list li")];
  function filter(group) {
    for (const button of buttons) button.setAttribute("aria-pressed",String(button.dataset.filter === group));
    for (const row of rows) row.hidden = group !== "全部" && row.dataset.group !== group;
    document.getElementById("work-count").textContent = "共 "+rows.filter(row => !row.hidden).length+" 条";
  }
  for (const button of buttons) button.addEventListener("click", () => {
    filter(button.dataset.filter);
    if (location.hash.startsWith("#work-")) history.replaceState(null,"","#works");
  });
  // A search result can jump to a hidden title without reloading this page.
  addEventListener("hashchange", () => {
    const row = rows.find(item => "#"+item.id === location.hash);
    if (row?.hidden) {
      filter("全部");
      row.scrollIntoView();
    }
  });
}
