"use strict";

(() => {
  function icon(path) {
    return '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
  }

  function openRandomEntry() {
    const current = new URLSearchParams(location.search).get("entry");
    const key = "nai-family.random";
    let last;
    try { last = sessionStorage.getItem(key); } catch { /* Private browsing may block storage. */ }
    const pool = window.characters.filter(entry => entry.id !== current && entry.id !== last);
    const picked = pool[Math.floor(Math.random() * pool.length)];
    try { sessionStorage.setItem(key, picked.id); } catch { /* The current entry is still excluded. */ }
    location.assign(entryUrl(picked));
  }

  for (const button of document.querySelectorAll("[data-random]")) {
    button.insertAdjacentHTML("afterbegin",icon("M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2.6 0 4.3-2.1 5-3M14 9c1.5-1.8 2.9-3 5-3h2m-3-3 3 3-3 3"));
    button.addEventListener("click", openRandomEntry);
  }

  const section = document.querySelector("[data-recommendations]");
  if (!section) return;
  const groups = [
    [
      ["founder","奶家族的开创者，以双手扶腹、捧腹大笑的形象流传。"],
      ["pink","族谱中少见的粉色角色，与奶鼠并称为「欢喜冤家」。"],
      ["lamp","头部形似灯罩，颈部弯曲。灯泡悬在双眼下方，照亮腹部。"]
    ],
    [
      ["mouse","以圆耳和长尾为特征。《奶家族谱》记载了它与奶粉的关系。"],
      ["penguin","背部与双翼颜色较深，腹部保留了奶家族标志性的浅色。"],
      ["omurice","蛋皮覆盖在炒饭上，奶蛙的头部和双手从蛋皮中伸出。"]
    ],
    [
      ["egg","《奶家族谱》记载，奶鸡可以生出奶蛋。两者的轮廓差异显著。"],
      ["angel","背部生有一对白色羽翼。图鉴中，奶天使举起一只手，双足离地。"],
      ["crab","双眼位于甲壳前缘，一对螯足向前伸出，钳尖相对。"]
    ],
    [
      ["soy","按族谱设定，豆奶是奶蛙与豆包的后代，具有短发和人形面孔。"],
      ["dog","深色的垂耳和张口大笑的神态是奶狗的主要识别特征。"],
      ["naixian","细长的躯干向后延伸，再折回颈部下方，形成独特的环状轮廓。"]
    ]
  ];
  section.innerHTML = '<div class="index-heading"><h2>推荐条目</h2><button type="button" aria-controls="selections">'+
    icon("M3 11a9 9 0 0 1 15.4-5.4L21 8m0-5v5h-5m5 5a9 9 0 0 1-15.4 5.4L3 16m0 5v-5h5")+
    '换一组</button></div><div id="selections" aria-live="polite" aria-atomic="true"></div>';
  const list = section.querySelector("#selections");
  let group = document.body.classList.contains("wiki-home") ? 0 : 1;
  function recommend() {
    const entries = groups[group].map(([id,summary]) => {
      const member = window.characters.find(item => item.id === id);
      const link = document.createElement("a");
      link.href = entryUrl(member);
      const portrait = new Image();
      portrait.alt = "";
      portrait.src = member.portrait;
      const label = document.createElement("h3");
      label.textContent = member.name;
      const text = document.createElement("p");
      text.textContent = summary;
      const copy = document.createElement("div");
      copy.append(label,text);
      link.append(portrait,copy);
      return link;
    });
    list.replaceChildren(...entries);
    group = (group + 1) % groups.length;
  }
  section.querySelector("button").addEventListener("click", recommend);
  recommend();
})();
