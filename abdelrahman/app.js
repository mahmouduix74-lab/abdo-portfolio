"use strict";

const $ = (id) => document.getElementById(id);
const byId = Object.fromEntries(CONTENT.videos.map((v) => [v.id, v]));
const cover = (id) => `assets/covers/${id}.webp`;
const watchUrl = (id) => `https://youtu.be/${id}`;
const PLAY = '<i><svg aria-hidden="true"><use href="#play"/></svg></i>';

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function embed(video) {
  return el("iframe", {
    src: `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`,
    title: video.title,
    allow: "autoplay; encrypted-media; fullscreen; picture-in-picture",
    allowFullscreen: true,
    // YouTube refuses to play when it gets no referrer.
    referrerPolicy: "strict-origin-when-cross-origin",
  });
}

/* ---------- Timeline ---------- */

let total = 0;
const clips = CONTENT.timeline.map(({ id, seconds }) => {
  const clip = { video: byId[id], start: total, seconds };
  total += seconds;
  return clip;
});

const timeline = document.querySelector(".timeline");
const scroller = $("scroller");
const seq = $("seq");
const head = $("head");
const phone = matchMedia("(max-width: 899px)");
let time = 0;
let current = null;
let playing = false;
let last = 0;

function buildTimeline() {
  seq.style.setProperty("--total", total);
  head.setAttribute("aria-valuemax", total);
  const lanes = {};
  for (const [track, name] of Object.entries(CONTENT.tracks)) {
    $("names").append(el("span", { textContent: name, dir: "rtl" }));
    lanes[track] = el("div", { className: "lane" });
    $("tracks").append(lanes[track]);
  }
  for (const clip of clips) {
    const { video } = clip;
    clip.button = el(
      "button",
      { type: "button", className: "clip", title: video.title, ariaLabel: video.title, onclick: () => jump(clip) },
    );
    clip.button.style.cssText = `left:${(clip.start / total) * 100}%;width:${(clip.seconds / total) * 100}%;--c:var(--${video.track})`;
    if (video.track === "podcast") clip.button.innerHTML = waveform();
    else {
      const film = el("i");
      film.style.setProperty("--cover", `url("${new URL(cover(video.id), document.baseURI)}")`);
      clip.button.append(film);
    }
    lanes[video.track].append(clip.button);
  }
}

function waveform() {
  let bars = "";
  for (let i = 0; i < 48; i++) {
    const h = 4 + 14 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37));
    bars += `<rect x="${i * 4}" y="${20 - h}" width="2.5" height="${h}"/>`;
  }
  return `<svg viewBox="0 0 192 20" preserveAspectRatio="none" aria-hidden="true">${bars}</svg>`;
}

function showClip(clip) {
  current?.button.classList.remove("on");
  current?.button.removeAttribute("aria-current");
  current = clip;
  clip.button.classList.add("on");
  clip.button.setAttribute("aria-current", "true");

  const { video } = clip;
  $("screen").querySelector("iframe")?.remove();
  $("watch").hidden = false;
  $("frame").src = $("spill").src = cover(video.id);
  $("nowTitle").textContent = video.title;
  $("nowNote").textContent = video.note;
  $("nowLink").href = watchUrl(video.id);
}

function setTime(next, { fromScroll = false } = {}) {
  time = Math.min(total - 0.001, Math.max(0, next));
  const clip = clips.find((c) => time < c.start + c.seconds);
  if (clip !== current) showClip(clip);

  if (!phone.matches) head.style.left = `${(time / total) * 100}%`;
  else if (!fromScroll) scroller.scrollLeft = (time / total) * seq.offsetWidth;

  const pad = (n) => String(Math.floor(n)).padStart(2, "0");
  $("time").textContent = `00:${pad(time)}:${pad((time % 1) * 25)}`;
  head.setAttribute("aria-valuenow", Math.floor(time));
  head.setAttribute("aria-valuetext", clip.video.title);
}

