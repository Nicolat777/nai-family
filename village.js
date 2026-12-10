"use strict";

(() => {
  const key = "nai-family.village.resident.v1";
  const form = document.getElementById("join");
  const input = document.getElementById("nickname");
  const title = document.getElementById("village-title");
  const cardName = document.getElementById("card-name");
  const note = document.getElementById("storage-note");
  let resident = null;

  function restore() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      resident = value && typeof value.name === "string" && value.name.trim() &&
        typeof value.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.date) ? value : null;
    } catch {
      resident = null;
    }
  }

  function render(editing = false) {
    const joined = Boolean(resident);
    title.textContent = editing ? "修改昵称" : joined ? "你已加入奶神教" : "加入奶神教";
    document.getElementById("welcome").textContent = joined
      ? (editing ? "保存后，成员证上就会显示新昵称。" : "欢迎成为奶家人！带上成员证，去认识奶娃吧。")
      : "取个昵称，领取你的奶神教成员证。";
    form.hidden = joined && !editing;
    document.getElementById("actions").hidden = !form.hidden;
    form.querySelector("button").firstChild.textContent = editing ? "保存昵称 " : "加入奶神教 ";
    input.value = resident?.name || "";
    cardName.textContent = resident?.name || "待填写";
    document.getElementById("card-date").textContent = resident?.date || "待加入";
    document.getElementById("card-status").textContent = joined ? "奶家人" : "证件预览";
  }

  input.addEventListener("input", () => {
    input.setCustomValidity("");
    cardName.textContent = input.value.trim() || "待填写";
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = input.value.trim();
    if (!name) {
      input.setCustomValidity("请填写昵称。");
      input.reportValidity();
      return;
    }
    const now = new Date();
    const date = [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
    resident = {name, date:resident?.date || date};
    try {
      localStorage.setItem(key, JSON.stringify(resident));
      note.textContent = "成员证已保存在当前浏览器中。";
    } catch {
      note.textContent = "浏览器未允许保存，这张成员证仅在本次打开页面时有效。";
    }
    render();
    title.focus();
  });
  document.getElementById("edit").addEventListener("click", () => {
    render(true);
    input.focus();
    input.select();
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) { restore(); render(); }
  });
  restore();
  render();
})();
