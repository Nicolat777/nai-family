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
      document.getElementById("notes").prepend(...results.map(renderIssue));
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
