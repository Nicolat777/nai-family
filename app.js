"use strict";

const icons = {
  github:'<path d="M9 19c-4 1.2-4-2-5-2.5M15 22v-3.2c0-.9-.3-1.6-.8-2 3-.4 6.1-1.5 6.1-6.7 0-1.4-.5-2.6-1.4-3.6.1-.4.6-1.8-.2-3.5 0 0-1.2-.4-3.9 1.4A13 13 0 0 0 12 4a13 13 0 0 0-3 .4C6.3 2.6 5.1 3 5.1 3c-.8 1.7-.3 3.1-.2 3.5-.9 1-1.4 2.2-1.4 3.6 0 5.2 3.2 6.3 6.1 6.7-.5.4-.8 1.1-.8 2V22"/>',
  network:'<rect x="9" y="2" width="6" height="5" rx="1.5"/><path d="M12 7v5M5 17v-5h14v5"/><rect x="2" y="16" width="6" height="5" rx="1.5"/><rect x="16" y="16" width="6" height="5" rx="1.5"/>',
  profile:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M5.8 16c.7-3.1 5.8-3.1 6.5 0M15 9h3M15 13h3"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
  fit:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>'
};
document.querySelectorAll("[data-icon]").forEach(el => {
  el.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + icons[el.dataset.icon] + '</svg>';
});
const $ = id => document.getElementById(id);
$("member-count").textContent = members.length + " 位成员";
let selected = 0;
window.selectMember = function(id) {
  const index = members.findIndex(member => member.id === id);
  if (index < 0) return;
  selected = index;
  const member = members[index];
  $("portrait").src = member.portrait;
  $("portrait").alt = member.name + "的肖像";
  $("member-name").textContent = member.name;
  $("mobile-profile").textContent = "查看" + member.name + "档案";
  $("kind").textContent = member.kind;
  $("description").textContent = member.description;
  $("counter").textContent = String(index + 1).padStart(2,"0") + " / " + members.length;
  $("read-entry").href = "index.html?entry=" + member.id;
  $("source").hidden = false;
  $("source").href = member.source;
  $("enlarge").setAttribute("aria-label", "查看" + member.name + "大图");
  const related = relationships[id];
  $("relation-block").hidden = !related;
  if (related) $("relation").textContent = related[1];
  window.NaiMap?.setSelected(id);
};
function locate(id) {
  window.selectMember(id);
  window.NaiMap?.focus(id);
}
$("relation").onclick = () => locate(relationships[members[selected].id][0]);
$("prev").onclick = () => locate(members[(selected + members.length - 1) % members.length].id);
$("next").onclick = () => locate(members[(selected + 1) % members.length].id);
window.selectMember("founder");

const search = $("search"), results = $("results");
function closeResults() { results.hidden = true; }
function renderResults() {
  const matches = members.filter(member => (member.name + (member.id === "sigma" ? " 奶格玛 西格玛奶蛙" : "")).includes(search.value.trim()));
  results.replaceChildren();
  for (const member of matches) {
    const item = document.createElement("button");
    const thumb = document.createElement("img");
    thumb.src = member.portrait;
    thumb.alt = "";
    item.append(thumb, member.name);
    item.onclick = () => {
      search.value = member.name;
      locate(member.id);
      search.focus();
      closeResults();
    };
    results.append(item);
  }
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.textContent = "没有找到这个名字";
    results.append(empty);
  }
  results.hidden = false;
}
search.addEventListener("focus",renderResults);
search.addEventListener("input",renderResults);
search.addEventListener("click",renderResults);
document.querySelector(".search").addEventListener("focusout", event => {
  if (!event.currentTarget.contains(event.relatedTarget)) closeResults();
});
document.addEventListener("pointerdown",event => {
  if (!event.target.closest(".search")) closeResults();
});
document.addEventListener("keydown",event => {
  if (event.isComposing || $("reference-dialog").open) return;
  if (event.key === "/" && event.target !== search && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault(); search.focus(); search.select();
  } else if (!results.hidden && event.target.closest(".search")) {
    const buttons = [...results.querySelectorAll("button")];
    if (event.key === "Enter" && event.target === search && buttons.length) {
      event.preventDefault(); buttons[0].click();
    } else if (event.key === "Escape") {
      event.preventDefault();
      search.focus(); closeResults();
    } else if (buttons.length && ["ArrowDown","ArrowUp"].includes(event.key)) {
      event.preventDefault();
      const index = buttons.indexOf(document.activeElement);
      const next = event.key === "ArrowDown" ? index + 1 : index < 0 ? buttons.length - 1 : index - 1;
      buttons[(next + buttons.length) % buttons.length].focus();
    }
  }
});
function openImage(title, src, alt, mode) {
  $("reference-dialog").dataset.view = mode;
  $("image-title").textContent = title;
  $("full-image").src = src;
  $("full-image").alt = alt;
  $("reference-dialog").showModal();
}
$("reference").onclick = () => openImage("族谱原图", "assets/family-reference.jpg", "奶家族十三位成员的参考图", "reference");
$("enlarge").onclick = () => {
  const member = members[selected];
  openImage(member.name, member.portrait, member.name + "的肖像", "portrait");
};
$("close").onclick = () => $("reference-dialog").close();
$("reference-dialog").onclick = event => {
  if (event.target === $("reference-dialog")) $("reference-dialog").close();
};
