"use strict";

(() => {
  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    return node;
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
  let savedOnly = false;
  let displayedCard = null;
  let disposeActions;
  let returnFocus;

  function updateFilter() {
    allButton.setAttribute("aria-pressed", String(!savedOnly));
    savedButton.setAttribute("aria-pressed", String(savedOnly));
    let visible = 0;
    for (const card of grid.children) {
      card.hidden = savedOnly && !window.noteIsSaved(card.id);
      if (!card.hidden) visible++;
    }
    savedEmpty.hidden = !savedOnly || visible > 0;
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
  }

  function showCard(card) {
    if (dialog.open && displayedCard === card) return;
    displayedCard = card;
    disposeActions?.();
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
    content.append(media);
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
    disposeActions = window.attachNoteActions(actions, card.id);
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
    displayedCard = null;
    dialog.close();
    if (returnFocus?.isConnected && returnFocus.getClientRects().length) returnFocus.focus({preventScroll:true});
    else if (savedOnly) savedButton.focus({preventScroll:true});
    returnFocus = null;
  }

  function requestClose() {
    if (history.state?.openedNote === displayedCard.id) {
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

  function syncDetail() {
    const id = location.hash.slice(1);
    const card = document.getElementById(id);
    if (card?.parentElement === grid) {
      showCard(card);
    } else {
      hideDialog();
    }
  }

  function openCard(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const anchor = event.target.closest("a");
    const card = event.target.closest(".post");
    if (!card || (anchor && !anchor.matches(".post-image, h2 a"))) return;
    if (!anchor && window.getSelection()?.toString()) return;
    event.preventDefault();
    const id = card.id;
    returnFocus = anchor || card.querySelector("h2 a");
    history.pushState({openedNote:id}, "", "#"+id);
    syncDetail();
  }
  grid.addEventListener("click", openCard);
  window.addEventListener("hashchange", syncDetail);

  for (const card of grid.children) prepareCard(card);
  allButton.addEventListener("click", () => {savedOnly = false; updateFilter();});
  savedButton.addEventListener("click", () => {savedOnly = true; updateFilter();});
  window.addEventListener("note-saves-changed", updateFilter);
  document.getElementById("note-filters").hidden = false;
  updateFilter();
  syncDetail();
})();
