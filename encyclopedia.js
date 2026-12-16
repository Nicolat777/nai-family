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
const branchesById = new Map(window.worldBranches.map(branch => [branch.id, branch]));
function wikiRoute() {
  const url = new URL(location.href);
  const entry = url.searchParams.get("entry");
  if (worldById.get(entry)?.owner) {
    return new URL(entryUrl(worldById.get(entry)),url);
  } else if (url.hash === "#branch-expressions") {
    const view = url.searchParams.get("view");
    if (!["gallery","naiwa"].includes(view) && !["founder","naiwa"].includes(entry)) url.search = "?view=naiwa";
    url.hash = "expressions";
  } else if (["#branch-creatures","#branch-objects"].includes(url.hash)) {
    url.hash = "branch-new-members";
  }
  // Keep bookmarks to the long-form family article working after the portal split.
  const familySections = /^#(features|relations|illustrations|sources|src-\d+|textbook|family-stories|branches|branch-new-members)$/;
  if (!entry && !url.searchParams.has("view") && familySections.test(url.hash)) {
    url.searchParams.set("view","family");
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
const isFamilyArticle = params.get("view") === "family";
const isAtlas = params.get("view") === "top30";
const isRemix = params.get("view") === "remix";
const gallery = params.get("view") === "gallery";
const topic = params.get("view") === "naiwa" || params.get("entry") === "naiwa";
const article = document.getElementById("article");
const title = isRemix ? "奶蛙的六张面孔" : isAtlas ? "奶家生物30强" : gallery ? "图像档案" : topic ? "奶蛙专题" : current?.name || worldEntry?.name || (isFamilyArticle ? "奶家族" : "奶蛙百科");
document.title = title + " · 奶站";
document.getElementById(gallery ? "tab-gallery" : "tab-entry").setAttribute("aria-current","page");
const link = id => '<a href="?entry='+id+'">'+byId.get(id).name+'</a>';
const cite = n => '<sup><a href="#src-'+n+'" aria-label="来源 '+n+'">['+n+']</a></sup>';
function escapeText(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c]));
}
function worldLink(entry) {
  return '<a href="'+entryUrl(entry)+'">'+escapeText(entry.name)+'</a>';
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
function memberList(entries) {
  return '<div class="member-list">'+entries.map(entry =>
    '<a href="'+entryUrl(entry)+'"><img loading="lazy" src="'+escapeText(entry.portrait)+'" alt=""><span>'+escapeText(entry.name)+'</span></a>'
  ).join("")+'</div>';
}
function renderPortal() {
  const culture = branchItems("culture");
  document.body.classList.add("wiki-home");
  document.querySelector(".contents").hidden = true;
  article.innerHTML = `
    <div class="wiki-intro" id="top">
      <div class="wiki-title">
        <img src="assets/portraits/mouse.webp" alt="">
        <h1>奶蛙百科</h1>
        <img src="assets/portraits/little.webp" alt="">
      </div>
      <p>收录 <a href="#members">${window.characters.length} 位家族成员</a> 和 <a href="#branch-culture">${culture.length} 份文化图录</a></p>
      <div id="portal-search"></div>
    </div>
    <nav class="reading-guide" aria-label="阅读指引">
      <h2><svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/></svg>阅读指引</h2>
      <div>
        <a href="?view=naiwa">认识奶蛙</a>
        <a href="?view=naiwa#history">奶蛙历史</a>
        <a href="?view=family">家族概述</a>
        <a href="?view=top30">图鉴索引</a>
        <a href="?view=family#textbook">教材笔记</a>
        <a href="?view=remix">二创专题</a>
      </div>
      <button type="button" data-random>随机条目</button>
    </nav>
    <section data-recommendations aria-label="推荐条目"></section>
    <section id="members">
      <div class="index-heading"><h2>成员名录</h2><a href="map.html">查看家族导图 <span aria-hidden="true">→</span></a></div>
      ${memberList(window.characters)}
    </section>
    <section id="branch-culture">
      <div class="index-heading"><h2>文化图录</h2><a href="?view=gallery">浏览图像档案 <span aria-hidden="true">→</span></a></div>
      ${memberList(culture)}
    </section>
    <nav class="wiki-more" aria-label="延伸阅读">
      <a href="?view=family#relations">家族关系</a>
      <a href="?view=family#family-stories">家族小记</a><a href="?view=remix#works">B 站片单</a>
      <a href="#top">返回顶部 ↑</a>
    </nav>`;
  const finder = document.querySelector(".finder");
  finder.classList.add("main-search");
  finder.querySelector("input").placeholder = "搜索条目、别名或图鉴编号";
  document.getElementById("portal-search").append(finder);
}
function familyMapLink(entry) {
  return 'map.html?branch=family&amp;member='+encodeURIComponent(entry.id);
}
function sources(items) {
  return section("sources","资料来源",'<ol class="sources">'+items.map((item,index)=>'<li id="src-'+(index+1)+'">'+item+'</li>').join("")+'</ol>');
}
const posterSource = '<a href="assets/family-reference.jpg">《奶家族谱》参考图</a>，本族谱收录的成员名册及关系说明。';
const gallerySource = '<a href="?view=gallery">本站图像档案</a>，动作、服饰和场景说明依据画面整理。';
function textbookNotes(notes, citation) {
  if (!notes.length) return "";
  const body = notes.map(note =>
    '<p>'+note.text+' <small class="book-ref">（'+note.ref+'）</small>'+cite(citation)+'</p>'
  ).join("");
  return section("textbook","教材笔记",body);
}
const bookSource = '《'+window.textbook.title+'》，页码标注见各段教材笔记。';
function atlasFact(id) {
  const row = window.top30.find(item => item.member.id === id);
  return row ? [["图鉴编号",'<a href="?view=top30#rank-'+row.number+'">奶家生物30强 · '+row.number+' 号</a>']] : [];
}
function renderAtlas() {
  const rows = window.top30.map(({member, number, image}) =>
    '<li id="rank-'+number+'"><a href="'+entryUrl(image)+'"><span>'+String(number).padStart(2,"0")+'</span>'+
    '<img src="'+escapeText(image.portrait)+'" alt=""><b>'+escapeText(member.name)+'</b></a></li>'
  );
  return '<div class="lead"><p>下列编号沿用「美胃蟹皇饱」发布的《奶家生物30强》图版。点击肖像可查阅词条，豆奶、奶蛇与奶兔另附图中所见的姿态。</p></div>'+
    section("first","01 — 15",'<ol class="rank-grid">'+rows.slice(0,15).join("")+'</ol>')+
    section("second","16 — 30",'<ol start="16" class="rank-grid">'+rows.slice(15).join("")+'</ol>')+
    section("atlas-notes","图版说明",'<p>原图以编号标记角色。名称据形象与下列图鉴对照整理，编号仅表示该图的排列顺序。其他角色见<a href="wiki.html#members">完整成员名录</a>。</p>')+
    sources(['「美胃蟹皇饱」《奶家生物30强》视频截图，图版次序。','<a href="https://milkyfrog.com/">Milky Frog《奶氏家族图鉴》</a>，大耳奶兜、奶神、奶天使、奶跳蛙及豆奶等肖像。','<a href="https://naiwahub.com/zh/assets?character=tea">Naiwa Hub《奶茶》</a>，奶茶正面像。','<a href="https://nai-world.pages.dev/">《奶系生物》</a>，奶蛇、奶兔及第 21 至 30 号肖像。','<a href="wiki.html#members">奶家族成员名录</a>，其余肖像出处见各词条。']);
}
function renderFamily() {
  return infobox("奶家族","assets/plates/05.jpg","奶蛙 · 扶肚全身像",[
    ["主题",'<a href="?view=naiwa">奶蛙专题</a>'],["二创",'<a href="?view=remix">奶蛙的六张面孔</a>'],["名录",'<a href="wiki.html#members">'+window.characters.length+' 位成员</a>'],["图鉴",'<a href="?view=top30">奶家生物30强</a>'],["图片",'<a href="?view=gallery">图像档案</a>'],["导览",'<a href="map.html">家族导图</a>']
  ])+'<div class="lead"><p><b>奶家族</b>是以<a href="?entry=founder">奶蛙</a>为原型，由网友在表情包、短片及图鉴中共同创作的一组角色。早期奶蛙以双手扶腹的姿态出现。随着形象的传播，创作者为它增添了同伴，并以族谱的形式记录各成员之间的关系。有关原型的来历，参见<a href="?view=naiwa#history">奶蛙的历史</a>。</p><p>图录所收的<a href="?entry=kingdom-card">奶蛙王国证件</a>借用证件的栏位与肖像格式，<a href="?entry=art-styles">十六格风格图</a>则以同一角色为对象，并列呈现不同艺术风格。</p><p>角色的衍生形式包括食品与器物造型。'+worldLink(worldById.get("sushi"))+'以海苔连接角色与饭团，'+worldLink(worldById.get("omurice"))+'以蛋皮表现躯干，'+worldLink(worldById.get("mug"))+'则将腹部与杯身结合。<a href="?view=naiwa#expressions">奶蛙图版</a>另行收录角色的姿态与服装。</p><p>《奶家族谱》将开创者'+link("founder")+'列在最上方，随后并列介绍奶蛋、小奶蛙、奶鼠等成员。在这些黄色形象之外，族谱中还有粉色的'+link("pink")+'和黑色短发的人形角色'+link("soy")+'。'+cite(1)+'</p></div>'+
  section("branches","主题索引",'<div class="branch-catalog">'+branchCatalog()+'</div>')+
  section("features","形象特征",'<p>在奶蛙的侧身像里，头部和躯干连成一条弧线，腹部颜色较浅，手指和脚趾的末端较深。扶肚近景突出眼睛与双手，全身像则保留了两脚分开的站姿。'+cite(2)+'</p><p>其他成员有各自的辨认线索。'+link("mouse")+'有圆耳和细尾，'+link("rabbit")+'的双耳细长而直立，'+link("hen")+'则有红色鸡冠和扇形尾羽。'+link("bean")+'体形近似圆豆，底部露出双足；'+link("soy")+'具有短发和人形面孔。</p>')+
  section("relations","家族关系",'<p>《奶家族谱》明确记有以下三组关系。'+cite(1)+'</p><ul class="relations"><li>'+link("hen")+'可以生出'+link("egg")+'。</li><li>'+link("mouse")+'与'+link("pink")+'是一对欢喜冤家。</li><li>'+link("dog")+'常寻找'+link("poo")+'。</li></ul><p>本站另补记了一条亲缘：'+link("soy")+'是奶蛙和豆包杂交的产物。</p>')+
  textbookNotes(window.textbook.overview,4)+
  section("family-stories","家族小记","")+
  section("illustrations","图像选读",'<p>同一类黄色形象可以通过姿势、配饰和取景变化呈现不同情境。以下三张分别以站姿、服饰和手势为重点。</p><div class="plates selected">'+[plates[1],plates[7],plates[2]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">浏览完整图像档案</a>')+
  sources([posterSource,gallerySource,'<a href="https://milkyfrog.com/">Milky Frog 奶氏家族图鉴</a>，成员名称与肖像对照。',bookSource]);
}
function readingSection(id, references) {
  const reading = memberReadings[id];
  if (!reading) return "";
  const number = references.push('<a href="'+escapeText(reading.url)+'">'+escapeText(reading.label)+'</a>');
  return section("reading",escapeText(reading.title),'<p>'+escapeText(reading.text)+cite(number)+'</p>');
}
function entryLead(entry) {
  const name = escapeText(entry.name);
  return escapeText(entry.description).replace(name, "<b>"+name+"</b>");
}
function renderMember(m) {
  const info = window.articles[m.id];
  const related = relationships[m.id];
  const hero = m.id === "founder" ? "assets/plates/05.jpg" : m.portrait;
  const figure = infobox(m.name,hero,m.name+'的形象图',[
    ...(m.id === "soy" ? [["双亲（本站设定）",'<a href="?entry=founder">奶蛙</a>、豆包']] : []),
    ...(related ? [["关联成员",link(related[0])]] : []),
    ...(m.id === "sigma" ? [["别名","奶格玛"]] : []),
    ...(m.id === "founder" ? [["历史",'<a href="?view=naiwa#history">奶蛙的历史</a>'],["二创",'<a href="?view=remix">六张面孔</a>']] : []),
    ...atlasFact(m.id),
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
  const intro = provided
    ? '<b>奶蛙</b>是一个绿眼睛、黄皮肤、双手扶着肚子的网络角色。它的形象可追溯到一张为奶龙智能体生成的<a href="?view=naiwa#history">AI 头像</a>。在聊天里，它常常笑得直不起腰。在《奶家族谱》里，它是<a href="wiki.html#members">奶家族</a>的开创者。'+cite(1)
    : entryLead(m);
  return figure+'<div class="lead"><p>'+intro+'</p></div>'+
    section("features","形象特征",'<p>'+info.appearance+cite(provided?3:2)+'</p>')+
    section("record","族谱记载",'<p>'+info.notes+notesReferences+'</p>'+(related?'<p>另见'+link(related[0])+'条目。</p>':''))+
    reading+
    (provided ? section("stories","二创里的奶蛙",`
      <p>在${workLink("home","《一百分的家》")}里，奶蛙坐在课桌前，用画笔给自己画了一个家。等妈妈、过生日、跟伙伴玩捉迷藏，这些故事让一张大家熟悉的笑脸有了童年。</p>
      <p>同一张脸也能演远古怪物、坐上名画里的长桌。读<a href="?view=remix">《奶蛙的六张面孔》</a>，看不同作者怎样给它安排身世，或直接浏览<a href="?view=remix#works">B 站片单</a>。</p>`) : "")+
    textbookNotes(note ? [note] : [],bookNumber)+
    poseSection(m.id)+
    (provided?section("illustrations","动作图版",'<div class="plates selected">'+[plates[0],plates[2],plates[3]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">更多角色图像</a>'):'')+
    section("related","参见",'<div class="see">'+(provided?link("soy"):"")+'<a href="wiki.html#members">奶家族成员名录</a><a href="'+familyMapLink(m)+'">家族关系导图</a><a href="?view=gallery">图像档案</a></div>')+sources(references);
}
function renderWorldEntry(entry) {
  const branch = branchesById.get(entry.branch);
  const text = [entry.description, ...entry.details].join(" ").replaceAll(entry.name, "");
  const related = branch.id === "culture"
    ? branchItems("culture").filter(item => item.id !== entry.id)
    : window.characters.filter(item => item.id !== "founder" && text.includes(item.name));
  const facts = atlasFact(entry.id);
  if (entry.aliases.length) facts.push(["检索别名", entry.aliases.map(escapeText).join("、")]);
  if (entry.provisional) facts.push(["名称", "依图暂称"]);
  facts.push(["家族导图", '<a href="'+familyMapLink(entry)+'">在图中定位</a>']);
  let source = escapeText(entry.source);
  if (entry.sourceUrl) {
    facts.push(["图像出处", sourceLink(entry, "查看来源")]);
    source = sourceLink(entry, entry.source);
  } else if (/^https?:\/\/\S+$/.test(entry.source)) {
    source = '<a href="'+escapeText(entry.source)+'">查看图像来源</a>';
  }
  const naming = entry.provisional
    ? section("name","名称说明",'<p>本站按图中可辨认的特征，暂称这幅图为“'+escapeText(entry.name)+'”，便于在导图和图像档案中查找。'+cite(1)+'</p>')
    : "";
  const figure = infobox(escapeText(entry.name),escapeText(entry.portrait),escapeText(entry.caption),facts);
  const references = [source+' · <a href="?view=gallery#plate-'+escapeText(entry.id)+'">在图像档案中查看</a>'];
  const reading = readingSection(entry.id, references);
  const details = entry.details.map(line => '<p>'+escapeText(line)+'</p>').join("");
  return figure+'<div class="lead"><p>'+entryLead(entry)+cite(1)+'</p></div>'+
    section("features","图像解读", details)+reading+naming+poseSection(entry.id)+
    section("related","参见",'<div class="see">'+related.map(worldLink).join("")+'<a href="wiki.html#members">奶家族成员名录</a><a href="?view=gallery#branch-'+escapeText(branch.id)+'">图像档案</a></div>')+
    sources(references);
}
function historySection() {
  return section("history","奶蛙的历史",`
    <h3>2024 年秋的头像记录</h3>
    <p>奶蛙的形象与深圳原创动画角色奶龙有关。据《读特》报道，有网友使用生成式人工智能为奶龙制作智能体头像，生成的角色腹部隆起，四肢细长。在早期流传的截图中，还可辨认出浅色肚皮、突出眼眶的绿色眼睛及颜色较深的手掌。${cite(3)}${cite(4)}</p>
    <p>后来的考据视频记录了星野平台上一张较完整的头像。该智能体页面标注的创建日期为 2024 年 10 月 2 日，可作为追溯图像的时间线索。图像的首次公开时间及“奶蛙”一名的最早使用者仍待考。${cite(4)}${cite(5)}</p>
    <h3>2025 年初至 2026 年初的短片与循环动图</h3>
    <p>据 Naiwa Hub 的整理，2025 年初已出现以手机闹铃为配乐的形态变化短片，角色随节奏改变姿势。至 2026 年初，捧腹大笑的循环动图已在聊天中流传。与直立的扶肚像相比，动图增加了弯腰、张口及肩腹抖动等动作，使原有姿势获得了表达笑意的功能。${cite(4)}</p>
    <p>《奶蛙学·必修第一册》第 99 页并列收录了这两类姿态。图 002 中角色睁眼直立，图 003 中角色弯腰大笑。该书第 32 页还以托腮图说明对话语境对释义的影响：围绕难题的对话使托腮具有思索的含义，在约定到达时间的对话中则可表示等待。${cite(6)}</p>
    <h3>2026 年春，从笑脸到身世</h3>
    <p>“大笑奶龙”是这幅形象流传时的一个叫法。到了 2026 年春天，网友把头像的消失、它和奶龙的相似之处编进了故事，称它“似龙非龙，似蛙非蛙”。一张旧头像由此有了新身世。这个版本里，奶龙成了兄长，奶蛙成了想被家人接纳的孩子。${cite(11)}</p>
    <h3>2026 年夏的图像溯源</h3>
    <p>7 月 30 日，看仙碎发布考据视频，汇集早期截图与短片。8 月 5 日，看仙碎又在${workLink("origin","《奶蛙，出处确认》")}中追查原图。8 月 8 日，優纱yusa 的后续视频讨论了星野智能体页面及其创建日期。转发记录可用于比较不同时期流通的形象，平台页面则为特定头像提供了可核对的日期。${cite(4)}${cite(5)}${cite(7)}</p>
    <h3>2026 年 8 至 9 月的家族叙事</h3>
    <p>奶史_ 的短片《选择你的奶伴》以角色选择为题，让奶蛙、豆奶等形象并列出场。9 月，铃溪AIGC 发布《奶蛙：一百分的家》，将角色置于连续情节中。这两部作品分别呈现了家族成员作为候选角色和叙事角色的用法。${cite(8)}${cite(9)}</p>
    <p>未署日期的《奶家族谱》另行记述了成员间的关系。其中奶鼠与奶粉被称为“欢喜冤家”，奶狗常寻找奶屎，奶鸡可以生出奶蛋。该图可作为这些设定的文字出处，其成图时间尚无定论。${cite(1)}</p>
    <h3>2026 年秋，一家人玩起了躲猫猫</h3>
    <p>9 月 30 日，奶史_ 发布${workLink("hide","《奶家人躲猫猫大赛》废弃医院篇")}。10 月，${workLink("academy","《奶蛙学院：思想的广场》")}和${workLink("mother","《奶蛙突然回来的妈妈》")}相继发布。创作者把奶家人带进游戏、校园和亲情短剧。到 11 月，还有人搭出了能走进去的${workLink("world","《奶蛙国度》")}。</p>
    <h3>2026 年秋冬的线下传播与图鉴编纂</h3>
    <p>11 月 12 日，《读特》报道了海外高校间自发传递奶蛙立牌的活动。报道亦提到，网友将奶蛙形象嵌入《蒙娜丽莎》《创造亚当》等名作的再创作，并将作品陈列于线上展馆。${cite(3)}</p>
    <p>12 月 9 日，本站将族谱、教材笔记和图像资料整理为可检索的导图。<a href="?entry=art-styles">十六种艺术风格</a>收录同一角色的多种视觉转译，<a href="#expressions">表情与姿态</a>收录皱眉、握拳等形象。同日启用的昵称成员证最初以“奶家村”为名，后更名为<a href="village.html">奶神教成员证</a>，沿用原有昵称和加入日期。${cite(10)}</p>
    <h3>2026 年 12 月的商标讨论</h3>
    <p>有人为“奶蛙”申请商标的消息传开后，大家从追问“谁做出了第一张图”，谈到了“谁能代表奶家人”。<a href="?view=remix#making">二创观察</a>整理了申请方的回应和爱好者的顾虑。${cite(12)}</p>`);
}
function renderTopic() {
  return infobox("奶蛙专题","assets/plates/01.jpg","奶蛙 · 侧身扶肚",[
    ["族谱",'<a href="wiki.html#members">家族名录</a>'],
    ["图像",'<a href="?view=gallery">图像档案</a>'],
    ["二创",'<a href="?view=remix">六张面孔</a>'],
    ["阅读",'<a href="wiki.html?view=family#textbook">《奶蛙学》笔记</a>']
  ])+`<div class="lead">
    <p>${link("founder")}有一双突出的绿眼睛，肚子圆鼓鼓的，两只手总搭在肚皮上。它原先出现在一张 AI 生成的头像里。网友让它弯下腰、眯起眼，配上笑声，就有了聊天里常见的捧腹大笑。${cite(3)}${cite(4)}</p>
    <p>后来有人给它穿上校服，画了一个家。有人给它添了${link("egg")}、${link("mouse")}和${link("dog")}这些亲戚。在《奶家族谱》里，奶蛙成了这一大家子的开创者。${cite(1)}</p>
    <p>一张让人发笑的表情包，怎么又让人心疼了？</p>
    <div class="topic-frames" aria-hidden="true">
      <span class="still still-laugh"></span><span class="still still-home"></span><span class="still still-academy"></span>
    </div>
    <p class="topic-links"><a href="?view=remix">读《奶蛙的六张面孔》 →</a><a href="?view=remix#works">看 B 站片单</a></p>
  </div>`+
    historySection()+
    section("family","族谱中的角色",'<p>原图称'+link("founder")+'为开创者。其他成员也可以从轮廓辨认。'+link("mouse")+'有圆耳和尾巴，'+link("hen")+'有鸡冠和尾羽，'+link("bean")+'像一颗长着两只小脚的黄豆。'+cite(1)+'</p><a href="wiki.html#members">浏览家族名录（'+window.characters.length+' 位）</a>')+
    poseSection()+
    section("illustrations","图像选录",'<div class="plates selected">'+[plates[0],plates[7],plates[9]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">浏览图像档案</a>')+
    section("branches","专题索引",'<div class="branch-catalog">'+branchCatalog()+'</div>')+
    sources([posterSource, gallerySource,
      '<a href="https://finance.sina.cn/2026-11-12/detail-iniynppc3872413.d.html">《读特》：从“奶龙”到“奶蛙”</a>，2026 年 11 月 12 日，21世纪经济报道转载。',
      '<a href="https://naiwahub.com/zh/about">Naiwa Hub：奶蛙的故事</a>，据早期截图、短片和考据视频整理的时间线。',
      '<a href="https://www.bilibili.com/video/BV1h4uG61EcT/">優纱yusa 的奶蛙溯源视频</a>，2026 年 8 月 8 日。',
      "《"+window.textbook.title+"》第三章第三节，书页 32（PDF 第 40 页），形态图谱第 1 页，书页 99（PDF 第 107 页）。",
      '<a href="https://www.bilibili.com/video/BV1er3x68EZT/">看仙碎的奶蛙起源考据</a>，2026 年 7 月 30 日。',
      '<a href="https://www.bilibili.com/video/BV1t4uh6tENG/">奶史_：《选择你的奶伴》</a>，2026 年 8 月 7 日。',
      '<a href="https://www.bilibili.com/video/BV1U7bN6TEMc/">铃溪AIGC：《奶蛙：一百分的家》</a>，2026 年 9 月 7 日。',
      '<a href="https://github.com/Nicolat777/nai-family/commits/c110266aef8ee97b2e330fdc49db28814b1f9359/">本站版本记录</a>，截至 2026 年 12 月 9 日的图鉴和成员证更新。',
      '<a href="https://m.sohu.com/coo/zmtq/1113619120_220034">VISTA 看天下对奶蛙身世与传播的报道</a>，早期称谓及网友创作的独白。',
      '<a href="https://eu.36kr.com/zh/p/4098588307178760">36 氪对奶蛙商标申请的报道</a>，申请方回应与社群讨论。'
    ]);
}
function sourceLink(entry, label) {
  return '<a href="'+escapeText(entry.sourceUrl)+'">'+escapeText(label)+'</a>';
}
function worldFigure(entry, detailed = false) {
  const texts = detailed ? [entry.caption, entry.description, ...entry.details].filter(Boolean) : [entry.caption];
  const heading = detailed ? escapeText(entry.name) : worldLink(entry);
  const id = (detailed ? "pose-" : "plate-")+escapeText(entry.id);
  const credit = entry.sourceUrl ? '<p>'+sourceLink(entry,entry.source)+'</p>' : "";
  return '<figure class="plate" id="'+id+'"><button type="button" data-world="'+escapeText(entry.id)+'" aria-label="放大'+escapeText(entry.name)+'图像"><img loading="lazy" src="'+escapeText(entry.portrait)+'" alt="'+escapeText(entry.caption)+'"></button><figcaption><strong>'+heading+'</strong>'+texts.map(line=>'<p>'+escapeText(line)+'</p>').join("")+credit+'</figcaption></figure>';
}
function poseSection(owner = "founder") {
  const figures = window.characterPoses.filter(entry => entry.owner === owner);
  if (!figures.length) return "";
  return section("expressions","姿态与服饰",'<div class="plates pose-studies">'+figures.map(entry=>worldFigure(entry,true)).join("")+'</div>');
}
function renderGallery() {
  const groups = [["poses","姿态","动作与站姿"],["scenes","场景","生活场景"],["costume","装扮","服饰与配件"]];
  return '<div class="lead"><p>本档案按姿态、服饰、场景及衍生形态收录图像。按图版编号查阅请见<a href="?view=top30">奶家生物30强</a>。角色造型按其所属角色编目。群像与成长年表收录于<a href="daily.html">奶家人日常</a>。</p></div>'+
    groups.map(([id,group,name])=>section(id,name,'<div class="plates">'+plates.filter(p=>p.group===group).map(plateFigure).join("")+'</div>')).join("")+
    window.worldBranches.map(branch=>section("branch-"+escapeText(branch.id),escapeText(branch.name),'<div class="plates">'+branchItems(branch.id).map(entry=>worldFigure(entry)).join("")+'</div>')).join("")+
    section("expressions","角色姿态与服饰",'<div class="plates">'+window.characterPoses.map(entry=>worldFigure(entry)).join("")+'</div>')+
    section("notes","图版说明",'<p>来图中两张“栏杆旁的身影”画面相同，在此合并展出。图题描述画面中可见的特征；没有标明名字的造型，按姿态或装扮收录。</p><p>向右伸掌与扶肚全身像采用相同姿势的较大图源，按来图构图裁切。两图分别见 <a href="https://naiwahub.com/zh/memes/dot-naiwa-0204">《奶问》</a>和<a href="https://naiwahub.com/zh/memes/ghn-nailongnaiwa-40dd4acd59d0">《奶蛙侧身双手扶肚站立》</a>。原有十三幅图版中，其余十一幅使用 AI 辅助修复。奶蕉与生肖头套的本站示意图另附 X 原帖，可对照阅读。蓝色蝴蝶结书包、眨眼举拳两幅已清理右下角水印。放大时看到的细小纹理可能包含重建细节。</p>');
}
const renderPage = isRemix ? renderRemix : isAtlas ? renderAtlas : gallery ? renderGallery
  : topic ? renderTopic : worldEntry ? () => renderWorldEntry(worldEntry)
  : current ? () => renderMember(current) : isFamilyArticle ? renderFamily : null;

if (renderPage) {
  article.innerHTML = `
    <nav class="crumb" aria-label="百科导航">
      <a href="wiki.html">百科首页</a><span aria-hidden="true">/</span><a href="wiki.html#members">成员名录</a>
      <button type="button" data-random>随机条目</button>
    </nav>
    <h1 id="top">${escapeText(title)}</h1>` + renderPage();
  if (isRemix) initRemix();
  setupContents();
} else {
  renderPortal();
}

function setupContents() {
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
}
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
