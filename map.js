"use strict";

(() => {
  const viewport = document.getElementById("viewport");
  if (!viewport) return;
  const founder = "founder";
  const ties = [
    { from: "hen", to: "egg", label: "生出", directed: true },
    { from: "mouse", to: "pink", label: "欢喜冤家", directed: false },
    { from: "dog", to: "poo", label: "爱找", directed: true }
  ];
  const orbit = {
    founder: [.50, .47], little: [.49, .08], cat: [.68, .12],
    dog: [.76, .30], poo: [.94, .20], soy: [.90, .50], rabbit: [.795, .72],
    fish: [.665, .865], bottle: [.50, .895], bean: [.322, .845],
    mouse: [.25, .64], pink: [.068, .77], sigma: [.11, .42],
    hen: [.32, .20], egg: [.083, .12]
  };
  const familyRows = [
    ["hen","egg"], ["mouse","pink"], ["dog","poo"], ["little","bean"],
    ["cat","soy"], ["rabbit","fish"], ["sigma","bottle"]
  ];
  const branches = new Map([["family", {
    id:"family", name:"家族成员", description:"从奶蛙出发，查看家族成员和族谱里记载的三组关系。"
  }]]);
  for (const item of window.worldBranches || []) branches.set(item.id,item);
  const family = window.members.filter(member=>Object.hasOwn(orbit,member.id));
  const guide = window.worldEntries || [];
  const branchForEntry = new Map([
    ...family.map(m=>[m.id,"family"]),
    ...guide.map(m=>[m.id,m.branch])
  ]);
  const branchNav = document.getElementById("branch-nav");
  const branchDescription = document.getElementById("branch-description");
  const legend = document.getElementById("map-legend");
  let currentBranch = "", branchEntries = [];
  const style = document.createElement("style");
  style.textContent = `
    #viewport{overflow:clip;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;background-color:#fffcf4;background-image:radial-gradient(rgba(169,144,83,.21) .75px,transparent .85px),radial-gradient(ellipse at 50% 47%,#fff4d6 0%,#fff9e9 37%,#fffdf7 85%);background-size:24px 24px,100% 100%}
    #viewport.map-dragging,#viewport.map-dragging .map-chip{cursor:grabbing}
    .map-world{position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0}
    .map-lines{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
    .map-chip{--face:54px;position:absolute;display:flex;flex-direction:column;align-items:center;gap:5px;transform:translate(-50%,calc(var(--face) / -2));color:#493921;text-decoration:none;white-space:nowrap;line-height:1.2;touch-action:none;-webkit-tap-highlight-color:transparent;isolation:isolate}
    .map-face{display:grid;place-items:center;width:var(--face);height:var(--face);flex:none;position:relative;border-radius:50%;background:#fff9e9;border:1px solid #ddc994;box-shadow:0 2px 5px #8b69210b;transition:border-color .15s,box-shadow .15s,transform .15s}
    .map-face img{display:block;width:84%;height:84%;object-fit:contain;border-radius:30%;mix-blend-mode:multiply;pointer-events:none}
    .map-chip strong{padding:1px 5px 2px;border-radius:6px;font:580 16px/1.22 system-ui,-apple-system,"PingFang SC","Microsoft Yahei",sans-serif;letter-spacing:.035em;background:#fffaed}
    .map-chip:hover,.map-chip:focus-visible,.map-chip[aria-current]{color:#794a0c}
    .map-chip:hover .map-face,.map-chip:focus-visible .map-face,.map-chip[aria-current] .map-face{border-color:#ae7b24;box-shadow:0 0 0 4px #eed18e70;transform:translateY(-1px)}
    .map-chip:focus-visible{outline:2px solid #a87822;outline-offset:5px;border-radius:8px}
    .map-chief{--face:105px;gap:6px}
    .map-chief .map-face{background:radial-gradient(circle at 40% 35%,#fffbe9,#ffe3a1);border:1.3px solid #d7ad5c;box-shadow:0 6px 28px #cb9c3e16}
    .map-chief .map-face:after{content:"";position:absolute;pointer-events:none;inset:-8px;border:1px solid #e9d29f;border-radius:50%}
    .map-chief .map-face img{width:82%;height:85%;border-radius:29%}
    .map-chief strong{font-size:23px;letter-spacing:.08em;background:#fff5d9}
    .map-chief small{margin-top:-4px;padding:0 5px;color:#76592f;background:#fff5d9;font:500 12px/1.3 system-ui,sans-serif;letter-spacing:.09em}
    .map-link-label{fill:#825722;stroke:#fff9e9;stroke-width:6;stroke-linejoin:round;paint-order:stroke fill;font:550 14px/1 system-ui,-apple-system,"PingFang SC",sans-serif;letter-spacing:.04em}
    #viewport.map-narrow .map-chip:not(.map-chief){--face:37px;min-height:44px;flex-direction:row;gap:5px;transform:translate(-50%,-50%)}
    #viewport.map-narrow .map-chip:not(.map-chief) strong{font-size:15px;padding:2px 0;letter-spacing:0}
    #viewport.map-narrow .map-chief{--face:65px;gap:3px}
    #viewport.map-narrow .map-chief .map-face:after{inset:-5px}
    #viewport.map-narrow .map-chief strong{font-size:19px}
    #viewport.map-narrow .map-chief small{font-size:12px;margin-top:0}
    .map-topic .map-chip:not(.map-chief){--face:66px;width:max-content}
    .map-topic .map-chip:not(.map-chief) strong{max-width:9em;text-align:center;white-space:normal;overflow-wrap:anywhere;line-height:1.35}
    .map-topic .map-chip:not(.map-chief) img{border-radius:19%;mix-blend-mode:normal}
    #viewport.map-narrow.map-topic .map-chip:not(.map-chief){--face:50px;min-height:0;flex-direction:column;gap:4px;transform:translate(-50%,calc(var(--face) / -2))}
    #viewport.map-narrow.map-topic .map-chip:not(.map-chief) strong{max-width:6em;text-align:center;line-height:1.28}
    .map-face .map-initial{font:600 20px/1 serif;color:#89653a}
    #branch-nav{display:flex;align-items:center;gap:4px;max-width:100%;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#dfd2b5 transparent;padding:5px 2px 7px}
    #branch-nav button{flex:none;min-height:38px;padding:6px 14px;border:1px solid transparent;border-radius:22px;background:transparent;color:#736344;cursor:pointer;font:550 14px/1.2 system-ui,-apple-system,"PingFang SC",sans-serif;white-space:nowrap}
    #branch-nav button:hover{background:#f7efda;color:#5f4316}
    #branch-nav button[aria-pressed=true]{background:#f8e8bd;border-color:#e3cc94;color:#594018}
    #branch-nav button:focus-visible{outline-offset:-2px}
    #map-legend[data-kind=topic] span::before{height:0;background:transparent;border-top:1.5px solid #c8a968}
    @media(max-width:650px){#branch-nav button{min-height:42px;padding-inline:12px}}
    @media(prefers-reduced-motion:reduce){.map-face{transition:none}}
  `;
  document.head.append(style);
  const world = document.createElement("div");
  world.className = "map-world";
  const ns = "http://www.w3.org/2000/svg";
  function svg(tag, attributes, parent) {
    const item = document.createElementNS(ns,tag);
    for (const [k,v] of Object.entries(attributes)) item.setAttribute(k,v);
    parent.append(item);
    return item;
  }
  const lines = svg("svg",{class:"map-lines",width:1,height:1,"aria-hidden":"true"},world);
  viewport.append(world);
  const chips = new Map();
  let selected = null, compact = false, aligned = true;
  let positions = {}, boardWidth = 1200, boardHeight = 580;
  let scale = 1, x = 0, y = 0;
  function addChip(member) {
    const link = document.createElement("a");
    link.className = "map-chip" + (member.id === founder ? " map-chief" : "");
    link.href = "wiki.html?entry=" + encodeURIComponent(member.id);
    link.dataset.member = member.id;
    link.setAttribute("aria-label",member.name + "，阅读百科条目");
    link.draggable = false;
    const face = document.createElement("span"), img = document.createElement("img");
    face.className = "map-face";
    if (member.portrait) {
      img.src = member.portrait;
      img.alt = "";
      img.draggable = false;
      face.append(img);
    } else {
      const initial = document.createElement("span");
      initial.className = "map-initial";
      initial.setAttribute("aria-hidden","true");
      initial.textContent = Array.from(member.name)[0];
      face.append(initial);
    }
    const name = document.createElement("strong");
    name.textContent = member.name;
    link.append(face,name);
    if (member.id === founder) {
      const role = document.createElement("small");
      role.textContent = currentBranch === "family" ? "开创者" : "主题索引";
      link.append(role);
    }
    link.addEventListener("click", event => {
      if (event.detail && performance.now() < dismissClicksUntil) event.preventDefault();
    });
    link.addEventListener("focus", () => {
      if (link.matches(":focus-visible")) focusMember(member.id);
    });
    chips.set(member.id,link);
    world.append(link);
  }

  function path(d, color, width) {
    return svg("path",{d, fill:"none",stroke:color,"stroke-width":width,"stroke-linecap":"round"},lines);
  }
  const branchColor = "#d5b978", tieColor = "#a37b3e";
  function drawTie(tie) {
    const [ax,ay] = positions[tie.from], [bx,by] = positions[tie.to];
    const length = Math.hypot(bx-ax,by-ay), dx = (bx-ax)/length, dy = (by-ay)/length;
    const trimA = compact ? chips.get(tie.from).offsetWidth/2+3 : 30;
    const trimB = compact ? chips.get(tie.to).offsetWidth/2+3 : 30;
    const sx = ax+dx*trimA, sy = ay+dy*trimA, ex = bx-dx*trimB, ey = by-dy*trimB;
    const midX = (sx+ex)/2, midY = (sy+ey)/2, lift = compact ? 0 : 16;
    const connection = path(`M ${sx} ${sy} Q ${midX} ${midY-lift} ${ex} ${ey}`,tieColor,1.7);
    connection.setAttribute("stroke-dasharray","4 4");
    if (tie.directed) connection.setAttribute("marker-end","url(#map-tip)");
    svg("text",{x:midX,y:midY-lift/2-8,class:"map-link-label","text-anchor":"middle"},lines).textContent=tie.label;
  }
  function layout() {
    viewport.classList.toggle("map-narrow",compact);
    const isFamily = currentBranch === "family";
    viewport.classList.toggle("map-topic",!isFamily);
    if (compact && isFamily) {
      positions = {founder:[181,38]};
      familyRows.forEach((row,i)=>{
        const rowY = 156 + 60*i;
        row.forEach((id,j)=>{
          const leftX = id === "sigma" ? 77 : 62;
          positions[id] = [j === 0 ? leftX : 300,rowY];
        });
      });
    } else if (isFamily) {
      positions = Object.fromEntries(Object.entries(orbit).map(([id,[u,v]])=>[id,[u*boardWidth,v*boardHeight]]));
    } else {
      const count = branchEntries.length;
      positions = {founder:[boardWidth*(count === 1 ? .32 : .5),boardHeight*.47]};
      branchEntries.forEach((entry,i)=>{
        // Place odd-sized collections with one item at the top, and pairs on opposite sides.
        const start = count === 2 ? -Math.PI/4 : -Math.PI/2 + (count%2===0 ? Math.PI/count : 0);
        const angle = Math.PI*2*i/count + start;
        const spread = compact ? .33 : .37;
        positions[entry.id] = count===1 ? [boardWidth*.72,boardHeight*.63] : [
          boardWidth*(.5+spread*Math.cos(angle)), boardHeight*(.47+.35*Math.sin(angle))
        ];
      });
    }
    for (const [id,link] of chips) {
      const [cx,cy] = positions[id];
      link.style.left = cx+"px"; link.style.top = cy+"px";
    }
    lines.replaceChildren();
    const defs=svg("defs",{},lines);
    const tip=svg("marker",{id:"map-tip",viewBox:"0 0 8 8",refX:7,refY:4,markerWidth:5,markerHeight:5,orient:"auto"},defs);
    svg("path",{d:"M 0 0 L 8 4 L 0 8 Z",fill:tieColor},tip);
    const [cx,cy] = positions.founder;
    if (compact && isFamily) {
      const finalY=positions[familyRows[familyRows.length-1][0]][1];
      path(`M ${cx} ${cy+82} V ${finalY-28}`,branchColor,1.3);
      for (const row of familyRows) {
        for (const id of row) {
          const [ax,ay]=positions[id];
          const sign=Math.sign(ax-cx);
          const end=ax-sign*(chips.get(id).offsetWidth/2+1);
          path(`M ${cx} ${ay-28} C ${cx} ${ay-10}, ${end-sign*18} ${ay}, ${end} ${ay}`,branchColor,1.35);
        }
      }
    } else {
      const ends = new Set(isFamily ? ties.map(t=>t.to) : []);
      for (const [id,[ax,ay]] of Object.entries(positions)) {
        if (id===founder || ends.has(id)) continue;
        const vx=ax-cx, vy=ay-cy, distance=Math.hypot(vx,vy);
        const dx=vx/distance, dy=vy/distance;
        const radius = compact ? 26 : isFamily ? 28 : 34;
        const hubRadius = compact ? 39 : 62;
        const sx=cx+dx*hubRadius, sy=cy+dy*hubRadius, ex=ax-dx*radius, ey=ay-dy*radius;
        const bend=Math.min(50,distance*.12)*(dx>0?1:-1);
        const c1x=sx+(ex-sx)*.34-dy*bend, c1y=sy+(ey-sy)*.34+dx*bend;
        const c2x=ex-(ex-sx)*.26+dy*bend*.24, c2y=ey-(ey-sy)*.26-dx*bend*.24;
        path(`M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`,branchColor,1.5);
      }
    }
    if (isFamily) ties.forEach(drawTie);
  }
  const readout=document.getElementById("zoom-readout");
  function render() {
    world.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
    readout.textContent=Math.round(scale*100)+"%";
  }
  function fit() {
    const pad=compact?7:12, bottom=compact?43:36;
    scale=Math.max(.25,Math.min((viewport.clientWidth-pad*2)/boardWidth,(viewport.clientHeight-bottom-pad)/boardHeight,1.6));
    x=(viewport.clientWidth-boardWidth*scale)/2;
    y=(viewport.clientHeight-bottom+pad-boardHeight*scale)/2;
    aligned=true;
    render();
  }
  function zoomTo(newScale, px, py) {
    newScale = Math.max(.25, Math.min(newScale,3));
    const ratio = newScale/scale;
    x = px-(px-x)*ratio;
    y = py-(py-y)*ratio;
    scale = newScale;
    aligned = false;
    render();
  }
  function focusMember(id) {
    if (!chips.has(id)) return;
    const [cx,cy] = positions[id];
    const marginX = Math.min(viewport.clientWidth/2, chips.get(id).offsetWidth*scale/2+10);
    const marginY = Math.min((viewport.clientHeight-44)/2, chips.get(id).offsetHeight*scale+4);
    const px = cx*scale+x, py = cy*scale+y;
    const dx = Math.max(marginX,Math.min(px,viewport.clientWidth-marginX))-px;
    const dy = Math.max(marginY,Math.min(py,viewport.clientHeight-44-marginY))-py;
    if (dx || dy) { x += dx; y += dy; aligned = false; render(); }
  }
  function setSelected(id) {
    if (!chips.has(id)) return;
    chips.get(selected)?.removeAttribute("aria-current");
    selected = id;
    chips.get(id).setAttribute("aria-current", "location");
  }
  function stepZoom(factor) { zoomTo(scale*factor, viewport.clientWidth/2,viewport.clientHeight/2); }
  document.getElementById("zoom-in").onclick = () => stepZoom(1.2);
  document.getElementById("zoom-out").onclick = () => stepZoom(1/1.2);
  document.getElementById("fit").onclick = fit;
  viewport.addEventListener("wheel",e=>{
    e.preventDefault();
    const bounds = viewport.getBoundingClientRect();
    const delta = e.deltaY*(e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? viewport.clientHeight : 1);
    zoomTo(scale*Math.exp(-Math.max(-160,Math.min(160,delta))*.002),e.clientX-bounds.left,e.clientY-bounds.top);
  },{passive:false});
  viewport.addEventListener("keydown", e=>{
    if (e.metaKey || e.altKey || e.ctrlKey) return;
    if (e.key === "+" || e.key === "=") stepZoom(1.2);
    else if (e.key === "-") stepZoom(1/1.2);
    else if (e.key === "0") fit();
    else {
      const delta = {ArrowLeft:[48,0],ArrowRight:[-48,0],ArrowUp:[0,48],ArrowDown:[0,-48]}[e.key];
      if (!delta) return;
      x += delta[0]; y += delta[1]; aligned=false; render();
    }
    e.preventDefault();
  });
  let contacts = new Map(), drag = false, dismissClicksUntil = 0;
  function gesture() {
    const [a,b] = contacts.values();
    if (!b) return {cx:a.x,cy:a.y,distance:0};
    return {cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,distance:Math.hypot(a.x-b.x,a.y-b.y)};
  }
  viewport.addEventListener("pointerdown",e=>{
    if (e.button !== 0) return;
    if (!contacts.size) dismissClicksUntil = 0;
    const pressed = e.target.closest("a") || viewport;
    pressed.setPointerCapture(e.pointerId);
    contacts.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY});
    if (contacts.size>1) drag=true;
  });
  viewport.addEventListener("pointermove",e=>{
    const point = contacts.get(e.pointerId);
    if (!point) return;
    const before = gesture();
    if (!drag && Math.hypot(e.clientX-point.startX,e.clientY-point.startY)<4) return;
    drag=true;
    viewport.classList.add("map-dragging");
    point.x=e.clientX; point.y=e.clientY;
    const after=gesture(), rect=viewport.getBoundingClientRect();
    if (before.distance>0 && after.distance>0) {
      zoomTo(scale*after.distance/before.distance,before.cx-rect.left,before.cy-rect.top);
    }
    x+=after.cx-before.cx; y+=after.cy-before.cy;
    aligned=false;
    render();
  });
  function endPointer(e) {
    if (!contacts.delete(e.pointerId)) return;
    if (drag) dismissClicksUntil = performance.now()+180;
    if (!contacts.size) { drag=false; viewport.classList.remove("map-dragging"); }
  }
  viewport.addEventListener("pointerup",endPointer);
  viewport.addEventListener("pointercancel",endPointer);
  viewport.addEventListener("lostpointercapture",endPointer);
  viewport.addEventListener("dragstart",e=>e.preventDefault());

  let prevWidth = 0, prevHeight = 0;
  function resize() {
    const w = viewport.clientWidth, h = viewport.clientHeight;
    if (!w || !h) return;
    const nextCompact = w < 650;
    const firstLayout = !prevWidth;
    const changeMode = nextCompact !== compact;
    const nextWidth = nextCompact ? 362 : Math.max(840, Math.min(1850, w-28));
    const narrowHeight = currentBranch === "family" ? 545 : Math.max(435, branchEntries.length*73);
    const nextHeight = nextCompact ? narrowHeight : Math.max(460, Math.min(820, h-52));
    const oldWidth = boardWidth, oldHeight = boardHeight;
    compact = nextCompact;
    boardWidth = nextWidth; boardHeight = nextHeight;
    if (firstLayout || changeMode || boardWidth !== oldWidth || boardHeight !== oldHeight) layout();
    if (firstLayout || changeMode || aligned) fit();
    else {
      x += (w-prevWidth - (boardWidth-oldWidth)*scale)/2;
      y += (h-prevHeight - (boardHeight-oldHeight)*scale)/2;
      render();
    }
    prevWidth = w; prevHeight = h;
  }
  const buttons = new Map();
  function bringTabIntoView(button) {
    if (!branchNav || !button) return;
    const item=button.getBoundingClientRect(), frame=branchNav.getBoundingClientRect();
    if (item.left<frame.left) branchNav.scrollLeft += item.left-frame.left-3;
    else if (item.right>frame.right) branchNav.scrollLeft += item.right-frame.right+3;
  }
  function displayBranch(id,memberId) {
    const branch = branches.get(id) || branches.get("family");
    currentBranch=branch.id;
    const isFamily = currentBranch === "family";
    branchEntries=guide.filter(item=>item.branch===currentBranch && item.id!==founder);
    world.replaceChildren(lines);
    chips.clear(); selected=null;
    const members = isFamily ? family : [family.find(item=>item.id===founder),...branchEntries];
    members.forEach(addChip);
    viewport.setAttribute("aria-label",branch.name + "导图，可移动画布或点选条目");
    for (const [key,button] of buttons) button.setAttribute("aria-pressed", String(key===currentBranch));
    bringTabIntoView(buttons.get(currentBranch));
    if (branchDescription) branchDescription.textContent=branch.description || "";
    if (legend) {
      legend.dataset.kind=isFamily?"family":"topic";
      legend.replaceChildren();
      for (const label of isFamily ? ["家族成员","已知关系"] : ["主题收录"]) {
        const span=document.createElement("span");
        span.textContent=label;
        legend.append(span);
      }
    }
    // The new collection can have different bounds even when the viewport did not resize.
    prevWidth=0; aligned=true;
    resize();
    if (memberId && chips.has(memberId)) { setSelected(memberId); focusMember(memberId); }
  }
  function navigateBranch(id) {
    if (!branches.has(id)) return;
    const url=new URL(location.href);
    if (id===currentBranch && !url.searchParams.has("member")) { fit(); return; }
    url.searchParams.delete("member");
    url.searchParams.set("branch",id);
    history.pushState(null,"",url);
    displayBranch(id);
  }
  function followLocation() {
    const query=new URLSearchParams(location.search), memberId=query.get("member");
    displayBranch(branchForEntry.get(memberId) || query.get("branch") || "family",memberId);
  }
  if (branchNav) {
    for (const branch of branches.values()) {
      const button=document.createElement("button");
      button.type="button"; button.dataset.branch=branch.id;
      button.textContent=branch.name;
      button.setAttribute("aria-controls","viewport");
      button.addEventListener("click",event=>{
        if (event.detail && performance.now()<ignoreTabClickUntil) return;
        navigateBranch(branch.id);
      });
      buttons.set(branch.id,button);
      branchNav.append(button);
    }
    branchNav.addEventListener("keydown",event=>{
      if (!buttons.has(event.target.dataset.branch)) return;
      const ids=[...buttons.keys()], i=ids.indexOf(event.target.dataset.branch);
      const indices={ArrowRight:(i+1)%ids.length,ArrowLeft:(i-1+ids.length)%ids.length,Home:0,End:ids.length-1};
      if (!(event.key in indices)) return;
      event.preventDefault();
      const next=ids[indices[event.key]];
      navigateBranch(next);
      buttons.get(next).focus({preventScroll:true});
    });
    let touch=null, ignoreTabClickUntil=0;
    branchNav.addEventListener("touchstart",event=>{
      touch=event.touches.length===1 ? event.touches[0] : null;
    },{passive:true});
    branchNav.addEventListener("touchcancel",()=>{touch=null;});
    branchNav.addEventListener("touchend",event=>{
      const end=event.changedTouches[0];
      if (!touch || !end) return;
      const deltaX=end.clientX-touch.clientX, deltaY=end.clientY-touch.clientY;
      touch=null;
      if (Math.abs(deltaX)<44 || Math.abs(deltaX)<1.6*Math.abs(deltaY)) return;
      ignoreTabClickUntil=performance.now()+350;
      const ids=[...buttons.keys()], next=ids.indexOf(currentBranch)+(deltaX<0?1:-1);
      if (ids[next]) navigateBranch(ids[next]);
    },{passive:true});
  }
  if (branchDescription) branchDescription.setAttribute("aria-live","polite");
  window.NaiMap = {
    focus(id) {
      if (!chips.has(id) && branchForEntry.has(id)) displayBranch(branchForEntry.get(id),id);
      else {setSelected(id); focusMember(id);}
    },
    setSelected,fit,selectBranch:navigateBranch
  };
  followLocation();
  const entryQuery = new URLSearchParams(location.search);
  if (!location.hash && (branches.has(entryQuery.get("branch")) || branchForEntry.has(entryQuery.get("member")))) {
    requestAnimationFrame(()=>document.getElementById("map-area")?.scrollIntoView({block:"start"}));
  }
  window.addEventListener("popstate",followLocation);
  new ResizeObserver(resize).observe(viewport);
})();
