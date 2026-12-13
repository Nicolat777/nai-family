"use strict";

(() => {
  const keyPrefix = "nai-family.notes.v1.";
  const temporary = new Map();

  function keyFor(action, id) {
    return keyPrefix + action + "." + id;
  }

  function selected(key) {
    if (temporary.has(key)) return temporary.get(key);
    try {
      return localStorage.getItem(key) === "1";
    } catch {
      return false;
    }
  }

  function saveSelection(key, value) {
    try {
      if (value) localStorage.setItem(key, "1");
      else localStorage.removeItem(key);
      temporary.delete(key);
    } catch {
      // Keep the toggle usable across notes if this browser blocks storage.
      temporary.set(key, value);
    }
  }

  window.noteIsSaved = id => selected(keyFor("bookmark", id));
  const notifySaves = () => window.dispatchEvent(new Event("note-saves-changed"));
  window.addEventListener("storage", event => {
    if (event.key !== null && !event.key.startsWith(keyPrefix)) return;
    if (event.key === null) temporary.clear();
    else temporary.delete(event.key);
    if (event.key === null || event.key.startsWith(keyPrefix + "bookmark.")) notifySaves();
  });

  function element(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  window.attachNoteActions = function (container, id) {
    const reactions = element("div", "note-reactions");
    reactions.setAttribute("role", "group");
    reactions.setAttribute("aria-label", "笔记互动");
    const hint = element("p", "note-storage-hint");
    const controls = [
      {action: "like", label: "点赞", on: "已点赞", icon: "♡", activeIcon: "♥"},
      {action: "bookmark", label: "收藏", on: "已收藏", icon: "☆", activeIcon: "★"}
    ];
    function renderSelection() {
      for (const control of controls) {
        const active = selected(keyFor(control.action, id));
        control.button.setAttribute("aria-pressed", String(active));
        control.iconSpan.textContent = active ? control.activeIcon : control.icon;
        control.text.textContent = active ? control.on : control.label;
      }
      const limited = controls.some(control => temporary.has(keyFor(control.action,id)));
      hint.textContent = limited ? "浏览器暂时无法保存，点赞和收藏仅在本次浏览有效。" : "点赞和收藏保存在这个浏览器里。";
    }
    for (const control of controls) {
      const button = element("button", "note-toggle");
      button.type = "button";
      button.dataset.action = control.action;
      button.setAttribute("aria-label", control.label);
      control.button = button;
      control.iconSpan = element("span", "note-toggle-icon");
      control.iconSpan.setAttribute("aria-hidden", "true");
      control.text = element("span");
      button.append(control.iconSpan, control.text);
      button.addEventListener("click", () => {
        const key = keyFor(control.action, id);
        saveSelection(key, !selected(key));
        renderSelection();
        if (control.action === "bookmark") notifySaves();
      });
      reactions.append(button);
    }
    renderSelection();
    const syncSelection = event => {
      if (event.key === null || controls.some(control => event.key === keyFor(control.action,id))) renderSelection();
    };
    window.addEventListener("storage", syncSelection);

    const forum = element("a", "forum-link", "前往论坛讨论");
    forum.href = "forum.html";
    reactions.append(forum);
    container.replaceChildren(reactions, hint);
    return () => window.removeEventListener("storage", syncSelection);
  };
})();
