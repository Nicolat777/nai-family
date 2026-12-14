"use strict";

(() => {
  const storageKey = "nai-family.music.v1";
  const title = "奶家人族谱之歌";
  const player = document.createElement("div");
  player.className = "music";
  player.innerHTML = `
    <audio loop preload="none" src="assets/family-song.mp3"></audio>
    <div class="music-buttons">
      <button type="button" class="music-toggle" aria-label="播放《${title}》">
        <svg class="music-note" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 16V5l12-2v11M9 9l12-2"/><ellipse cx="5.8" cy="17.5" rx="3.2" ry="2.6"/><ellipse cx="17.8" cy="15.5" rx="3.2" ry="2.6"/>
        </svg>
        <svg class="music-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>
        <span>背景音乐</span>
      </button>
      <button type="button" class="music-more" aria-label="音乐设置" aria-expanded="false" aria-controls="music-panel" title="音乐设置">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
    </div>
    <section id="music-panel" aria-label="背景音乐" hidden>
      <div class="music-info">
        <img src="assets/portraits/little.webp" alt="" width="46" height="46">
        <div><b>${title}</b><small>单曲循环 · <a href="https://kandian.sina.cn/article_7785421853_m1d00c1c1d03301c72g.html" target="_blank" rel="noopener noreferrer">原曲出处 ↗</a></small></div>
        <button type="button" class="music-toggle" aria-label="播放《${title}》">
          <svg class="music-note" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5v14l12-7Z"/></svg>
          <svg class="music-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>
        </button>
      </div>
      <label class="music-range"><span id="elapsed">0:00</span>
        <input id="song-seek" type="range" min="0" step="0.1" value="0" disabled aria-label="播放进度">
        <span id="duration">–:––</span>
      </label>
      <label class="music-range">音量
        <input id="song-volume" type="range" min="0" max="100" value="35" aria-label="背景音乐音量">
        <span id="volume-level">35%</span>
      </label>
      <p role="status"></p>
    </section>`;
  document.querySelector("body > header").append(player);
  const audio = player.querySelector("audio");
  const more = player.querySelector(".music-more");
  const panel = player.querySelector("#music-panel");
  const volume = player.querySelector("#song-volume");
  const level = player.querySelector("#volume-level");
  const seek = player.querySelector("#song-seek");
  const status = player.querySelector('[role="status"]');
  const toggles = player.querySelectorAll(".music-toggle");
  let position = 0;
  let suspended = false;

  function save() {
    if (suspended) return;
    if (audio.readyState) position = audio.currentTime;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({
        position, playing: !audio.paused, volume: Number(volume.value)
      }));
    } catch { /* Playback still works if the browser blocks storage. */ }
  }

  function setVolume() {
    const ratio = Number(volume.value) / 100;
    audio.volume = ratio;
    level.textContent = volume.value + "%";
    if (Math.abs(audio.volume - ratio) > 0.01) {
      // Some mobile browsers reserve the volume control for physical buttons.
      volume.disabled = true;
      level.textContent = "请使用设备音量键";
    }
  }
  function clock(time) {
    return Math.floor(time/60) + ":" + String(Math.floor(time%60)).padStart(2,"0");
  }
  function showTime() {
    const seconds = audio.readyState ? audio.currentTime : position;
    seek.value = seconds;
    seek.setAttribute("aria-valuetext", clock(seconds));
    player.querySelector("#elapsed").textContent = clock(seconds);
  }
  function showState() {
    const action = audio.paused ? (position > 0 ? "继续播放" : "播放") : "暂停";
    player.classList.toggle("is-playing", !audio.paused);
    player.querySelector(".music-toggle span").textContent = audio.paused ? (position > 0 ? "继续播放" : "背景音乐") : "播放中";
    for (const button of toggles) {
      button.title = action+"《"+title+"》";
      button.setAttribute("aria-label",button.title);
    }
  }
  function expand(open) {
    panel.hidden = !open;
    more.setAttribute("aria-expanded",String(open));
    if (open && audio.preload === "none") audio.preload = "metadata";
    if (open) showTime();
  }
  async function play() {
    status.textContent = "";
    if (audio.error) audio.load();
    try {
      await audio.play();
    } catch (error) {
      if (suspended || error.name === "AbortError") return;
      if (error.name === "NotAllowedError") {
        status.textContent = "点播放键继续收听。";
      } else {
        status.textContent = "暂时无法加载音乐，点击播放可重试。";
        expand(true);
      }
      showState();
      save();
    }
  }

  for (const button of toggles) {
    button.addEventListener("click", () => audio.paused ? play() : audio.pause());
  }
  more.addEventListener("click", () => expand(panel.hidden));
  document.addEventListener("pointerdown", event => {
    if (!panel.hidden && !player.contains(event.target)) expand(false);
  });
  player.addEventListener("focusout", event => {
    if (event.relatedTarget && !player.contains(event.relatedTarget)) expand(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) {
      expand(false);
      more.focus();
    }
  });
  volume.addEventListener("input", () => { setVolume(); save(); });
  seek.addEventListener("input", () => {
    audio.currentTime = Number(seek.value);
    showTime();
    save();
  });
  audio.addEventListener("loadedmetadata", () => {
    if (!Number.isFinite(audio.duration)) return;
    seek.max = audio.duration;
    seek.disabled = false;
    player.querySelector("#duration").textContent = clock(audio.duration);
    audio.currentTime = position % audio.duration;
    showTime();
  });
  audio.addEventListener("timeupdate", () => { if (!panel.hidden) showTime(); });
  for (const event of ["play","pause"]) {
    audio.addEventListener(event, () => { save(); showState(); });
  }

  // Each page owns its audio element. A tab remembers where the previous page stopped.
  function restore() {
    suspended = false;
    let saved;
    try { saved = JSON.parse(sessionStorage.getItem(storageKey)); } catch {}
    if (Number.isFinite(saved?.volume)) volume.value = saved.volume;
    setVolume();
    position = Number.isFinite(saved?.position) ? Math.max(0, saved.position) : 0;
    if (audio.readyState) audio.currentTime = position % audio.duration;
    showState();
    if (saved?.playing) play();
  }
  window.addEventListener("pagehide", () => {
    save();
    suspended = true;
    audio.pause();
    expand(false);
  });
  window.addEventListener("pageshow", event => { if (event.persisted) restore(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });
  restore();
})();