function setPlaying(on) {
  playing = on;
  timeline.classList.toggle("paused", !on);
  $("toggle").setAttribute("aria-label", on ? "وقّف التايم لاين" : "شغّل التايم لاين");
  last = performance.now();
  if (on) requestAnimationFrame(tick);
}

function tick(now) {
  if (!playing) return;
  // Cap the step so returning to a hidden tab does not skip clips.
  const step = Math.min(0.1, Math.max(0, now - last) / 1000);
  last = now;
  setTime(time + step >= total ? 0 : time + step);
  requestAnimationFrame(tick);
}

function jump(clip) {
  setPlaying(false);
  setTime(clip.start + clip.seconds / 2);
}

function step(by) {
  const i = clips.indexOf(current) + by;
  if (clips[i]) jump(clips[i]);
}

function bindTimeline() {
  $("toggle").onclick = () => {
    if (!playing && $("screen").querySelector("iframe")) showClip(current);
    setPlaying(!playing);
  };

  // Wide screens: drag the playhead or the ruler.
  const seek = (e) => {
    const box = seq.getBoundingClientRect();
    setTime(((e.clientX - box.left) / box.width) * total);
  };
  for (const handle of [head, $("ruler")]) {
    handle.addEventListener("pointerdown", (e) => {
      if (phone.matches) return;
      setPlaying(false);
      handle.setPointerCapture(e.pointerId);
      seek(e);
    });
    handle.addEventListener("pointermove", (e) => {
      if (handle.hasPointerCapture(e.pointerId)) seek(e);
    });
  }

  head.addEventListener("keydown", (e) => {
    const move = {
      ArrowRight: () => step(1),
      ArrowUp: () => step(1),
      ArrowLeft: () => step(-1),
      ArrowDown: () => step(-1),
      Home: () => jump(clips[0]),
      End: () => jump(clips.at(-1)),
    }[e.key];
    if (!move) return;
    e.preventDefault();
    move();
  });

  // Phones: swipe the clips under the fixed playhead.
  for (const type of ["pointerdown", "touchstart", "wheel"]) {
    scroller.addEventListener(type, () => phone.matches && setPlaying(false), { passive: true });
  }
  scroller.addEventListener("scroll", () => {
    if (phone.matches && !playing) {
      setTime((scroller.scrollLeft / seq.offsetWidth) * total, { fromScroll: true });
    }
  });
  const relayout = () => {
    // The fixed playhead must sit outside the scrolling area.
    (phone.matches ? scroller.parentElement : seq).append(head);
    setTime(time);
  };
  phone.addEventListener("change", relayout);
  relayout();

  $("watch").onclick = () => {
    setPlaying(false);
    $("watch").hidden = true;
    const frame = embed(current.video);
    $("screen").append(frame);
    frame.focus();
  };

  // Play while on screen, until the visitor takes over.
  let auto = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const editor = timeline.parentElement;
  for (const type of ["pointerdown", "keydown"]) {
    editor.addEventListener(type, () => (auto = false), { capture: true });
  }
  new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting && playing) setPlaying(false);
      else if (entry.isIntersecting && auto && !playing) setPlaying(true);
    },
    { threshold: 0.4 },
  ).observe(timeline);
}

/* ---------- Work grids ---------- */

function card(video) {
  const pic = el("div", { className: "pic" }, el("img", { src: cover(video.id), alt: "", loading: "lazy" }));
  pic.insertAdjacentHTML("beforeend", PLAY);
  return el(
    "li",
    {},
    el(
      "button",
      { type: "button", className: "card", onclick: () => openPlayer(video) },
      pic,
      el("b", { textContent: video.title }),
      el("span", { textContent: video.note }),
    ),
  );
}

const FIRST = 6;
const reels = CONTENT.videos.filter((v) => v.track === "reel");
let category = "all";
let expanded = false;

function renderReels() {
  const list = category === "all" ? reels : reels.filter((v) => v.category === category);
  const shown = expanded || category !== "all" ? list : list.slice(0, FIRST);
  $("reels").replaceChildren(...shown.map(card));
  $("more").hidden = shown.length === list.length;
  $("more").textContent = `اعرض كل الريلز (${reels.length})`;
  for (const b of $("filters").children) b.setAttribute("aria-pressed", b.dataset.category === category);
}

