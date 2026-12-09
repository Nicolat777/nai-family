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
  return 'index.html?branch=family&amp;member='+encodeURIComponent(entry.id);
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
    ["主题",'<a href="?view=naiwa">奶娃专题</a>'],["奶家族",'<a href="#members">'+window.familyEntries.length+' 个条目</a>'],["图片",'<a href="?view=gallery">图像档案</a>'],["导览",'<a href="index.html">主题导图</a>']
  ])+'<div class="lead"><p><b>奶神教</b>是爱好者整理的<a href="wiki.html?view=naiwa">奶娃</a>主题介绍站。收藏中有一张虚构的<a href="?entry=kingdom-card">奶蛙王国证件</a>，照片栏里是托着腮的奶蛙。另一幅<a href="?entry=art-styles">十六格风格图</a>给同一张绿眼小脸换了十六种画法，从穿长袍的形象一直画到只剩色块与眼睛的轮廓。</p><p>'+worldLink(worldById.get("sushi"))+'用海苔把趴着的奶蛙和米饭包在一起，'+worldLink(worldById.get("omurice"))+'的金黄蛋皮上淋着番茄酱，连'+worldLink(worldById.get("mug"))+'也长出了扶肚的小手。<a href="?view=naiwa#expressions">奶娃的表情与姿态</a>里，还能看到皱起眉头和低头握拳的奶娃。</p><p>《奶家族谱》将开创者'+link("founder")+'列在最上方，随后并列介绍奶蛋、小奶蛙、奶鼠等成员。在这些黄色形象之外，族谱中还有粉色的'+link("pink")+'和黑色短发的人形角色'+link("soy")+'。'+cite(1)+'</p></div>'+
  section("branches","主题索引",'<div class="branch-catalog">'+branchCatalog()+'</div>')+
  section("features","形象特征",'<p>在奶蛙的侧身像里，头部和躯干连成一条弧线，腹部颜色较浅，手指和脚趾的末端较深。扶肚近景突出眼睛与双手，全身像则保留了两脚分开的站姿。'+cite(2)+'</p><p>其他成员有各自的辨认线索。'+link("mouse")+'有圆耳和细尾，'+link("rabbit")+'的双耳细长而直立，'+link("hen")+'则有红色鸡冠和扇形尾羽。名称相近的'+link("bean")+'和'+link("soy")+'，在体态上也很容易区分。</p>')+
  section("relations","家族关系",'<p>族谱中明确写出的关系有三组。浏览关系导图时，可以沿带文字的连线查看它们。'+cite(1)+'</p><ul class="relations"><li>'+link("hen")+'可以生出'+link("egg")+'。</li><li>'+link("mouse")+'与'+link("pink")+'是一对欢喜冤家。</li><li>总在笑的'+link("dog")+'爱去找'+link("poo")+'。</li></ul>')+
  textbookNotes(window.textbook.overview,4)+
  section("members","成员名录",memberList())+
  section("illustrations","图像选读",'<p>同一类黄色形象可以通过姿势、配饰和取景变化呈现不同情境。以下三张分别以站姿、服饰和手势为重点。</p><div class="plates selected">'+[plates[1],plates[7],plates[2]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">浏览完整图像档案</a>')+
  sources([posterSource,gallerySource,'<a href="https://milkyfrog.com/">Milky Frog 奶氏家族图鉴</a>，成员名称与肖像对照。',bookSource]);
}
function renderMember(m) {
  const info = window.articles[m.id];
  const related = relationships[m.id];
  const hero = m.id === "founder" ? "assets/plates/05.jpg" : m.portrait;
  const figure = infobox(m.name,hero,m.name+'的形象图',[
    ["族谱身份",m.kind],["族谱分类",escapeText(m.familyType)],["所属家族",'<a href="wiki.html#members">奶家族</a>'],
    ...(related ? [["关联成员",link(related[0])]] : []),
    ...(m.id === "sigma" ? [["别名","奶格玛"]] : []),
    ["关系导图",'<a href="'+familyMapLink(m)+'">在图中定位</a>']
  ]);
  const provided = m.id==="founder";
  const laterEntry = ["bottle","sigma"].includes(m.id);
  const notesReferences = laterEntry ? cite(2) : cite(1) + (["little","bean","cat","rabbit","fish"].includes(m.id) ? cite(2) : "");
  const references = [posterSource,'<a href="'+m.source+'">角色图像与资料对照</a>'];
  if (provided) references.push(gallerySource);
  const note = window.textbook.members[m.id];
  if (note) references.push(bookSource);
  return figure+'<div class="lead"><p><b>'+m.name+'</b>是<a href="wiki.html#members">奶家族</a>的'+m.kind+'。'+m.description+'</p></div>'+
    section("features","形象特征",'<p>'+info.appearance+cite(provided?3:2)+'</p>')+
    section("record","族谱记载",'<p>'+info.notes+notesReferences+'</p>'+(related?'<p>另见'+link(related[0])+'条目。</p>':''))+
    textbookNotes(note ? [note] : [],references.length)+
    (provided ? poseSection() : "")+
    (provided?section("illustrations","动作图版",'<div class="plates selected">'+[plates[0],plates[2],plates[3]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">更多角色图像</a>'):'')+
    section("related","参见",'<div class="see"><a href="wiki.html#members">奶家族成员名录</a><a href="'+familyMapLink(m)+'">家族关系导图</a><a href="?view=gallery">图像档案</a></div>')+sources(references);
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
  const details = entry.details.map(line => '<p>'+escapeText(line)+'</p>').join("");
  return figure+'<div class="lead"><p>'+escapeText(entry.description)+cite(1)+'</p></div>'+
    section("features","图像解读", details)+naming+
    section("related","参见",'<div class="see">'+otherEntries.map(worldLink).join("")+branchLink+'</div>')+
    sources([source+' · <a href="?view=gallery#plate-'+escapeText(entry.id)+'">在图像档案中查看</a>']);
}
function renderTopic() {
  return infobox("奶娃专题","assets/plates/01.jpg","奶蛙 · 侧身扶肚",[
    ["族谱",'<a href="wiki.html#members">家族名录</a>'],
    ["图像",'<a href="?view=gallery">图像档案</a>'],
    ["阅读",'<a href="wiki.html#textbook">《奶蛙学》笔记</a>']
  ])+'<div class="lead"><p>奶娃是本站围绕的主题。从《奶家族谱》里'+link("founder")+'扶着肚子的侧身像，到生活场景、物件和表情，爱好者可以在这里对照图像与名字，查看各自的记载。</p></div>'+
    section("family","从族谱认角色",'<p>原图称'+link("founder")+'为开创者。其他成员也可以从轮廓辨认。'+link("mouse")+'有圆耳和尾巴，'+link("hen")+'有鸡冠和尾羽，'+link("bean")+'像一颗长着两只小脚的黄豆。'+cite(1)+'</p><a href="wiki.html#members">浏览家族名录（'+window.familyEntries.length+' 项）</a>')+
    poseSection()+
    section("illustrations","从图版看变化",'<div class="plates selected">'+[plates[0],plates[7],plates[9]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">浏览图像档案</a>')+
    section("branches","按主题继续阅读",'<div class="branch-catalog">'+branchCatalog()+'</div>')+
    sources([posterSource,gallerySource]);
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
