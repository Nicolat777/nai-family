"use strict";

(() => {
  const keyPrefix = "nai-family.notes.v1.";
  const temporary = new Map();
  const drafts = new Map();
  const dateFormat = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Shanghai"
  });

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
  window.noteSavedIds = () => {
    const prefix = keyFor("bookmark", "");
    const ids = new Set();
    try {
      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        if (key?.startsWith(prefix) && selected(key)) ids.add(key.slice(prefix.length));
      }
    } catch {
      // Current-page selections remain accessible if browser storage is blocked.
    }
    for (const [key, value] of temporary) {
      if (!key.startsWith(prefix)) continue;
      const id = key.slice(prefix.length);
      if (value) ids.add(id);
      else ids.delete(id);
    }
    return [...ids];
  };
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

  function commentRow(comment) {
    const row = element("li");
    const meta = element("div", "note-comment-meta");
    meta.append(element("b", "", comment.user?.login || "GitHub 用户"));
    const date = new Date(comment.created_at);
    if (Number.isFinite(date.getTime())) {
      const time = element("time", "", dateFormat.format(date));
      time.dateTime = date.toISOString();
      meta.append(time);
    }
    const body = element("p", "", comment.body_text ?? comment.body ?? "");
    row.append(meta, body);
    return row;
  }

  window.attachNoteActions = function (container, {id, issueNumber, title}) {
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

    const section = element("section", "note-comments");
    section.setAttribute("aria-label", "评论");
    const header = element("header", "note-comments-head");
    header.append(element("h3", "", "评论"));
    const status = element("p", "note-comment-status");
    status.setAttribute("role", "status");
    const list = element("ol", "note-comment-list");
    const more = element("button", "note-more-comments");
    more.hidden = true;
    more.type = "button";
    section.append(header, status, list, more);
    container.replaceChildren(reactions, hint, section);

    const issue = Number(issueNumber);
    if (!Number.isSafeInteger(issue) || issue < 1) {
      status.textContent = "这篇笔记的评论区还没准备好。";
      return () => window.removeEventListener("storage", syncSelection);
    }
    const link = element("a", "note-comment-link", "在 GitHub 评论 ↗");
    link.href = "https://github.com/Nicolat777/nai-family/issues/" + issue + "#new_comment_field";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "在 GitHub 评论《" + title + "》（新标签页）");
    const composer = element("div", "note-comment-compose");
    const label = element("label", "", "写评论");
    const input = element("textarea", "note-comment-input");
    input.id = "note-comment-input-" + id;
    input.rows = 3;
    input.maxLength = 65536;
    input.placeholder = "想说点什么？";
    label.htmlFor = input.id;
    const draftKey = keyFor("draft", id);
    let draft = drafts.get(id);
    if (draft === undefined) {
      try { draft = sessionStorage.getItem(draftKey); } catch { /* Memory-only tab. */ }
    }
    input.value = draft || "";
    const copy = element("button", "note-copy-comment", "复制评论");
    copy.type = "button";
    copy.disabled = !input.value.trim();
    const draftStatus = element("small", "note-draft-status", "先复制评论，再到 GitHub 粘贴并发表。");
    draftStatus.setAttribute("role", "status");
    input.addEventListener("input", () => {
      drafts.set(id, input.value);
      try {
        if (input.value) sessionStorage.setItem(draftKey, input.value);
        else sessionStorage.removeItem(draftKey);
      } catch { /* Keep the draft until the tab closes. */ }
      copy.disabled = !input.value.trim();
      draftStatus.textContent = "先复制评论，再到 GitHub 粘贴并发表。";
    });
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(input.value);
        draftStatus.textContent = "已复制。请到 GitHub 粘贴，再点击 Comment 发表。";
      } catch {
        input.focus();
        input.select();
        draftStatus.textContent = "浏览器未能自动复制。文字已选中，请手动复制，再到 GitHub 粘贴发表。";
      }
    });
    const composeActions = element("div", "note-compose-actions");
    composeActions.append(copy, link);
    composer.append(label, input, composeActions, draftStatus);
    section.append(composer);

    const api = "https://api.github.com/repos/Nicolat777/nai-family/issues/" + issue + "/comments";
    let page = 1;
    let active = true;
    let request;
    let leftToComment = false;
    const seen = new Set();
    async function load(reset = false) {
      request?.abort();
      const controller = new AbortController();
      request = controller;
      const timer = setTimeout(() => controller.abort(), 10000);
      const targetPage = reset ? 1 : page;
      status.textContent = "正在读评论…";
      more.hidden = true;
      try {
        const response = await fetch(api + "?per_page=30&page=" + targetPage, {
          signal: controller.signal, headers: {Accept: "application/vnd.github.text+json"},
          cache: "no-cache"
        });
        if (!response.ok) throw new Error("GitHub " + response.status);
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error("Invalid comment list");
        if (!active || request !== controller) return;
        if (reset) { list.replaceChildren(); seen.clear(); }
        for (const row of rows) {
          if (seen.has(row.id)) continue;
          list.append(commentRow(row));
          seen.add(row.id);
        }
        page = targetPage + 1;
        status.textContent = seen.size ? "" : "还没有评论，来聊两句吧。";
        more.textContent = "加载更多评论";
        more.hidden = !(response.headers.get("Link") || "").includes('rel="next"');
      } catch {
        if (!active || request !== controller) return;
        if (reset) page = 1;
        status.textContent = "评论暂时没加载出来，也可以去 GitHub 查看。";
        more.textContent = "重新加载";
        more.hidden = false;
      } finally {
        clearTimeout(timer);
      }
    }

    more.addEventListener("click", () => load(page === 1));
    link.addEventListener("click", () => { leftToComment = true; });
    function refreshOnReturn() {
      if (!leftToComment || document.visibilityState === "hidden") return;
      leftToComment = false;
      load(true);
    }
    window.addEventListener("focus", refreshOnReturn);
    document.addEventListener("visibilitychange", refreshOnReturn);
    load();
    return () => {
      active = false;
      request?.abort();
      window.removeEventListener("storage", syncSelection);
      window.removeEventListener("focus", refreshOnReturn);
      document.removeEventListener("visibilitychange", refreshOnReturn);
    };
  };
})();
