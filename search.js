"use strict";

(() => {
  const finder = document.querySelector(".finder");
  const input = document.getElementById("find");
  const matches = document.getElementById("matches");
  const aliases = {sigma:["奶格玛"]};
  const branches = [{id:"family",name:"家族成员"}, ...window.worldBranches];
  const branchNames = new Map(branches.map(branch => [branch.id,branch.name]));
  const remix = (name,hash,aliases) => ({
    name,aliases,kind:"二创观察",href:"wiki.html?view=remix"+hash,portrait:"assets/plates/11.jpg"
  });
  const catalog = [
    {name:"奶蛙专题", aliases:["认识奶蛙","奶蛙是谁","奶蛙简介","奶蛙介绍","奶蛙是什么"], kind:"专题", href:"wiki.html?view=naiwa", portrait:"assets/portraits/founder.jpg"},
    {name:"奶蛙的历史", aliases:["奶蛙历史","奶蛙起源","星野","奶龙","奶蛙出处"], kind:"专题", href:"wiki.html?view=naiwa#history", portrait:"assets/portraits/founder.jpg"},
    remix("奶蛙的六张面孔","",["奶蛙二创","二创","B站二创观察","奶蛙文化","笑料","怪物","圣王","奶蛙学院","商品"]),
    remix("躲猫猫与等妈妈","#seeking",["亲情","妈妈","寻找","捉迷藏","孩子","身世","归属感","望子成龙"]),
    remix("从奶家人到奶国","#world",["世界观","奶国","奶化","奶蛙大学","奶家人","奶蛙世界观"]),
    remix("谁能代表奶家人","#making",["商标","归属权","版权","手作","AI创作","共创"]),
    remix("给奶蛙写个故事","#creation",["创作手记","写故事","全家福","奶蛙故事"]),
    remix("B 站代表作品","#works",["片单","视频","代表作","二创作品","B站"]),
    remix("样本与播放量","#sample",["二创数据","播放量","样本","877"]),
    {name:"论坛", aliases:["讨论","发帖","网友交流","回复","评论","话题"], kind:"社区", href:"forum.html", portrait:"assets/portraits/mouse.webp"},
    {name:"奶家生物30强", aliases:["30强","全员图鉴","奶家生物","三十强","图鉴编号"], kind:"图鉴", href:"wiki.html?view=top30", portrait:"assets/atlas/angel.webp"},
    {name:"奶家人日常", aliases:["日常","动态","梗图","群像","成长年表"], kind:"图像动态", href:"daily.html", portrait:"assets/imports/crowd.png"},
    {name:"奶家人饼干", aliases:["角色饼干","这盘饼干，你先认出了谁？"], kind:"日常笔记", href:"daily.html#family-biscuits", portrait:"assets/community/family-biscuits.webp"},
    {name:"表情与姿态", aliases:["奶蛙表情","奶蛙姿态"], kind:"奶蛙图版", href:"wiki.html?view=naiwa#expressions", portrait:window.naiwaPoses[0].portrait},
    ...window.characterPoses.map(pose => ({
      ...pose, kind:window.familyEntries.find(m=>m.id===pose.owner).name+"图版", href:entryUrl(pose)
    })),
    ...branches.map(branch => ({
      name:branch.name, aliases:branch.aliases || [], kind:"导图分支", href:"map.html?branch="+branch.id+"#map-area",
      portrait:window.worldEntries.find(entry => entry.branch === branch.id)?.portrait || "assets/portraits/founder.jpg"
    })),
    ...window.familyEntries.map(entry => ({
      ...entry, aliases:entry.aliases || aliases[entry.id] || [],
      kind:branchNames.get(entry.branch) || entry.familyType,
      keywords:[...(entry.keywords || []),...(entry.id === "soy" ? ["豆包"] : []),"家族成员",entry.familyType,branchNames.get(entry.branch) || "家族角色"],
      href:"wiki.html?entry="+entry.id
    })),
    ...Object.entries(window.remixWorks || {}).map(([key,work]) => ({
      name:work.title, aliases:[work.author,work.id], keywords:[work.group],
      kind:"B 站作品", href:"wiki.html?view=remix#work-"+key, portrait:"assets/portraits/founder.jpg"
    }))
  ];

  function rank(item, query) {
    if (!query || item.name === query) return 0;
    if (item.aliases.includes(query)) return 1;
    if (item.name.includes(query)) return 2;
    if (item.aliases.some(name => name.includes(query))) return 3;
    if (item.keywords?.some(word => word.includes(query))) return 4;
    return -1;
  }

  function showResults() {
    const query = input.value.trim().replace(/奶[娃蛙]/g, "奶蛙");
    if (!query) {
      matches.replaceChildren();
      matches.hidden = true;
      return;
    }
    const number = /^(?:#|第)?\s*(0?[1-9]|[12]\d|30)\s*(?:号|名)?$/.exec(query);
    const numbered = number && window.top30[Number(number[1])-1];
    const results = catalog.map(item => ({item, score:numbered && item.id === numbered.member.id ? 0 : rank(item, query)}))
      .filter(result => result.score >= 0).sort((a,b) => a.score - b.score);
    matches.replaceChildren();
    for (const {item} of results) {
      const link = document.createElement("a");
      link.href = item.href;
      const image = document.createElement("img");
      image.src = item.portrait;
      image.loading = "lazy";
      image.alt = "";
      const kind = document.createElement("small");
      kind.textContent = item.kind;
      link.append(image, document.createTextNode(item.name), kind);
      matches.append(link);
    }
    if (!results.length) {
      const empty = document.createElement("p");
      empty.textContent = "没有找到这个条目";
      matches.append(empty);
    }
    matches.hidden = false;
    matches.scrollTop = 0;
  }

  input.addEventListener("focus", showResults);
  input.addEventListener("input", showResults);
  input.addEventListener("click", showResults);
  matches.addEventListener("click", e => {
    if (e.target.closest("a")) matches.hidden = true;
  });
  finder.addEventListener("focusout", e => {
    if (!finder.contains(e.relatedTarget)) matches.hidden = true;
  });
  document.addEventListener("pointerdown", e => {
    if (!finder.contains(e.target)) matches.hidden = true;
  });
  document.addEventListener("keydown", e => {
    if (e.isComposing || document.querySelector("dialog[open]")) return;
    if (e.key === "/" && e.target !== input && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      input.focus();
      input.select();
      return;
    }
    if (matches.hidden || !finder.contains(e.target)) return;
    const items = [...matches.querySelectorAll("a")];
    if (e.key === "Escape") {
      e.preventDefault();
      input.focus();
      matches.hidden = true;
    }
    if (e.key === "Enter" && e.target === input && items.length) {
      e.preventDefault();
      items[0].click();
    }
    if (["ArrowDown","ArrowUp"].includes(e.key) && items.length) {
      e.preventDefault();
      const index = items.indexOf(document.activeElement);
      const next = e.key === "ArrowDown" ? index+1 : index < 0 ? items.length-1 : index-1;
      items[(next+items.length)%items.length].focus();
    }
  });
})();
