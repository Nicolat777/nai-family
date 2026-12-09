"use strict";

(() => {
  const viewport = document.getElementById("viewport");
  const founder = "founder";
  const couples = [
    { from: "hen", to: "egg", label: "生出", color: "#8a571b", fill: "#f9e8bf", directed: true },
    { from: "mouse", to: "pink", label: "欢喜冤家", color: "#914f40", fill: "#fae7d8", directed: false },
    { from: "dog", to: "poo", label: "爱找", color: "#6e642e", fill: "#f2efce", directed: true }
  ];
  const wide = {
    founder: [500, 306],
    hen: [313, 50], egg: [72, 50], little: [190, 178], sigma: [126, 306],
    bean: [190, 434], mouse: [313, 562], pink: [72, 562],
    dog: [687, 50], poo: [928, 50], cat: [804, 152], soy: [850, 254],
    rabbit: [850, 358], fish: [804, 460], bottle: [700, 562]
  };
  const narrow = { founder: [196, 66] };
  const mobileRows = [["hen","egg"],["dog","poo"],["mouse","pink"],["little","bean"],["cat","soy"],["rabbit","fish"],["sigma","bottle"]];
  mobileRows.forEach(([left, right], row) => {
    const y = 178 + row * 85;
    narrow[left] = [left === "sigma" ? 92 : 68, y];
    narrow[right] = [324, y];
  });

  const style = document.createElement("style");
  style.textContent = `
    #viewport{overflow:clip;background-color:#fffbef;background-image:radial-gradient(#e4d7b3 .92px,transparent .96px);background-size:19px 19px;cursor:grab;user-select:none;-webkit-user-select:none}
    #viewport.map-dragging,#viewport.map-dragging .map-chip{cursor:grabbing}
    .map-world{position:absolute;top:0;left:0;transform-origin:0 0;width:0;height:0}
    .map-lines{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
    .map-chip{position:absolute;display:flex;align-items:center;justify-content:flex-start;gap:8px;width:116px;height:58px;padding:5px 9px 5px 6px;transform:translate(-50%,-50%);white-space:nowrap;isolation:isolate;border:1.6px solid var(--chip-line,#d4be8d);border-radius:17px;background:#fffdf6;color:#40321e;box-shadow:0 3px 0 #6944120d;font:650 19px/1.1 system-ui,-apple-system,"PingFang SC",sans-serif;letter-spacing:.01em;transition:box-shadow .15s,border-color .15s;touch-action:none}
    .map-chip[data-member="little"]{width:132px}
    .map-chip[data-member="sigma"]{width:180px}
    .map-chip:hover{border-color:#a87524;color:#654010;box-shadow:0 3px 9px #6e4c1921}
    .map-chip[aria-pressed="true"]{border-color:#945a0a;box-shadow:0 0 0 3px #e6b75f85,0 3px 8px #70501d17}
    .map-chip:focus-visible{outline:3px solid #81500c;outline-offset:4px}
    .map-face{width:42px;height:44px;border-radius:11px;background:var(--chip-fill,#faf0d3);display:grid;place-items:center;flex:none;overflow:hidden}
    .map-face img{width:92%;height:92%;object-fit:contain;mix-blend-mode:multiply;pointer-events:none}
    .map-chief{flex-direction:column;justify-content:center;gap:4px;width:114px;height:142px;padding:8px;border-radius:24px;background:#f8cc64;color:#433016;border-color:#ad7825}
    .map-chief:hover{color:#432e12;background:#f3c353}.map-chief[aria-pressed="true"]{border-color:#a66c18;box-shadow:0 0 0 5px #e6b95c58,0 5px 12px #60401a26}
    .map-chief .map-face{width:80px;height:78px;border-radius:18px;background:#fff7df}
    .map-chief strong{font-size:23px}.map-chief small{font-size:13px;font-weight:500;color:#533c1a;letter-spacing:.08em}
    .map-chip strong{font-weight:inherit}
    #viewport.map-narrow .map-chip:not(.map-chief){width:109px;height:48px;border-radius:14px;font-size:18px}
    #viewport.map-narrow .map-chip[data-member="little"]{width:120px}
    #viewport.map-narrow .map-chip[data-member="sigma"]{width:164px}
    #viewport.map-narrow .map-chip:not(.map-chief) .map-face{width:36px;height:36px}
    #viewport.map-narrow .map-chief{width:109px;height:108px;gap:2px;border-radius:18px}
    #viewport.map-narrow .map-chief .map-face{width:65px;height:53px;border-radius:12px}
    #viewport.map-narrow .map-chief strong{font-size:21px}
    .map-link-label{font:600 14px/1 system-ui,-apple-system,"PingFang SC",sans-serif}
    @media(prefers-reduced-motion:reduce){.map-chip{transition:none}}
  `;
  document.head.append(style);
  const world = document.createElement("div");
  world.className = "map-world";
  const ns = "http://www.w3.org/2000/svg";
  function svgElement(name, attributes, parent) {
    const node = document.createElementNS(ns, name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    parent.append(node);
    return node;
  }
  const lines = svgElement("svg", {class:"map-lines",width:1,height:1,"aria-hidden":"true"}, world);
  viewport.append(world);
  const chips = new Map();
  let selected = founder;
  let compact = false, aligned = true;
  let scale = 1, x = 0, y = 0;

  for (const member of window.members) {
    const button = document.createElement("button");
    const chief = member.id === founder;
    button.className = chief ? "map-chip map-chief" : "map-chip";
    button.type = "button";
    button.dataset.member = member.id;
    button.setAttribute("aria-label", member.name + "，查看档案");
    button.setAttribute("aria-pressed", String(chief));
    const pair = couples.find(link => link.from === member.id || link.to === member.id);
    if (pair) {
      button.style.setProperty("--chip-line", pair.color + "94");
      button.style.setProperty("--chip-fill", pair.fill);
    }
    const face = document.createElement("span"), img = document.createElement("img");
    face.className = "map-face";
    img.src = member.portrait;
    img.alt = "";
    img.draggable = false;
    face.append(img);
    const name = document.createElement("strong");
    name.textContent = member.name;
    button.append(face, name);
    if (chief) {
      const role = document.createElement("small");
      role.textContent = "开创者";
      button.append(role);
    }
    button.addEventListener("click", e => {
      if (e.detail && performance.now() < dismissClicksUntil) return;
      window.selectMember(member.id);
    });
    button.addEventListener("focus", () => {
      if (button.matches(":focus-visible")) focusMember(member.id);
    });
    chips.set(member.id, button);
    world.append(button);
  }

  function path(d, color, width=2.5) {
    return svgElement("path", {d,fill:"none",stroke:color,"stroke-width":width,"stroke-linecap":"round"}, lines);
  }

  function drawRelationship(link, coordinates, i) {
    const [ax, ay] = coordinates[link.from], [bx] = coordinates[link.to];
    const sign = Math.sign(bx-ax);
    const a = ax + sign * (compact ? 54 : 58), b = bx - sign * (compact ? 55 : 59);
    const mid = (a + b)/2;
    const d = path(`M ${a} ${ay} H ${b}`, link.color, 2.4);
    if (link.directed) d.setAttribute("marker-end", `url(#map-arrow-${i})`);
    const width = link.label.length * 14 + 13;
    // Lay the label above the link to preserve the direction marker and the line itself.
    svgElement("rect",{x:mid-width/2,y:ay-27,width,height:22,rx:10,fill:link.fill},lines);
    svgElement("text",{x:mid,y:ay-11,"text-anchor":"middle",class:"map-link-label",fill:link.color},lines).textContent = link.label;
  }

  function layout() {
    const coordinates = compact ? narrow : wide;
    viewport.classList.toggle("map-narrow",compact);
    lines.replaceChildren();
    const defs = svgElement("defs",{},lines);
    couples.forEach((link,i) => {
      const marker = svgElement("marker",{id:"map-arrow-"+i,viewBox:"0 0 8 8",refX:7,refY:4,markerWidth:5,markerHeight:5,orient:"auto"},defs);
      svgElement("path",{d:"M 0 0 L 8 4 L 0 8 Z",fill:link.color},marker);
    });
    for (const [id,button] of chips) {
      const [cx,cy] = coordinates[id];
      button.style.left = cx+"px";
      button.style.top = cy+"px";
    }
    const branchColor = "#cdb581";
    if (compact) {
      const [trunk, top] = narrow.founder;
      const lastRowY = narrow[mobileRows[mobileRows.length-1][0]][1];
      path(`M ${trunk} ${top} V ${lastRowY-40}`,branchColor);
      mobileRows.forEach(([left,right]) => {
        const rowY = coordinates[left][1];
        for (const id of [left,right]) {
          const dx = coordinates[id][0];
          const direction = Math.sign(dx - trunk);
          const end = dx - direction * (chips.get(id).offsetWidth / 2 - 2);
          path(`M ${trunk} ${rowY-40} C ${trunk} ${rowY-15}, ${end-direction*26} ${rowY}, ${end} ${rowY}`,branchColor);
        }
      });
    } else {
      const [rootX,rootY] = coordinates.founder;
      const ends = new Set(couples.map(link=>link.to));
      for (const [id,[cx,cy]] of Object.entries(coordinates)) {
        if (id === founder || ends.has(id)) continue;
        const sign = Math.sign(cx-rootX);
        const start = rootX + sign * 51;
        const end = cx - sign * (chips.get(id).offsetWidth / 2 - 2);
        // Distribute the roots along the founder card so adjacent branches fan apart.
        const startY = rootY + (cy - rootY) * 0.19;
        const bend = Math.abs(end - start) * 0.48;
        path(`M ${start} ${startY} C ${start+sign*bend} ${startY}, ${end-sign*bend} ${cy}, ${end} ${cy}`,branchColor);
      }
    }
    couples.forEach((link,i) => drawRelationship(link,coordinates,i));
  }

  const readout = document.getElementById("zoom-readout");
  function render() {
    world.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
    readout.textContent = Math.round(scale*100)+"%";
  }
  function fit() {
    const w = compact ? 392 : 1000, h = compact ? 728 : 612;
    const pad = compact ? 6 : 18;
    const bottom = compact ? 48 : 44;
    scale = Math.max(.25, Math.min((viewport.clientWidth-2*pad)/w,(viewport.clientHeight-bottom-pad)/h,1.45));
    x = (viewport.clientWidth-w*scale)/2;
    y = (viewport.clientHeight-bottom+pad-h*scale)/2;
    aligned = true;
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
    const [cx,cy] = (compact ? narrow : wide)[id];
    const marginX = Math.min(viewport.clientWidth/2, chips.get(id).offsetWidth*scale/2+10);
    const marginY = Math.min((viewport.clientHeight-44)/2, (id===founder ? 72 : 32)*scale+12);
    const px = cx*scale+x, py = cy*scale+y;
    const dx = Math.max(marginX,Math.min(px,viewport.clientWidth-marginX))-px;
    const dy = Math.max(marginY,Math.min(py,viewport.clientHeight-44-marginY))-py;
    if (dx || dy) { x += dx; y += dy; aligned = false; render(); }
  }
  function setSelected(id) {
    if (!chips.has(id)) return;
    chips.get(selected).setAttribute("aria-pressed","false");
    selected = id;
    chips.get(selected).setAttribute("aria-pressed","true");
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
    // Capture on the pressed element so a stationary tap still activates its native button.
    e.target.setPointerCapture(e.pointerId);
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
    const nextCompact = w < 610 && h > .88*w;
    if (nextCompact!==compact || !prevWidth || aligned) {
      if (nextCompact !== compact || !prevWidth) { compact=nextCompact; layout(); }
      fit();
    } else {
      x += (w-prevWidth)/2; y += (h-prevHeight)/2; render();
    }
    prevWidth=w; prevHeight=h;
  }
  window.NaiMap = {focus:focusMember,setSelected,fit};
  resize();
  new ResizeObserver(resize).observe(viewport);
  const requested = new URLSearchParams(location.search).get("member");
  if (chips.has(requested)) { window.selectMember(requested); focusMember(requested); }
})();
