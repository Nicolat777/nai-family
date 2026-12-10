"use strict";

const plates = [
  ["01","侧身扶肚","视线朝向画面左侧。两手停在浅色肚皮两边，指尖的深色和身体的奶黄色形成对照。","姿态"],
  ["02","向左伸掌","角色屈膝站稳，一只手伸向画面左侧，另一只手收在肚皮前。地面的阴影勾出了两脚之间的距离。","姿态"],
  ["03","双手指势","镜头从下往上看，两只手处在画面前方。一组手指竖起，另一组指向下方，脸部只占上方一小块。","姿态"],
  ["04","向右伸掌","同样是屈膝伸掌，手掌这次朝向画面右侧。白底衬出了前臂、膝盖和脚趾的轮廓。","姿态"],
  ["05","扶肚全身像","全身构图保留了从眼睛到脚趾的轮廓。与扶肚近景对照，可以看清躯干的比例与站姿。","姿态"],
  ["06","暗景站姿","一只黄色圆身形象正面站立，短臂垂在两侧。暗色背景让眼睛、嘴角和两只小脚更醒目。","场景"],
  ["07","栏杆旁的身影","黄色身影倚在栏杆旁，嘴边可见一根细长物和烟雾。昏暗背景与亮色身体形成强烈反差。","场景"],
  ["08","睡帽与抱枕","帽尖垂到一侧，末端有白色绒球；两只手把浅色枕头抱在胸前。睡帽和抱枕共同点出就寝情境。","装扮"],
  ["09","头顶毛巾","一块折好的白色毛巾搭在头顶。身体下半部被池沿遮住，画面着重表现水面以上的圆脸。","场景"],
  ["10","捧杯饮茶","一只手把透明饮料杯举到身前，吸管伸到嘴边。杯底的圆粒和向侧面展开的另一只手清晰可见。","场景"],
  ["11","蓝色蝴蝶结与书包","蓝色大蝴蝶结和同色书包呼应。侧身构图同时呈现了角色的圆眼、肩带和书包轮廓。","装扮"],
  ["12","眨眼举拳","一只眼眯成折线，另一只眼仍然睁开。握起的拳头靠近面颊，表情与动作集中在半身画面里。","姿态"],
  ["13","黄色蝴蝶结","大蝴蝶结立在头顶。圆身下只露出两只小脚，头饰与身体的颜色接近，轮廓便成为辨认重点。","装扮"]
].map(([id,title,caption,group]) => ({id,title,caption,group,src:"assets/plates/"+id+".jpg"}));

