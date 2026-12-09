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
const params = new URLSearchParams(location.search);
const current = byId.get(params.get("entry"));
const gallery = params.get("view") === "gallery";
const home = !current && !gallery;
const article = document.getElementById("article");
const title = gallery ? "图像档案" : current?.name || "奶家族";
document.title = title + " · 奶家族百科";
document.getElementById(gallery ? "tab-gallery" : "tab-entry").setAttribute("aria-current","page");
const link = id => '<a href="?entry='+id+'">'+byId.get(id).name+'</a>';
const cite = n => '<sup><a href="#src-'+n+'" aria-label="来源 '+n+'">['+n+']</a></sup>';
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
  return '<div class="member-list">'+members.map(m=>'<a href="?entry='+m.id+'"><img loading="lazy" src="'+m.portrait+'" alt=""><span>'+m.name+'</span></a>').join("")+'</div>';
}
function sources(items) {
  return section("sources","资料来源",'<ol class="sources">'+items.map((item,index)=>'<li id="src-'+(index+1)+'">'+item+'</li>').join("")+'</ol>');
}
const posterSource = '<a href="assets/family-reference.jpg">《奶家族谱》参考图</a>，本族谱收录的成员名册及关系说明。';
const gallerySource = '<a href="?view=gallery">本次提供的角色图片</a>，动作、服饰和场景说明依据画面整理。';
function renderHome() {
  return infobox("奶家族","assets/plates/05.jpg","奶蛙 · 扶肚全身像",[
    ["开创者",link("founder")],["收录成员",'<a href="#members">15 位</a>'],["图像资料",'<a href="?view=gallery">角色图版</a>'],["关系索引",'<a href="map.html">互动族谱</a>']
  ])+'<div class="lead"><p><b>奶家族</b>是以'+link("founder")+'为开创者的一组角色的合称。《奶家族谱》将奶蛙列在最上方，随后并列介绍奶蛋、小奶蛙、奶鼠等成员，留下了它们的外形、性格和相互往来。'+cite(1)+'</p><p>这部百科收录十五位成员。除了圆身、短脚的黄色形象，家族里还有粉色的'+link("pink")+'、垂耳的'+link("dog")+'，以及黑色短发的人形角色'+link("soy")+'。</p></div>'+
  section("features","形象特征",'<p>在奶蛙的侧身像里，头部和躯干连成一条弧线，腹部颜色较浅，手指和脚趾的末端较深。扶肚近景突出眼睛与双手，全身像则保留了两脚分开的站姿。'+cite(2)+'</p><p>其他成员有各自的辨认线索。'+link("mouse")+'有圆耳和细尾，'+link("rabbit")+'的双耳细长而直立，'+link("hen")+'则有红色鸡冠和扇形尾羽。名称相近的'+link("bean")+'和'+link("soy")+'，在体态上也很容易区分。</p>')+
  section("relations","家族关系",'<p>族谱中明确写出的关系有三组。浏览关系导图时，可以沿带文字的连线查看它们。'+cite(1)+'</p><ul class="relations"><li>'+link("hen")+'可以生出'+link("egg")+'。</li><li>'+link("mouse")+'与'+link("pink")+'是一对欢喜冤家。</li><li>总在笑的'+link("dog")+'爱去找'+link("poo")+'。</li></ul>')+
  section("members","成员名录",memberList())+
  section("illustrations","图像选读",'<p>同一类黄色形象可以通过姿势、配饰和取景变化呈现不同情境。以下三张分别以站姿、服饰和手势为重点。</p><div class="plates selected">'+[plates[1],plates[7],plates[2]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">浏览完整图像档案</a>')+
  sources([posterSource,gallerySource,'<a href="https://milkyfrog.com/">Milky Frog 奶氏家族图鉴</a>，成员名称与肖像对照。']);
}
function renderMember(m) {
  const info = window.articles[m.id];
  const related = relationships[m.id];
  const hero = m.id === "founder" ? "assets/plates/05.jpg" : m.portrait;
  const figure = infobox(m.name,hero,m.name+'的形象图',[
    ["族谱身份",m.kind],["所属家族",'<a href="index.html">奶家族</a>'],
    ...(related ? [["关联成员",link(related[0])]] : []),
    ...(m.id === "sigma" ? [["别名","奶格玛"]] : []),
    ["关系导图",'<a href="map.html?member='+m.id+'">在图中定位</a>']
  ]);
  const provided = m.id==="founder";
  const laterEntry = ["bottle","sigma"].includes(m.id);
  const notesReferences = laterEntry ? cite(2) : cite(1) + (["little","bean","cat","rabbit","fish"].includes(m.id) ? cite(2) : "");
  const references = [posterSource,'<a href="'+m.source+'">角色图像与资料对照</a>'];
  if (provided) references.push(gallerySource);
  return figure+'<div class="lead"><p><b>'+m.name+'</b>是<a href="index.html">奶家族</a>的'+m.kind+'。'+m.description+'</p></div>'+
    section("features","形象特征",'<p>'+info.appearance+cite(provided?3:2)+'</p>')+
    section("record","族谱记载",'<p>'+info.notes+notesReferences+'</p>'+(related?'<p>另见'+link(related[0])+'条目。</p>':''))+
    (provided?section("illustrations","动作图版",'<div class="plates selected">'+[plates[0],plates[2],plates[3]].map(plateFigure).join("")+'</div><a class="more" href="?view=gallery">更多角色图像</a>'):'')+
    section("related","参见",'<div class="see"><a href="index.html#members">奶家族成员名录</a><a href="map.html?member='+m.id+'">家族关系导图</a><a href="?view=gallery">图像档案</a></div>')+sources(references);
}
function renderGallery() {
  const groups = [["poses","姿态","动作与站姿"],["scenes","场景","生活场景"],["costume","装扮","服饰与配件"]];
  return '<div class="lead"><p>本档案按动作、场景和装扮收录随族谱提供的图片。点选图版可查看大图，比较眼神、手势和身体轮廓。</p></div>'+
    groups.map(([id,group,name])=>section(id,name,'<div class="plates">'+plates.filter(p=>p.group===group).map(plateFigure).join("")+'</div>')).join("")+
    section("notes","图版说明",'<p>来图中两张“栏杆旁的身影”画面相同，在此合并展出。图题描述画面中可见的特征；没有标明名字的造型，按姿态或装扮收录。</p><p>向右伸掌与扶肚全身像采用相同姿势的较大图源，按来图构图裁切。两图分别见 <a href="https://naiwahub.com/zh/memes/dot-naiwa-0204">《奶问》</a>和<a href="https://naiwahub.com/zh/memes/ghn-nailongnaiwa-40dd4acd59d0">《奶蛙侧身双手扶肚站立》</a>。其余十一幅使用 AI 辅助修复。蓝色蝴蝶结书包、眨眼举拳两幅已清理右下角水印。放大时看到的细小纹理可能包含重建细节。</p>');
}
article.innerHTML = '<div class="crumb"><a href="index.html">百科首页</a><span>／</span>'+ (gallery?'图像资料':home?'家族总览':'角色条目')+'</div><h1 id="top">'+title+'</h1>'+
  (gallery?renderGallery():current?renderMember(current):renderHome());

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
  } else if (button.id==="hero-image") {
    const img=button.querySelector("img");
    openView(img.alt,img.src,button.nextElementSibling.textContent);
  }
});
document.getElementById("close-view").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog) dialog.close();};

