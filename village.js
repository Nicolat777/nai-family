"use strict";

(() => {
  const key = "nai-family.village.resident.v1";
  const form = document.getElementById("join");
  const input = document.getElementById("nickname");
  const picker = document.getElementById("character");
  const cardCharacter = document.getElementById("card-character");
  const portrait = document.querySelector(".resident-portrait");
  const founderPortrait = portrait.getAttribute("src");
  const characters = new Map();
  for (const [label, entries] of [
    ["家族成员", window.members],
    ["额外分支", window.worldEntries.filter(entry => entry.branch === "new-members")]
  ]) {
    const group = document.createElement("optgroup");
    group.label = label;
    for (const entry of entries) {
      characters.set(entry.id, entry);
      group.append(new Option(entry.name, entry.id));
    }
    picker.append(group);
  }
  const title = document.getElementById("village-title");
  const cardName = document.getElementById("card-name");
  const note = document.getElementById("storage-note");
  const welcome = document.getElementById("welcome");
  const submitLabel = form.querySelector("button").firstChild;
  const cardDate = document.getElementById("card-date");
  const cardStatus = document.getElementById("card-status");
  const initial = {
    title: title.textContent, welcome: welcome.textContent, submit: submitLabel.textContent,
    date: cardDate.textContent, status: cardStatus.textContent
  };
  let resident = null;

  function showCharacter(id) {
    const character = characters.get(id) || characters.get("founder");
    picker.value = character.id;
    cardCharacter.textContent = character.name;
    portrait.alt = character.name + "的证件肖像";
    const src = character.id === "founder" ? founderPortrait : character.portrait;
    if (portrait.getAttribute("src") !== src) portrait.src = src;
  }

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
    title.textContent = editing ? "修改成员证" : joined ? "你已加入奶神教" : initial.title;
    welcome.textContent = joined
      ? (editing ? "可以更换证件角色，也可以修改昵称。" : "欢迎成为奶神教成员！带上成员证，去认识奶蛙吧。")
      : initial.welcome;
    form.hidden = joined && !editing;
    document.getElementById("actions").hidden = !form.hidden;
    document.getElementById("cancel-edit").hidden = !editing;
    submitLabel.textContent = editing ? "保存修改 " : initial.submit;
    input.setCustomValidity("");
    input.value = resident?.name || "";
    showCharacter(resident?.characterId);
    cardName.textContent = resident?.name || "待填写";
    cardDate.textContent = resident?.date || initial.date;
    cardStatus.textContent = joined ? "奶神教成员" : initial.status;
  }

  input.addEventListener("input", () => {
    input.setCustomValidity("");
    cardName.textContent = input.value.trim() || "待填写";
  });
  picker.addEventListener("change", () => showCharacter(picker.value));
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
    resident = {name, date:resident?.date || date, characterId:picker.value};
    try {
      localStorage.setItem(key, JSON.stringify(resident));
      note.textContent = "成员证已保存在当前浏览器中。";
    } catch {
      note.textContent = "浏览器未允许保存，这张成员证仅在本次打开页面时有效。";
    }
    render();
    title.focus();
  });
  const download = document.getElementById("download-certificate");
  download.addEventListener("click", async () => {
    if (!resident) return;
    const member = resident;
    download.disabled = true;
    try {
      await portrait.decode();
      if (resident !== member || !form.hidden) return;
      const url = URL.createObjectURL(memberCertificate(member, portrait, cardCharacter.textContent));
      const link = document.createElement("a");
      link.href = url;
      link.download = "奶神教成员证书-"+member.name+".pdf";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch {
      note.textContent = "证书未能生成，请再试一次。";
    } finally {
      download.disabled = false;
    }
  });
  document.getElementById("edit").addEventListener("click", () => {
    render(true);
    input.focus();
    input.select();
  });
  document.getElementById("cancel-edit").addEventListener("click", () => {
    render();
    document.getElementById("edit").focus();
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) { restore(); render(); }
  });
  restore();
  render();
})();