const byId = new Map(members.map(member => [member.id,member]));
const worldById = new Map(window.worldEntries.map(entry => [entry.id, entry]));
const poseIds = new Set(window.naiwaPoses.map(entry => entry.id));
const branchesById = new Map(window.worldBranches.map(branch => [branch.id, branch]));
function wikiRoute() {
  const url = new URL(location.href);
  const entry = url.searchParams.get("entry");
  if (poseIds.has(entry)) {
    url.search = "?view=naiwa";
    url.hash = "pose-"+entry;
  } else if (url.hash === "#branch-expressions") {
    const view = url.searchParams.get("view");
    if (!["gallery","naiwa"].includes(view) && !["founder","naiwa"].includes(entry)) url.search = "?view=naiwa";
    url.hash = "expressions";
  } else if (["#branch-creatures","#branch-objects"].includes(url.hash)) {
    url.hash = "branch-new-members";
  }
  return url;
}
const route = wikiRoute();
if (route.href !== location.href) {
  try { history.replaceState(null,"",route.href); }
  catch { location.replace(route.href); }
}
addEventListener("hashchange", () => {
  const next = wikiRoute();
  if (next.href !== location.href) location.replace(next.href);
});
const params = route.searchParams;
const current = byId.get(params.get("entry"));
const worldEntry = worldById.get(params.get("entry"));
const gallery = params.get("view") === "gallery";
const topic = params.get("view") === "naiwa" || params.get("entry") === "naiwa";
const article = document.getElementById("article");
const title = gallery ? "图像档案" : topic ? "奶娃专题" : current?.name || worldEntry?.name || "奶神教";
document.title = title === "奶神教" ? "奶神教 · 百科总览" : title + " · 奶神教";
document.getElementById(gallery ? "tab-gallery" : "tab-entry").setAttribute("aria-current","page");
const link = id => '<a href="?entry='+id+'">'+byId.get(id).name+'</a>';
const cite = n => '<sup><a href="#src-'+n+'" aria-label="来源 '+n+'">['+n+']</a></sup>';
function escapeText(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c]));
}
function worldLink(entry) {
  const path = poseIds.has(entry.id) ? "?view=naiwa#pose-" : "?entry=";
  return '<a href="wiki.html'+path+encodeURIComponent(entry.id)+'">'+escapeText(entry.name)+'</a>';
}
function branchItems(branchId) {
  return window.worldEntries.filter(entry => entry.branch === branchId);
}
function branchCatalog() {
  return window.worldBranches.map(branch => {
    const items = branchItems(branch.id).map(worldLink).join("");
    return '<section class="branch-group" id="branch-'+escapeText(branch.id)+'"><h3>'+escapeText(branch.name)+'</h3><p>'+escapeText(branch.description)+'</p><div class="see">'+items+'</div></section>';
  }).join("");
}
function section(id, heading, body) {
  return '<section class="chapter" id="'+id+'"><h2>'+heading+'</h2>'+body+'</section>';
}
function plateFigure(plate) {
  return '<figure class="plate"><button type="button" data-plate="'+plate.id+'" aria-label="查看'+plate.title+'大图"><img loading="lazy" src="'+plate.src+'" alt="'+plate.title+'"></button><figcaption><strong>'+plate.title+'</strong><p>'+plate.caption+'</p></figcaption></figure>';
}
function infobox(name, src, caption, facts) {
  return '<aside class="infobox"><h2>'+name+'</h2><figure><button type="button" id="hero-image" aria-label="放大'+name+'插图"><img src="'+src+'" alt="'+caption+'"></button><figcaption>'+caption+'</figcaption></figure><dl>'+facts.map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+value+'</dd></div>').join("")+'</dl></aside>';
}
function memberList() {
  return '<div class="member-list">'+window.familyEntries.map(entry =>
    '<a href="?entry='+encodeURIComponent(entry.id)+'"><img loading="lazy" src="'+escapeText(entry.portrait)+'" alt=""><span>'+escapeText(entry.name)+'<small>'+escapeText(branchesById.get(entry.branch)?.name || entry.familyType)+'</small></span></a>'
  ).join("")+'</div>';
}
function familyMapLink(entry) {
  return 'map.html?branch=family&amp;member='+encodeURIComponent(entry.id);
}
function sources(items) {
  return section("sources","资料来源",'<ol class="sources">'+items.map((item,index)=>'<li id="src-'+(index+1)+'">'+item+'</li>').join("")+'</ol>');
}
const posterSource = '<a href="assets/family-reference.jpg">《奶家族谱》参考图</a>，本族谱收录的成员名册及关系说明。';
const gallerySource = '<a href="?view=gallery">本次提供的角色图片</a>，动作、服饰和场景说明依据画面整理。';
function textbookNotes(notes, citation) {
  if (!notes.length) return "";
  const body = notes.map(note =>
    '<p>'+note.text+' <small class="book-ref">（'+note.ref+'）</small>'+cite(citation)+'</p>'
  ).join("");
  return section("textbook","教材笔记",body);
}
const bookSource = '《'+window.textbook.title+'》，页码标注见各段教材笔记。';
function renderHome() {
  return infobox("奶娃主题百科","assets/plates/05.jpg","奶蛙 · 扶肚全身像",[
    ["主题",'<a href="?view=naiwa">奶娃专题</a>'],["奶家族",'<a href="#members">'+window.familyEntries.length+' 个条目</a>'],["图片",'<a href="?view=gallery">图像档案</a>'],["导览",'<a href="map.html">家族导图</a>']
  ])+'<div class="lead"><p><b>奶神教</b>是爱好者整理的<a href="wiki.html?view=naiwa">奶娃</a>主题介绍站。收藏中有一张虚构的<a href="?entry=kingdom-card">奶蛙王国证件</a>，照片栏里是托着腮的奶蛙。另一幅<a href="?entry=art-styles">十六格风格图</a>给同一张绿眼小脸换了十六种画法，从穿长袍的形象一直画到只剩色块与眼睛的轮廓。</p><p>'+worldLink(worldById.get("sushi"))+'用海苔把趴着的奶蛙和米饭包在一起，'+worldLink(worldById.get("omurice"))+'的金黄蛋皮上淋着番茄酱，连'+worldLink(worldById.get("mug"))+'也长出了扶肚的小手。<a href="?view=naiwa#expressions">奶娃的表情与姿态</a>里，还能看到皱起眉头和低头握拳的奶娃。</p><p>《奶家族谱》将开创者'+link("founder")+'列在最上方，随后并列介绍奶蛋、小奶蛙、奶鼠等成员。在这些黄色形象之外，族谱中还有粉色的'+link("pink")+'和黑色短发的人形角色'+link("soy")+'。'+cite(1)+'</p></div>'+
  section("branches","主题索引",'<div class="branch-catalog">'+branchCatalog()+'</div>')+
  section("features","形象特征",'<p>在奶蛙的侧身像里，头部和躯干连成一条弧线，腹部颜色较浅，手指和脚趾的末端较深。扶肚近景突出眼睛与双手，全身像则保留了两脚分开的站姿。'+cite(2)+'</p><p>其他成员有各自的辨认线索。'+link("mouse")+'有圆耳和细尾，'+link("rabbit")+'的双耳细长而直立，'+link("hen")+'则有红色鸡冠和扇形尾羽。名称相近的'+link("bean")+'和'+link("soy")+'，在体态上也很容易区分。</p>')+
  section("relations","家族关系",'<p>族谱中明确写出的关系有三组。浏览关系导图时，可以沿带文字的连线查看它们。'+cite(1)+'</p><ul class="relations"><li>'+link("hen")+'可以生出'+link("egg")+'。</li><li>'+link("mouse")+'与'+link("pink")+'是一对欢喜冤家。</li><li>总在笑的'+link("dog")+'爱去找'+link("poo")+'。</li></ul><p>本站另补记了一条亲缘：'+link("soy")+'是奶娃和豆包杂交的产物。</p>')+
  textbookNotes(window.textbook.overview,4)+
  section("members","成员名录",memberList())+
  section("family-stories","家族小记","")+
  section("illustrations","图像选读",'<p>同一类黄色形象可以通过姿势、配饰和取景变化呈现不同情境。以下三张分别以站姿、服饰和手势为重点。</p><div class="plates selected">'+[plates[1],plates[7],plates[2]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">浏览完整图像档案</a>')+
  sources([posterSource,gallerySource,'<a href="https://milkyfrog.com/">Milky Frog 奶氏家族图鉴</a>，成员名称与肖像对照。',bookSource]);
}
function readingSection(id, references) {
  const reading = memberReadings[id];
  const number = references.push('<a href="'+escapeText(reading.url)+'">'+escapeText(reading.label)+'</a>');
  return section("reading",escapeText(reading.title),'<p>'+escapeText(reading.text)+cite(number)+'</p>');
}
function renderMember(m) {
  const info = window.articles[m.id];
  const related = relationships[m.id];
  const hero = m.id === "founder" ? "assets/plates/05.jpg" : m.portrait;
  const figure = infobox(m.name,hero,m.name+'的形象图',[
    ...(m.id === "soy" ? [["双亲（本站设定）",'<a href="?entry=founder">奶娃</a>、豆包']] : []),
    ["族谱身份",m.kind],["族谱分类",escapeText(m.familyType)],["所属家族",'<a href="wiki.html#members">奶家族</a>'],
    ...(related ? [["关联成员",link(related[0])]] : []),
    ...(m.id === "sigma" ? [["别名","奶格玛"]] : []),
    ...(m.id === "founder" ? [["历史",'<a href="?view=naiwa#history">奶娃的历史</a>']] : []),
    ["关系导图",'<a href="'+familyMapLink(m)+'">在图中定位</a>']
  ]);
  const provided = m.id==="founder";
  const laterEntry = ["bottle","sigma"].includes(m.id);
  const notesReferences = laterEntry ? cite(2) : cite(1) + (["little","bean","cat","rabbit","fish"].includes(m.id) ? cite(2) : "");
  const references = [posterSource,'<a href="'+m.source+'">角色图像与资料对照</a>'];
  if (provided) references.push(gallerySource);
  const note = window.textbook.members[m.id];
  const bookNumber = note ? references.push(bookSource) : 0;
  const reading = readingSection(m.id, references);
  return figure+'<div class="lead"><p><b>'+m.name+'</b>是<a href="wiki.html#members">奶家族</a>的'+m.kind+'。'+m.description+'</p></div>'+
    section("features","形象特征",'<p>'+info.appearance+cite(provided?3:2)+'</p>')+
    section("record","族谱记载",'<p>'+info.notes+notesReferences+'</p>'+(related?'<p>另见'+link(related[0])+'条目。</p>':''))+
    reading+textbookNotes(note ? [note] : [],bookNumber)+
    (provided ? poseSection() : "")+
    (provided?section("illustrations","动作图版",'<div class="plates selected">'+[plates[0],plates[2],plates[3]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">更多角色图像</a>'):'')+
    section("related","参见",'<div class="see">'+(provided?link("soy"):"")+'<a href="wiki.html#members">奶家族成员名录</a><a href="'+familyMapLink(m)+'">家族关系导图</a><a href="?view=gallery">图像档案</a></div>')+sources(references);
}
function renderWorldEntry(entry) {
  const branch = branchesById.get(entry.branch);
  const branchLink = '<a href="wiki.html#branch-'+escapeText(branch.id)+'">'+escapeText(branch.name)+'</a>';
  const otherEntries = branchItems(branch.id).filter(item => item.id !== entry.id);
  const facts = [["主题索引", branchLink]];
  if (entry.aliases.length) facts.push(["检索别名", entry.aliases.map(escapeText).join("、")]);
  if (entry.provisional) facts.push(["名称", "依图暂称"]);
  facts.push(["家族导图", '<a href="'+familyMapLink(entry)+'">在图中定位</a>']);
  const source = /^https?:\/\/\S+$/.test(entry.source)
    ? '<a href="'+escapeText(entry.source)+'">查看图像来源</a>' : escapeText(entry.source);
  const naming = entry.provisional
    ? section("name","名称说明",'<p>本站按图中可辨认的特征，暂称这幅图为“'+escapeText(entry.name)+'”，便于在导图和图像档案中查找。'+cite(1)+'</p>')
    : "";
  const figure = infobox(escapeText(entry.name),escapeText(entry.portrait),escapeText(entry.caption),facts);
  const references = [source+' · <a href="?view=gallery#plate-'+escapeText(entry.id)+'">在图像档案中查看</a>'];
  const reading = readingSection(entry.id, references);
  const details = entry.details.map(line => '<p>'+escapeText(line)+'</p>').join("");
  return figure+'<div class="lead"><p>'+escapeText(entry.description)+cite(1)+'</p></div>'+
    section("features","图像解读", details)+reading+naming+
    section("related","参见",'<div class="see">'+otherEntries.map(worldLink).join("")+branchLink+'</div>')+
    sources(references);
}
function historySection() {
  return section("history","奶娃的历史",`
    <h3>2024 年秋：一张智能体头像的线索</h3>
    <p>在今天的族谱里，奶蛙站在最上方，双手搭着肚子。往前追它在网上的来历，却要从另一个角色说起。深圳原创动画角色奶龙本来就有金黄色的身体。《读特》报道，有网友尝试用 AI 为奶龙生成智能体头像，生成的形象腹部突出、四肢细长。再看后来流传的奶蛙截图，最容易认出来的已经是那对凸起的绿眼睛，以及搭在浅色肚皮上的深色小手。${cite(3)}${cite(4)}</p>
    <p>关于它究竟是哪一天出现的，留下来的线索各有分量。网友后来找到了星野平台上一个带有较完整头像的智能体页面，页面标注的创建日期是 2024 年 10 月 2 日。这个日期可以用来追查头像的来历。图片第一次上传的时间、最先把它叫作“奶蛙”的人，目前仍待考。${cite(4)}${cite(5)}</p>
    <h3>2025 年初至 2026 年初：奶蛙怎样笑了起来</h3>
    <p>据 Naiwa Hub 整理的传播记录，2025 年初已有配手机闹铃音乐的变形短片。同一张脸随着音乐换姿势、换造型。到 2026 年初，捧腹大笑的循环动图传开了。看静止的扶肚像，它只是安静地站着；等它弯腰、张嘴，肩膀和肚子一齐抖起来，同一双手就像是在努力按住笑意。聊天的人只要发出这一小段动作，对方就能读出一句“笑死我了”。${cite(4)}</p>
    <p>《奶蛙学·必修第一册》把这种差别画得很清楚。书页 99 的图 002 和图 003 并排摆着，两幅里双手都在腹前，前一幅睁眼直立，后一幅已经笑弯了腰。书页 32 又拿托腮图做例子：接在难题后面，像是在想答案；接在朋友说还要几分钟之后，又像是坐着等人。同一个角色由此能替发图的人说出好几种心情。${cite(6)}</p>
    <h3>2026 年夏：网友回头寻找原图</h3>
    <p>大笑动图已经有人认得时，最初的出处反而成了问题。7 月 30 日，看仙碎发布起源考据，把散落的截图和早期短片放回时间线上。8 月 8 日，優纱yusa 发布后续视频，星野智能体页面和它的日期成为讨论焦点。两次追查留下了两种可对照的材料：转发的图能看出大家熟悉的是哪个版本，保有头像和日期的页面则给出了更早的查找线索。${cite(4)}${cite(5)}${cite(7)}</p>
    <h3>2026 年 8 至 9 月：一只奶蛙有了同伴</h3>
    <p>同一时期，创作者已经开始问观众“选谁”。奶史_ 的《选择你的奶伴》让奶蛙与豆奶等角色并列出场，观众可以单独记住一个名字，再比较它们的长相。到了 9 月，铃溪AIGC 的《奶蛙：一百分的家》把角色放进有情节的短片里。一个捧腹动作可以在几秒内重复，一部短片却能让观众跟着同一角色看完一件事。${cite(8)}${cite(9)}</p>
    <p>本站收藏的《奶家族谱》记录了家族的另一面。图上除了写谁长什么样，还特意记下奶鼠与奶粉是一对欢喜冤家，奶狗爱找奶屎，奶鸡可以生出奶蛋。正是这些短短的关系说明，让读者能从一个名字顺着线找到另一个。原图未署日期，因此这里保留它对角色关系的记载，编年仍以有发布日期的作品为据。${cite(1)}</p>
    <h3>2026 年秋冬：从屏幕走进校园，再走进图鉴</h3>
    <p>11 月 12 日，《读特》报道了海外高校学生传递奶蛙立牌的活动。有人在校园里遇见它、拍下它，有人在网上追问这个黄色角色是谁，“奶家人”便在评论里解释。报道也记录了另一种玩法：创作者把奶蛙画进《蒙娜丽莎》《创造亚当》等名作，再把作品布置进线上展馆。前者把聊天里的形象搬到身边，后者让观众在熟悉的画面里重新认出它。${cite(3)}</p>
    <p>12 月 9 日，本站把收来的族谱、教材笔记和来图整理进可搜索的导图。<a href="?entry=art-styles">十六种艺术风格</a>保留了一张图比较不同画法的趣味；<a href="#expressions">表情与姿态</a>则把红脸皱眉、低头握拳和 mj奶娃放在一起，让读者比较同一形象的变化。当天，读者第一次可以用自己的昵称领取“奶家村”村民证。这个入口后来更名为<a href="village.html">加入奶神教</a>，原有昵称和加入日期沿用到新的成员证上。${cite(10)}</p>`);
}
function renderTopic() {
  return infobox("奶娃专题","assets/plates/01.jpg","奶蛙 · 侧身扶肚",[
    ["族谱",'<a href="wiki.html#members">家族名录</a>'],
    ["图像",'<a href="?view=gallery">图像档案</a>'],
    ["阅读",'<a href="wiki.html#textbook">《奶蛙学》笔记</a>']
  ])+'<div class="lead"><p>奶娃是本站围绕的主题。从《奶家族谱》里'+link("founder")+'扶着肚子的侧身像，到生活场景、物件和表情，爱好者可以在这里对照图像与名字，查看各自的记载。</p></div>'+
    historySection()+
    section("family","从族谱认角色",'<p>原图称'+link("founder")+'为开创者。其他成员也可以从轮廓辨认。'+link("mouse")+'有圆耳和尾巴，'+link("hen")+'有鸡冠和尾羽，'+link("bean")+'像一颗长着两只小脚的黄豆。'+cite(1)+'</p><a href="wiki.html#members">浏览家族名录（'+window.familyEntries.length+' 项）</a>')+
    poseSection()+
    section("illustrations","从图版看变化",'<div class="plates selected">'+[plates[0],plates[7],plates[9]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">浏览图像档案</a>')+
    section("branches","按主题继续阅读",'<div class="branch-catalog">'+branchCatalog()+'</div>')+
    sources([posterSource, gallerySource,
      '<a href="https://finance.sina.cn/2026-11-12/detail-iniynppc3872413.d.html">《读特》：从“奶龙”到“奶蛙”</a>，2026 年 11 月 12 日，21世纪经济报道转载。',
      '<a href="https://naiwahub.com/zh/about">Naiwa Hub：奶蛙的故事</a>，据早期截图、短片和考据视频整理的时间线。',
      '<a href="https://www.bilibili.com/video/BV1h4uG61EcT/">優纱yusa 的奶蛙溯源视频</a>，2026 年 8 月 8 日。',
      "《"+window.textbook.title+"》第三章第三节，书页 32（PDF 第 40 页），形态图谱第 1 页，书页 99（PDF 第 107 页）。",
      '<a href="https://www.bilibili.com/video/BV1er3x68EZT/">看仙碎的奶蛙起源考据</a>，2026 年 7 月 30 日。',
      '<a href="https://www.bilibili.com/video/BV1t4uh6tENG/">奶史_：《选择你的奶伴》</a>，2026 年 8 月 7 日。',
      '<a href="https://www.bilibili.com/video/BV1U7bN6TEMc/">铃溪AIGC：《奶蛙：一百分的家》</a>，2026 年 9 月 7 日。',
      '<a href="https://github.com/Nicolat777/nai-family/commits/c110266aef8ee97b2e330fdc49db28814b1f9359/">本站版本记录</a>，截至 2026 年 12 月 9 日的图鉴和奶家村更新。'
    ]);
}
function worldFigure(entry, detailed = false) {
  const texts = detailed ? [entry.caption, entry.description, ...entry.details] : [entry.caption];
  const heading = detailed ? escapeText(entry.name) : worldLink(entry);
  const id = (detailed ? "pose-" : "plate-")+escapeText(entry.id);
  return '<figure class="plate" id="'+id+'"><button type="button" data-world="'+escapeText(entry.id)+'" aria-label="放大'+escapeText(entry.name)+'图像"><img loading="lazy" src="'+escapeText(entry.portrait)+'" alt="'+escapeText(entry.caption)+'"></button><figcaption><strong>'+heading+'</strong>'+texts.map(line=>'<p>'+escapeText(line)+'</p>').join("")+'</figcaption></figure>';
}
function poseSection() {
  return section("expressions","奶娃的表情与姿态",'<div class="plates pose-studies">'+window.naiwaPoses.map(entry=>worldFigure(entry,true)).join("")+'</div>');
}
function renderGallery() {
  const groups = [["poses","姿态","动作与站姿"],["scenes","场景","生活场景"],["costume","装扮","服饰与配件"]];
  return '<div class="lead"><p>档案收录十三幅动作、场景及装扮图版，另有十五幅来自家族条目和奶娃专题的图像。点选图片可放大，下方带链接的图题可打开对应的介绍。</p></div>'+
    groups.map(([id,group,name])=>section(id,name,'<div class="plates">'+plates.filter(p=>p.group===group).map(plateFigure).join("")+'</div>')).join("")+
    window.worldBranches.map(branch=>section("branch-"+escapeText(branch.id),escapeText(branch.name),'<div class="plates">'+branchItems(branch.id).map(entry=>worldFigure(entry)).join("")+'</div>')).join("")+
    section("expressions","奶娃的表情与姿态",'<div class="plates">'+window.naiwaPoses.map(entry=>worldFigure(entry)).join("")+'</div>')+
    section("notes","图版说明",'<p>来图中两张“栏杆旁的身影”画面相同，在此合并展出。图题描述画面中可见的特征；没有标明名字的造型，按姿态或装扮收录。</p><p>向右伸掌与扶肚全身像采用相同姿势的较大图源，按来图构图裁切。两图分别见 <a href="https://naiwahub.com/zh/memes/dot-naiwa-0204">《奶问》</a>和<a href="https://naiwahub.com/zh/memes/ghn-nailongnaiwa-40dd4acd59d0">《奶蛙侧身双手扶肚站立》</a>。其余十一幅使用 AI 辅助修复。蓝色蝴蝶结书包、眨眼举拳两幅已清理右下角水印。放大时看到的细小纹理可能包含重建细节。</p>');
}
let content, sectionName;
if (gallery) {
  content = renderGallery();
  sectionName = "图像资料";
} else if (topic) {
  content = renderTopic();
  sectionName = "主题阅读";
} else if (worldEntry) {
  content = renderWorldEntry(worldEntry);
  sectionName = "主题条目";
} else if (current) {
  content = renderMember(current);
  sectionName = "家族成员";
} else {
  content = renderHome();
  sectionName = "站点总览";
}
article.innerHTML = '<div class="crumb"><a href="wiki.html">百科首页</a><span>／</span>'+sectionName+'</div><h1 id="top">'+escapeText(title)+'</h1>'+content;

const sections = [...article.querySelectorAll("section.chapter")];
const toc = document.getElementById("toc");
const menu = document.getElementById("article-menu");
const mobileMenu = matchMedia("(max-width:720px)");
function sizeMenu() { menu.open = !mobileMenu.matches; }
sizeMenu();
mobileMenu.addEventListener("change",sizeMenu);
toc.addEventListener("click",event => {
  if (mobileMenu.matches && event.target.closest("a")) menu.open = false;
});
toc.innerHTML = [['top',gallery?'档案概览':'条目概述'],...sections.map(s=>[s.id,s.querySelector("h2").textContent])].map(([id,name])=>'<a href="#'+id+'">'+name+'</a>').join("");
function markSection() {
  let active = "top";
  for (const s of sections) if (s.getBoundingClientRect().top < 150) active = s.id;
  for (const a of toc.children) {
    if (a.hash==="#"+active) a.setAttribute("aria-current","location"); else a.removeAttribute("aria-current");
  }
}
markSection();
addEventListener("scroll",markSection,{passive:true});
if (location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());

const dialog = document.getElementById("viewer");
function openView(name,src,caption) {
  document.getElementById("viewer-title").textContent=name;
  const image = document.getElementById("viewer-img");
  image.src=src;
  image.alt=name;
  document.getElementById("viewer-caption").textContent=caption;
  dialog.showModal();
}
article.addEventListener("click",e=>{
  const button=e.target.closest("button");
  if (!button) return;
  if (button.dataset.plate) {
    const plate=plates.find(p=>p.id===button.dataset.plate);
    openView(plate.title,plate.src,plate.caption);
  } else if (button.dataset.world) {
    const entry = worldById.get(button.dataset.world);
    openView(entry.name, entry.portrait, entry.caption);
  } else if (button.id==="hero-image") {
    const img=button.querySelector("img");
    openView(img.alt,img.src,button.nextElementSibling.textContent);
  }
});
document.getElementById("close-view").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog) dialog.close();};
