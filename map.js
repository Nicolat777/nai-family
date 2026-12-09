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
  const rows = [
    ["hen","egg"], ["mouse","pink"], ["dog","poo"], ["little","bean"],
    ["cat","soy"], ["rabbit","fish"], ["sigma","bottle"]
  ];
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
  for (const member of window.members) {
    const link = document.createElement("a");
    link.className = "map-chip" + (member.id === founder ? " map-chief" : "");
    link.href = "wiki.html?entry=" + encodeURIComponent(member.id);
    link.dataset.member = member.id;
    link.setAttribute("aria-label",member.name + "，阅读百科条目");
    link.draggable = false;
    const face = document.createElement("span"), img = document.createElement("img");
    face.className = "map-face";
    img.src = member.portrait;
    img.alt = "";
    img.draggable = false;
    face.append(img);
    const name = document.createElement("strong");
    name.textContent = member.name;
    link.append(face,name);
    if (member.id === founder) {
      const role = document.createElement("small");
      role.textContent = "开创者";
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
    if (compact) {
      positions = {founder:[181,38]};
      rows.forEach(([left,right],i)=>{
        const rowY = 156 + 60*i;
        positions[left] = [left === "sigma" ? 77 : 62,rowY];
        positions[right] = [300,rowY];
      });
    } else {
      positions = Object.fromEntries(Object.entries(orbit).map(([id,[u,v]])=>[id,[u*boardWidth,v*boardHeight]]));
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
    if (compact) {
      const finalY=positions[rows[rows.length-1][0]][1];
      path(`M ${cx} ${cy+82} V ${finalY-28}`,branchColor,1.3);
      for (const row of rows) {
        for (const id of row) {
          const [ax,ay]=positions[id];
          const sign=Math.sign(ax-cx);
          const end=ax-sign*(chips.get(id).offsetWidth/2+1);
          path(`M ${cx} ${ay-28} C ${cx} ${ay-10}, ${end-sign*18} ${ay}, ${end} ${ay}`,branchColor,1.35);
        }
      }
    } else {
      const ends = new Set(ties.map(t=>t.to));
      for (const [id,[ax,ay]] of Object.entries(positions)) {
        if (id===founder || ends.has(id)) continue;
        const vx=ax-cx, vy=ay-cy, distance=Math.hypot(vx,vy);
        const dx=vx/distance, dy=vy/distance;
        const sx=cx+dx*62, sy=cy+dy*62, ex=ax-dx*28, ey=ay-dy*28;
        const bend=Math.min(50,distance*.12)*(dx>0?1:-1);
        const c1x=sx+(ex-sx)*.34-dy*bend, c1y=sy+(ey-sy)*.34+dx*bend;
        const c2x=ex-(ex-sx)*.26+dy*bend*.24, c2y=ey-(ey-sy)*.26-dx*bend*.24;
        path(`M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`,branchColor,1.5);
      }
    }
    ties.forEach(drawTie);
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
    const nextHeight = nextCompact ? 545 : Math.max(460, Math.min(820, h-52));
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
  window.NaiMap = { focus(id) {setSelected(id); focusMember(id);}, setSelected, fit };
  resize();
  new ResizeObserver(resize).observe(viewport);
  const requested = new URLSearchParams(location.search).get("member");
  if (chips.has(requested)) window.NaiMap.focus(requested);
})();