const finder=document.querySelector(".finder"), input=document.getElementById("find"), matches=document.getElementById("matches");
function searchEntries() {
  const query=input.value.trim();
  const items=members.filter(m=>(m.name+(m.id==="sigma"?" 奶格玛 西格玛奶蛙":"")).includes(query));
  matches.innerHTML=items.map(m=>'<a href="?entry='+m.id+'"><img alt="" src="'+m.portrait+'">'+m.name+'</a>').join("") || '<p>没有找到这个条目</p>';
  matches.hidden=false;
}
input.addEventListener("focus",searchEntries);
input.addEventListener("input",searchEntries);
input.addEventListener("click",searchEntries);
finder.addEventListener("focusout",e=>{if (!finder.contains(e.relatedTarget)) matches.hidden=true;});
document.addEventListener("pointerdown",e=>{if(!finder.contains(e.target)) matches.hidden=true;});
document.addEventListener("keydown",e=>{
  if(e.isComposing||dialog.open) return;
  if(e.key==="/" && e.target!==input && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();input.focus();input.select();return;
  }
  if(matches.hidden || !finder.contains(e.target)) return;
  const items=[...matches.querySelectorAll("a")];
  if(e.key==="Escape") {e.preventDefault();input.focus();matches.hidden=true;}
  if(e.key==="Enter" && e.target===input && items.length) {e.preventDefault();items[0].click();}
  if(["ArrowDown","ArrowUp"].includes(e.key) && items.length) {
    e.preventDefault();
    const index=items.indexOf(document.activeElement);
    const next=e.key==="ArrowDown"?index+1:index<0?items.length-1:index-1;
    items[(next+items.length)%items.length].focus();
  }
});