function buildWork() {
  for (const [key, name] of [["all", "الكل"], ...Object.entries(CONTENT.categories)]) {
    if (key !== "all" && !reels.some((v) => v.category === key)) continue;
    const button = el("button", { type: "button", textContent: name });
    button.dataset.category = key;
    button.onclick = () => {
      category = key;
      renderReels();
    };
    $("filters").append(button);
  }
  $("more").onclick = () => {
    expanded = true;
    renderReels();
    $("reels").children[FIRST]?.querySelector("button").focus();
  };
  renderReels();
  $("wides").append(...CONTENT.videos.filter((v) => v.track !== "reel").map(card));
}

/* ---------- Player ---------- */

const player = $("player");

function openPlayer(video) {
  setPlaying(false);
  player.style.setProperty("--ratio", video.track === "reel" ? 9 / 16 : 16 / 9);
  $("playerTitle").textContent = video.title;
  $("playerLink").href = watchUrl(video.id);
  $("playerFrame").replaceChildren(embed(video));
  player.showModal();
}
player.addEventListener("close", () => $("playerFrame").replaceChildren());
player.addEventListener("click", (e) => e.target === player && player.close());
$("closePlayer").onclick = () => player.close();

/* ---------- Reviews ---------- */

// One quote at a time, filling word by word like captions on a reel.
// The quotes share one grid cell, so the block keeps its height when they change.
function buildReviews() {
  const { reviews } = CONTENT;
  if (!reviews.length) return;
  const quotes = reviews.map((r) =>
    el(
      "figure",
      {},
      el(
        "figcaption",
        {},
        el("span", { className: "stars", role: "img", ariaLabel: `${r.stars} من 5 نجوم`, textContent: "★".repeat(r.stars) + "☆".repeat(5 - r.stars) }),
        r.type,
      ),
      el(
        "blockquote",
        {},
        ...r.comment.split(" ").flatMap((word, i) => {
          const span = el("span", { textContent: word });
          span.style.setProperty("--i", i);
          return [span, " "];
        }),
      ),
    ),
  );
  const names = reviews.map((r) => el("button", { type: "button", textContent: r.name }));
  const show = (n) => {
    quotes.forEach((q, i) => q.classList.toggle("on", i === n));
    names.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  };
  names.forEach((b, i) => (b.onclick = () => show(i)));
  $("clients").append(...names);
  $("quotes").append(...quotes);
  $("reviews").hidden = false;
  show(0);
  // The captions wait until the block is on screen.
  new IntersectionObserver(
    ([entry], watcher) => {
      if (!entry.isIntersecting) return;
      $("quotes").classList.add("rolling");
      watcher.disconnect();
    },
    { threshold: 0.4 },
  ).observe($("quotes"));
}

/* ---------- Page ---------- */

for (const band of document.querySelectorAll("[data-video]")) {
  band.onclick = () => openPlayer(byId[band.dataset.video]);
}
// The wall of covers behind the hero. Each column holds its covers twice, so the loop has no seam.
for (let col = 0; col < 7; col++) {
  const covers = [0, 1, 2, 3].map((row) => reels[(col * 4 + row) % reels.length].id);
  $("wall").append(
    el("div", {}, ...[...covers, ...covers].map((id) => el("img", { src: cover(id), alt: "", decoding: "async" }))),
  );
}
$("count").textContent = CONTENT.videos.length;

// The floating bar stays out of the hero, the timeline and the contact section.
const hidesDock = new Map([[$("top"), true], [timeline, false], [$("contact"), false]]);
const dockWatcher = new IntersectionObserver((entries) => {
  for (const e of entries) hidesDock.set(e.target, e.isIntersecting);
  $("dock").classList.toggle("off", [...hidesDock.values()].some(Boolean));
});
hidesDock.forEach((_, section) => dockWatcher.observe(section));

buildTimeline();
bindTimeline();
buildWork();
buildReviews();
setPlaying(false);
