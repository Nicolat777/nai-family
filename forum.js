"use strict";

(() => {
  const $ = id => document.getElementById(id);
  const repo = "Nicolat777/nai-family";
  const issues = "https://github.com/"+repo+"/issues";
  const api = "https://api.github.com/repos/"+repo+"/issues";
  const prefix = "【论坛】";
  const kinds = ["闲聊", "图鉴考据", "创作分享", "站务建议"];
  const topicId = new URLSearchParams(location.search).get("topic");
  const inThread = /^[1-9]\d{0,9}$/.test(topicId);
  const feedback = $("feedback");
  const dateFormat = new Intl.DateTimeFormat("zh-CN", {
    year:"numeric", month:"short", day:"numeric", hour:"2-digit", minute:"2-digit", timeZone:"Asia/Shanghai"
  });
  let selected = "全部";
  let topics = [];
  let ready = false;

  function make(tag, klass, text) {
    const el = document.createElement(tag);
    if (klass) el.className = klass;
    if (text != null) el.textContent = text;
    return el;
  }
  function external(text, href, klass = "external") {
    const a = make("a", klass, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  // Only tagged, open issues belong here. Never display the former daily threads or pull requests.
  function topicFrom(issue) {
    if (issue.pull_request || issue.state !== "open" || !Number.isSafeInteger(issue.number) ||
        !issue.title?.startsWith(prefix)) return null;
    let title = issue.title.slice(prefix.length).trim();
    const category = kinds.find(k => title.startsWith("["+k+"]"));
    if (category) title = title.slice(category.length+2).trim();
    if (!title) return null;
    return {...issue, title, category:category || kinds[0]};
  }
  function author(item) {
    return item.user?.login || "已注销用户";
  }
  function timestamp(iso) {
    const el = make("time");
    const date = new Date(iso);
    if (Number.isFinite(date.getTime())) {
      el.dateTime = iso;
      el.textContent = dateFormat.format(date);
    }
    return el;
  }
  async function get(path) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(api+path, {signal:controller.signal, credentials:"omit", cache:"no-store"});
      if (!res.ok) throw new Error(String(res.status));
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }
  async function pages(path) {
    const result = [];
    for (let page=1; ; page++) {
      const batch = await get(path+"per_page=100&page="+page);
      if (!Array.isArray(batch)) throw new Error("Invalid response");
      result.push(...batch);
      if (batch.length < 100) return result;
    }
  }

  function topicRow(topic) {
    const a = make("a", "topic");
    a.href = "forum.html?topic="+topic.number;
    const copy = make("div", "topic-copy");
    const info = make("div", "topic-info");
    info.append(make("span","category",topic.category), make("span","",author(topic)), timestamp(topic.updated_at));
    copy.append(info, make("h2","",topic.title));
    a.append(copy, make("span","count",topic.comments+" 回复"));
    return a;
  }
  function filter() {
    if (!ready) return;
    const query = $("query").value.trim().toLowerCase();
    const visible = topics.filter(t =>
      (selected === "全部" || t.category === selected) &&
      (t.title+" "+author(t)+" "+(t.body || "")).toLowerCase().includes(query)
    );
    $("topics").replaceChildren(...visible.map(topicRow));
    $("empty").hidden = !!(topics.length || query || selected !== "全部");
    feedback.textContent = visible.length || !$("empty").hidden ? "" :
      query ? "没有找到相关话题，换个关键词试试。" : "这个分类还没有话题。";
  }

  // User text stays plain text. Full Markdown and attachments are available on GitHub.
  function post(item, topic) {
    const article = make("article", topic ? "original" : "reply");
    if (topic) {
      document.title = item.title+" · 奶神教论坛";
      article.append(make("span","category",item.category),make("h1","",item.title));
    }
    const byline = make("div","byline");
    byline.append(make("b","",author(item)),timestamp(item.created_at));
    article.append(byline, make("p","body-text",item.body || ""));
    if (topic) article.append(external("查看原帖与附件 ↗",issues+"/"+topicId));
    return article;
  }
  async function loadThread() {
    const topic = topicFrom(await get("/"+topicId));
    if (!topic || String(topic.number)!==topicId) {
      $("discussion").replaceChildren();
      feedback.textContent = "这个话题已关闭或不属于论坛。";
      return;
    }
    const header = make("div","reply-head");
    header.append(make("h2","",topic.comments+" 条回复"));
    if (!topic.locked) header.append(external("在 GitHub 回复 ↗",issues+"/"+topicId+"#issue-comment-box","primary"));
    else header.append(make("span","","已锁定回复"));
    $("discussion").replaceChildren(post(topic,true),header);
    if (!topic.comments) {
      feedback.textContent = topic.locked ? "" : "还没有回复。登录 GitHub 后可以参与讨论。";
      return;
    }
    feedback.textContent = "正在读取回复…";
    const replies = await pages("/"+topicId+"/comments?");
    $("discussion").append(...replies.map(r => post(r,false)));
    feedback.textContent = "";
  }
  async function load() {
    if ($("refresh").disabled) return;
    $("refresh").disabled = true;
    feedback.textContent = "正在读取讨论…";
    $("empty").hidden = true;
    ready = false;
    try {
      if (inThread) await loadThread();
      else {
        const data = await pages("?state=open&sort=updated&direction=desc&");
        topics = data.map(topicFrom).filter(Boolean);
        ready = true;
        filter();
      }
    } catch (error) {
      const msg = error.message==="404" ? "没有找到这个话题。" :
        ["403","429"].includes(error.message) ? "GitHub 暂时限制了访问频率，请稍后刷新。" :
        "暂时无法读取最新讨论，请稍后刷新。";
      feedback.replaceChildren(msg," ",external("在 GitHub 查看 ↗",inThread ? issues+"/"+topicId : $("github").href));
    } finally {
      $("refresh").disabled = false;
    }
  }

  // Check once on return from the GitHub editor without polling anonymous visitors.
  let returning = false;
  document.addEventListener("visibilitychange", () => {
    if (returning && !document.hidden) {
      returning = false;
      load();
    }
  });
  $("discussion").addEventListener("click", e => {
    if (e.target.closest("a")) returning = true;
  });
  $("board").hidden = inThread;
  $("thread").hidden = !inThread;
  $("refresh").addEventListener("click",load);
  if (!inThread) {
    for (const kind of ["全部", ...kinds]) {
      const button = make("button","",kind);
      button.type = "button";
      button.setAttribute("aria-pressed",String(kind===selected));
      button.addEventListener("click", () => {
        selected = kind;
        for (const b of $("categories").children) b.setAttribute("aria-pressed",String(b===button));
        filter();
      });
      $("categories").append(button);
      if (kind!=="全部") $("kind").add(new Option(kind,kind));
    }
    $("query").addEventListener("input",filter);
    const composer = $("composer");
    let suggestion = "";
    function compose(kind, title) {
      if ((!$("headline").value || $("headline").value === suggestion) && !$("body").value.trim()) {
        suggestion = title;
        $("kind").value = kinds.includes(kind) ? kind : kinds[0];
        $("headline").value = title;
        $("headline").setCustomValidity("");
        $("body").setCustomValidity("");
      }
      composer.showModal();
      $(title ? "body" : "headline").focus();
    }
    $("create").addEventListener("click", () => compose(selected,""));
    for (const button of document.querySelectorAll(".prompts button")) {
      button.addEventListener("click", () => compose(button.dataset.kind,button.textContent));
    }
    for (const id of ["close","cancel"]) $(id).addEventListener("click", () => composer.close());
    $("draft").addEventListener("submit", e => {
      e.preventDefault();
      for (const input of [$("headline"), $("body")]) {
        if (!input.value.trim()) {
          input.setCustomValidity("请填写内容。");
          input.reportValidity();
          input.addEventListener("input", () => input.setCustomValidity(""), {once:true});
          return;
        }
      }
      const url = new URL(issues+"/new");
      url.searchParams.set("title",prefix+"["+$("kind").value+"] "+$("headline").value.trim());
      url.searchParams.set("body",$("body").value.trim());
      returning = true;
      window.open(url.href, "_blank", "noopener,noreferrer");
      composer.close();
      feedback.replaceChildren("请在 GitHub 确认提交。若页面未打开，",external("重新打开草稿 ↗",url.href));
    });
  }
  load();
})();
