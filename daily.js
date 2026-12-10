"use strict";

(() => {
  const prefix = "【奶家日常】";
  const repo = "Nicolat777/nai-family";
  const dateFormat = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Shanghai"
  });

  function attachmentURL(value) {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
      if (url.hostname === "github.com" && /^\/user-attachments\/assets\/[a-f0-9-]+\/?$/i.test(url.pathname)) return url.href;
      if (url.hostname === "user-images.githubusercontent.com") return url.href;
    } catch {
      // A malformed or relative URL is not a GitHub upload.
    }
    return null;
  }

  function postBody(body) {
    const images = [];
    // GitHub's image uploader produces either Markdown or an HTML img tag.
    // Render the extracted text and URLs as DOM nodes; the submitted markup stays inert.
    const text = body.replace(/<!--[\s\S]*?-->/g, "")
      .replace(/!\[([^\]\n]*)\]\((https?:\/\/[^\s)]+)\)|<img\b[^>]*>/gi, (match, alt, source) => {
        if (!source) {
          source = match.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
          alt = match.match(/\balt\s*=\s*["']([^"']*)["']/i)?.[1];
        }
        const url = attachmentURL(source);
        if (url && images.length < 4) images.push({url,alt:alt || "投稿图片"});
        return "";
      }).trim();
    return {text,images};
  }

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  function renderIssue(issue) {
    const article = element("article", "", "post");
    article.id = "issue-"+issue.number;
    article.dataset.issue = String(issue.number);
    const header = element("header", "", "author-line");
    const author = issue.user?.login || "GitHub 用户";
    const profile = element("div");
    const date = new Date(issue.created_at);
    const meta = Number.isFinite(date.getTime()) ? dateFormat.format(date)+" · 公开投稿" : "公开投稿";
    profile.append(element("b", author),element("small", meta));
    const initial = element("span", Array.from(author)[0].toUpperCase(), "initial");
    initial.setAttribute("aria-hidden", "true");
    header.append(initial, profile);
    const heading = element("h2");
    const title = issue.title.slice(prefix.length).trim() || "今天的日常";
    const link = element("a", title);
    link.href = "https://github.com/"+repo+"/issues/"+issue.number;
    heading.append(link);
    const body = element("div", "", "post-body");
    body.append(heading);
    const {text,images} = postBody(issue.body || "");
    article.dataset.fullText = text;
    if (text) body.append(element("p",text.length > 800 ? text.slice(0,800)+"…" : text));
    for (const {url,alt} of images) {
      const imageLink = element("a", "", "post-image");
      const img = element("img");
      img.loading = "lazy";
      img.alt = alt;
      img.referrerPolicy = "no-referrer";
      img.src = url;
      imageLink.href = url;
      imageLink.append(img);
      article.append(imageLink);
    }
    const footer = element("footer");
    const original = element("a","看完整笔记 ↗");
    original.href = link.href;
    footer.append(original);
    body.append(header, footer);
    article.append(body);
    return article;
  }

  const grid = document.getElementById("notes");
  const dialog = element("dialog", "", "note-dialog");
  dialog.id = "note-detail";
  dialog.setAttribute("aria-labelledby", "note-detail-title");
  const toolbar = element("div", "", "note-detail-head");
  const close = element("button", "关闭", "note-close");
  close.type = "button";
  close.setAttribute("aria-label", "关闭笔记详情");
  toolbar.append(close);
  const content = element("div", "", "note-detail-content");
  const actions = element("section", "", "note-detail-actions");
  actions.setAttribute("aria-label", "笔记互动");
  dialog.append(toolbar, content, actions);
  document.body.append(dialog);

  const allButton = document.getElementById("all-notes");
  const savedButton = document.getElementById("saved-notes");
  const savedEmpty = document.getElementById("saved-empty");
  const older = element("ul", "", "older-saved");
  older.hidden = true;
  grid.after(older);
  let savedOnly = false;
  let activeId = "";
  let displayedCard = null;
  let disposeActions;
  let returnFocus;

  function updateFilter() {
    allButton.setAttribute("aria-pressed", String(!savedOnly));
    savedButton.setAttribute("aria-pressed", String(savedOnly));
    const saved = new Set(window.noteSavedIds());
    let visible = 0;
    for (const card of grid.children) {
      card.hidden = savedOnly && !saved.has(card.id);
      if (!card.hidden) visible++;
      saved.delete(card.id);
    }
    older.replaceChildren();
    if (savedOnly) {
      for (const id of saved) {
        if (!/^issue-[1-9]\d*$/.test(id)) continue;
        const item = element("li");
        const link = element("a", "查看已收藏的笔记 #"+id.slice(6));
        link.href = "#"+id;
        item.append(link);
        older.append(item);
      }
    }
    older.hidden = !older.childElementCount;
    savedEmpty.hidden = !savedOnly || visible > 0 || !older.hidden;
  }

  function prepareCard(card) {
    const title = card.querySelector("h2 a");
    title.href = "#"+card.id;
    title.setAttribute("aria-haspopup", "dialog");
    for (const cover of card.querySelectorAll(".post-image")) {
      cover.dataset.original = cover.href;
      cover.href = title.href;
      cover.setAttribute("aria-label", "打开笔记："+title.textContent);
      cover.setAttribute("aria-haspopup", "dialog");
    }
    return card;
  }

  function showCard(card) {
    if (dialog.open && displayedCard === card) return;
    displayedCard = card;
    disposeActions?.();
    disposeActions = undefined;
    activeId = card.id;
    actions.replaceChildren();
    content.replaceChildren();
    const media = element("div", "", "note-detail-media");
    for (const preview of card.querySelectorAll(".post-image")) {
      const original = element("a");
      original.href = preview.dataset.original;
      original.target = "_blank";
      original.rel = "noopener noreferrer";
      original.setAttribute("aria-label", "查看原图（新窗口打开）");
      const img = preview.querySelector("img").cloneNode(false);
      img.loading = "eager";
      original.append(img);
      media.append(original);
    }
    content.classList.toggle("note-text-only", !media.childElementCount);
    if (media.childElementCount) content.append(media);
    const body = element("div", "", "note-detail-body");
    const title = card.querySelector("h2").textContent;
    const heading = element("h2", title);
    heading.id = "note-detail-title";
    body.append(card.querySelector(".author-line").cloneNode(true), heading);
    const text = card.dataset.fullText ?? card.querySelector(".post-body p")?.textContent;
    if (text) body.append(element("p", text));
    const source = card.querySelector("footer a");
    if (source) body.append(source.cloneNode(true));
    content.append(body);
    disposeActions = window.attachNoteActions(actions, {
      id:card.id, issueNumber:Number(card.dataset.issue), title
    });
    openDialog();
  }

  function openDialog() {
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    close.focus({preventScroll:true});
  }

  function hideDialog() {
    if (!dialog.open) return;
    disposeActions?.();
    disposeActions = undefined;
    activeId = "";
    displayedCard = null;
    dialog.close();
    if (returnFocus?.isConnected && returnFocus.getClientRects().length) returnFocus.focus({preventScroll:true});
    else if (savedOnly) savedButton.focus({preventScroll:true});
    returnFocus = null;
  }

  function requestClose() {
    if (history.state?.openedNote === activeId) {
      history.back();
    } else {
      const url = new URL(location.href);
      url.hash = "";
      history.replaceState(null, "", url);
      hideDialog();
    }
  }
  close.addEventListener("click", requestClose);
  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape" && !event.isComposing) {
      event.preventDefault();
      requestClose();
    }
  });
  dialog.addEventListener("cancel", event => {event.preventDefault(); requestClose();});
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) requestClose();
  });

  const pendingIssues = new Set();
  function showIssueStatus(id, message) {
    disposeActions?.();
    disposeActions = undefined;
    actions.replaceChildren();
    activeId = id;
    displayedCard = null;
    content.classList.add("note-text-only");
    const body = element("div", "", "note-detail-body");
    const heading = element("h2", "公开笔记 #"+id.slice(6));
    heading.id = "note-detail-title";
    const source = element("a", "在 GitHub 查看原帖");
    source.href = "https://github.com/"+repo+"/issues/"+id.slice(6);
    body.append(heading, element("p", message), source);
    content.replaceChildren(body);
    openDialog();
  }

  async function loadLinkedIssue(id) {
    if (pendingIssues.has(id)) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    pendingIssues.add(id);
    try {
      const response = await fetch("https://api.github.com/repos/"+repo+"/issues/"+id.slice(6), {signal:controller.signal});
      if (!response.ok) throw Error();
      const issue = await response.json();
      if (issue.pull_request || issue.state !== "open" || !issue.title?.startsWith(prefix) || "issue-"+issue.number !== id) throw Error();
      if (location.hash !== "#"+id) return;
      let card = document.getElementById(id);
      if (!card) {
        card = prepareCard(renderIssue(issue));
        grid.append(card);
        updateFilter();
      }
      showCard(card);
    } catch {
      if (location.hash === "#"+id && !document.getElementById(id)) {
        showIssueStatus(id, "这篇笔记暂时打不开，可以到原帖看看。");
      }
    } finally {
      clearTimeout(timeout);
      pendingIssues.delete(id);
    }
  }

  function syncDetail() {
    const id = location.hash.slice(1);
    const card = document.getElementById(id);
    if (card?.parentElement === grid) {
      showCard(card);
    } else if (/^issue-[1-9]\d*$/.test(id)) {
      showIssueStatus(id, "正在打开笔记…");
      loadLinkedIssue(id);
    } else {
      hideDialog();
    }
  }

  function openCard(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const anchor = event.target.closest("a");
    const card = event.target.closest(".post");
    if (card && anchor && !anchor.matches(".post-image, h2 a")) return;
    if (!card && (!anchor || !older.contains(anchor))) return;
    if (!anchor && window.getSelection()?.toString()) return;
    event.preventDefault();
    const id = card?.id || anchor.hash.slice(1);
    returnFocus = anchor || card.querySelector("h2 a");
    history.pushState({openedNote:id}, "", "#"+id);
    syncDetail();
  }
  grid.addEventListener("click", openCard);
  older.addEventListener("click", openCard);
  window.addEventListener("hashchange", syncDetail);

  for (const card of grid.children) prepareCard(card);
  allButton.addEventListener("click", () => {savedOnly = false; updateFilter();});
  savedButton.addEventListener("click", () => {savedOnly = true; updateFilter();});
  window.addEventListener("note-saves-changed", updateFilter);
  document.getElementById("note-filters").hidden = false;
  updateFilter();
  syncDetail();

  async function loadIssues() {
    const endpoint = new URL("https://api.github.com/search/issues");
    endpoint.search = new URLSearchParams({
      q: 'repo:'+repo+' is:issue is:open in:title "奶家日常"',
      sort:"created",order:"desc",per_page:"20"
    });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(endpoint, {signal:controller.signal});
      if (!response.ok) throw new Error("GitHub HTTP "+response.status);
      const {items} = await response.json();
      const results = items.filter(item => item.title?.startsWith(prefix) && Number.isSafeInteger(item.number));
      const additions = results.filter(issue => !document.getElementById("issue-"+issue.number));
      grid.prepend(...additions.map(issue => prepareCard(renderIssue(issue))));
      updateFilter();
      const card = document.getElementById(location.hash.slice(1));
      if (card?.parentElement === grid) showCard(card);
    } catch {
      const status = document.getElementById("load-status");
      status.textContent = "大家的新笔记暂时没加载出来。";
      const direct = element("a","在 GitHub 查看投稿");
      direct.href = document.querySelector(".all-issues a").href;
      status.append(direct);
      status.hidden = false;
    } finally {
      clearTimeout(timeout);
    }
  }
  loadIssues();
})();
