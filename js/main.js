import { themes, finale } from "./data.js";
import { createEffects } from "./canvas.js";
import { previewFiles, photoVersions } from "./photo-previews.js";

const find = id => document.getElementById(id);
const memoryDialog = find("memory-dialog");
const wishDialog = find("wish-dialog");
const letterDialog = find("letter-dialog");
const lightbox = find("lightbox");
const lightboxView = find("lightbox-view");
const lightboxZoom = find("lightbox-zoom");
const effects = createEffects(find("effects"), find("panorama"));
const letterButton = find("letter-open");
const soundButton = find("sound");
const albumPage = find("album-page");
const dots = find("memory-dots");
const lanternLayer = find("wish-lanterns");
const progressKey = "nian-web:memories:v1";
const soundKey = "nian-web:sound";
const wishesKey = "nian-web:wishes:v1";

function load(storage, key, fallback) {
  try { return JSON.parse(window[storage].getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function save(storage, key, value) {
  try { window[storage].setItem(key, JSON.stringify(value)); }
  catch { /* The current page remains usable without browser storage. */ }
}

const saved = load("localStorage", progressKey, []);
const read = new Set(themes.filter(theme => Array.isArray(saved) && saved.includes(theme.id)).map(theme => theme.id));
const sessionWishes = load("sessionStorage", wishesKey, []);
const wishes = Array.isArray(sessionWishes) ? sessionWishes.filter(wish => typeof wish === "string" && wish.trim()) : [];
let soundEnabled = load("localStorage", soundKey, true) !== false;
let current = 0;
let page = 0;
let swipe = null;
let ignorePhotoClick = false;
let fireworksPending = false;
let audio;
const entries = [];

function announce(text) {
  find("announcement").textContent = text;
}

function setSoundButton() {
  soundButton.textContent = soundEnabled ? "音效开" : "音效关";
  soundButton.setAttribute("aria-pressed", String(soundEnabled));
}

// 每次交互只触发一个短促的单音风铃反馈；泛音属于同一次击发。
function chime(index) {
  if (!soundEnabled) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    audio ??= new Audio();
    const context = audio;
    const resume = context.state === "suspended" ? context.resume() : Promise.resolve();
    resume.then(() => {
      if (!soundEnabled || context.state !== "running") return;
      const pitches = [523.25, 587.33, 659.25, 783.99, 880];
      const now = context.currentTime;
      for (const [ratio, level, decay] of [[1, .062, .26], [2.34, .013, .13], [3.91, .005, .085]]) {
        const oscillator = context.createOscillator();
        const volume = context.createGain();
        oscillator.frequency.value = pitches[index % pitches.length] * ratio;
        volume.gain.setValueAtTime(.0001, now);
        volume.gain.exponentialRampToValueAtTime(level, now + .008);
        volume.gain.exponentialRampToValueAtTime(.0001, now + decay);
        oscillator.connect(volume).connect(context.destination);
        oscillator.start(now);
        oscillator.stop(now + decay + .01);
      }
    }).catch(() => {});
  } catch { /* Audio is optional on browsers that block it. */ }
}

function textParagraphs(container, story) {
  const paragraphs = typeof story === "string" ? [story] : story;
  container.replaceChildren(...paragraphs.map(text => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
  }));
}

function place(element, x, y) {
  element.style.setProperty("--x", `${x}%`);
  element.style.setProperty("--y", `${y}%`);
}

function addBookmark(button, text) {
  const bookmark = document.createElement("span");
  bookmark.className = "bookmark";
  bookmark.setAttribute("aria-hidden", "true");
  bookmark.textContent = text;
  button.append(bookmark);
}

function setOriginalSize(original) {
  lightboxView.classList.toggle("is-original", original);
  lightboxZoom.setAttribute("aria-pressed", String(original));
  lightboxZoom.textContent = original ? "适应屏幕" : "原尺寸";
  lightboxView.scrollTo(0, 0);
}

function photoButton(src, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "photo";
  button.setAttribute("aria-label", `放大查看：${label}`);
  button.setAttribute("aria-haspopup", "dialog");
  const img = document.createElement("img");
  img.alt = label;
  img.draggable = false;
  img.decoding = "async";
  const filename = src.slice("assets/photos/".length);
  const revision = photoVersions[src] ? `?v=${photoVersions[src]}` : "";
  const original = `${src}${revision}`;
  if (src.startsWith("assets/photos/") && previewFiles.has(filename)) {
    img.src = `assets/photos/previews/${filename}.webp${revision}`;
    img.addEventListener("error", () => { img.src = original; }, { once: true });
  } else {
    img.src = original;
  }
  button.append(img);
  button.addEventListener("click", event => {
    if (ignorePhotoClick && event.detail > 0) return;
    find("lightbox-title").textContent = label;
    const full = find("lightbox-image");
    full.alt = label;
    full.src = original;
    setOriginalSize(false);
    lightbox.showModal();
  });
  return button;
}

function buildIndex() {
  themes.forEach((memory, index) => {
    const number = String(index + 1).padStart(2, "0");
    const hotspot = document.createElement("button");
    hotspot.type = "button";
    hotspot.className = "hotspot";
    hotspot.dataset.memory = memory.id;
    place(hotspot, ...memory.position);
    const pin = document.createElement("span");
    pin.className = "pin";
    pin.setAttribute("aria-hidden", "true");
    pin.textContent = number;
    hotspot.append(pin);
    addBookmark(hotspot, `${number} ${memory.shortName}`);
    find("hotspots").append(hotspot);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "index-button";
    const labelNumber = document.createElement("span");
    labelNumber.setAttribute("aria-hidden", "true");
    labelNumber.textContent = number;
    button.append(labelNumber, memory.shortName);
    find("memory-index").append(button);

    const art = find(memory.art);
    for (const trigger of [hotspot, button]) {
      trigger.addEventListener("click", () => openMemory(index));
      function highlight() {
        art?.toggleAttribute("data-highlight", [hotspot, button].some(node => node.matches(":hover, :focus-visible")));
      }
      for (const event of ["pointerenter", "pointerleave", "focus", "blur"]) {
        trigger.addEventListener(event, highlight);
      }
    }
    entries.push({ hotspot, button, art });
  });
}

function updateProgress() {
  find("progress").textContent = `已拾忆光 ${read.size} / ${themes.length}`;
  entries.forEach(({ hotspot, button, art }, index) => {
    const memory = themes[index];
    const seen = read.has(memory.id);
    for (const trigger of [hotspot, button]) {
      trigger.setAttribute("aria-label", `${memory.shortName}${seen ? "，已点亮" : ""}`);
      trigger.classList.toggle("is-read", seen);
    }
    art?.toggleAttribute("data-glow", seen);
  });
  letterButton.hidden = read.size !== themes.length;
}

function openMemory(index) {
  current = index;
  const theme = themes[current];
  ignorePhotoClick = false;
  find("memory-kicker").textContent = `主题 ${String(index + 1).padStart(2, "0")} · ${theme.shortName}`;
  dots.replaceChildren(...Array.from({ length: theme.entries.length + 1 }, (_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "page-dot";
    dot.setAttribute("aria-label", i === 0 ? "卷首" : `第 ${i} 帧`);
    dot.addEventListener("click", () => turnTo(i));
    return dot;
  }));
  renderPage(0);
  memoryDialog.showModal();
  memoryDialog.scrollTop = 0;
  dots.scrollLeft = 0;
  lightMemory();
  chime(current);
}

function renderPage(index) {
  page = index;
  const theme = themes[current];
  const cover = page === 0;
  const memory = cover ? { title: theme.title, story: theme.preface, photos: [theme.illustration] } : theme.entries[page - 1];
  albumPage.classList.toggle("is-cover", cover);
  find("memory-name").textContent = cover ? theme.title : theme.name;
  const gallery = find("memory-photos");
  gallery.classList.toggle("is-multi", memory.photos.length > 1);
  gallery.replaceChildren(...memory.photos.map((src, i) => photoButton(src, `${memory.title} · ${cover ? "卷首插图" : `图 ${i + 1}`}`)));
  const title = find("memory-title");
  title.textContent = cover ? "" : memory.title;
  title.hidden = cover;
  find("memory-seal").textContent = cover ? "岁末手记" : "拾光";
  const story = find("memory-story");
  textParagraphs(story, memory.story);
  story.hidden = memory.story.length === 0;
  story.scrollTop = 0;
  const total = theme.entries.length;
  find("memory-page").textContent = cover ? `卷首 · 共 ${total} 帧` : `第 ${page} / ${total} 帧`;
  find("memory-prev").setAttribute("aria-disabled", String(cover));
  find("memory-next").setAttribute("aria-disabled", String(page === total));
  find("memory-next").querySelector("span").textContent = cover ? "开始浏览" : "下一帧";
  Array.from(dots.children).forEach((dot, i) => {
    if (i === page) dot.setAttribute("aria-current", "page");
    else dot.removeAttribute("aria-current");
  });
}

function turnTo(index) {
  if (index === page || index < 0 || index > themes[current].entries.length) return;
  const direction = index > page ? 1 : -1;
  const focusWasInPage = albumPage.contains(document.activeElement);
  renderPage(index);
  if (focusWasInPage) find("memory-page").focus({ preventScroll: true });
  const active = dots.children[page].getBoundingClientRect();
  const strip = dots.getBoundingClientRect();
  if (active.left < strip.left || active.right > strip.right) {
    dots.scrollLeft += (active.left + active.right - strip.left - strip.right) / 2;
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    albumPage.getAnimations().forEach(animation => animation.cancel());
    albumPage.animate([{ opacity: .55, transform: `translateX(${direction * 10}px)` }, { opacity: 1, transform: "none" }], {
      duration: 210, easing: "ease-out"
    });
  }
  chime(current + page);
}

function lightMemory() {
  const id = themes[current].id;
  if (read.has(id)) return;
  read.add(id);
  save("localStorage", progressKey, [...read]);
  updateProgress();
  if (read.size === themes.length) {
    fireworksPending = true;
    announce("八个主题已点亮。合上画册，画卷将燃放烟花，岁末信笺已经解锁。");
  }
}

function addWish(text, index, animate = false) {
  const lantern = document.createElement("button");
  lantern.type = "button";
  lantern.className = "released";
  lantern.setAttribute("aria-label", `寄语：${text}`);
  lantern.setAttribute("aria-pressed", "false");
  const slot = index % 15;
  const x = 16 + (slot % 7) * 11 + (Math.floor(index / 15) % 3) * 2;
  place(lantern, x, 45 + Math.floor(slot / 7) * 3.5);
  if (x < 24) lantern.dataset.edge = "left";
  if (x > 76) lantern.dataset.edge = "right";
  if (!animate) lantern.style.animation = "none";
  const shell = document.createElement("span");
  shell.className = "shell";
  shell.setAttribute("aria-hidden", "true");
  lantern.append(shell);
  addBookmark(lantern, text);
  lantern.addEventListener("click", () => {
    const visible = lantern.classList.toggle("show-wish");
    lantern.setAttribute("aria-pressed", String(visible));
    if (visible) announce(text);
  });
  lantern.addEventListener("blur", () => {
    lantern.classList.remove("show-wish");
    lantern.setAttribute("aria-pressed", "false");
  });
  lanternLayer.append(lantern);
}

for (const dialog of [memoryDialog, wishDialog, letterDialog, lightbox]) {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  let startedOutside = false;
  dialog.addEventListener("pointerdown", event => { startedOutside = event.target === dialog; });
  dialog.addEventListener("click", event => {
    if (startedOutside && event.target === dialog) dialog.close();
    startedOutside = false;
  });
}

lightboxView.addEventListener("click", () => lightbox.close());
lightboxZoom.addEventListener("click", () => setOriginalSize(!lightboxView.classList.contains("is-original")));

find("memory-prev").addEventListener("click", () => turnTo(page - 1));
find("memory-next").addEventListener("click", () => turnTo(page + 1));
memoryDialog.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  turnTo(page + (event.key === "ArrowRight" ? 1 : -1));
});
albumPage.addEventListener("pointerdown", event => {
  ignorePhotoClick = false;
  if (event.pointerType !== "touch" || !event.isPrimary) {
    swipe = null;
    return;
  }
  swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
albumPage.addEventListener("pointerup", event => {
  if (swipe?.id !== event.pointerId) return;
  const x = event.clientX - swipe.x;
  const y = event.clientY - swipe.y;
  swipe = null;
  if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y) * 1.4) {
    ignorePhotoClick = true;
    turnTo(page + (x < 0 ? 1 : -1));
  }
});
albumPage.addEventListener("pointercancel", () => { swipe = null; });
memoryDialog.addEventListener("close", () => {
  swipe = null;
  ignorePhotoClick = false;
  if (fireworksPending) {
    fireworksPending = false;
    effects.celebrate();
  }
});

soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  setSoundButton();
  save("localStorage", soundKey, soundEnabled);
  if (soundEnabled) chime(0);
});
find("wish-open").addEventListener("click", () => {
  wishDialog.showModal();
  find("wish-text").focus();
});
find("wish-text").addEventListener("input", event => event.target.setCustomValidity(""));
find("wish-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = find("wish-text");
  const text = input.value.trim();
  if (!text) {
    input.setCustomValidity("请写下一句寄语。");
    input.reportValidity();
    return;
  }
  addWish(text, wishes.length, true);
  wishes.push(text);
  save("sessionStorage", wishesKey, wishes);
  event.target.reset();
  wishDialog.close();
  announce("你的寄语已从石桥边放飞。");
  chime(3);
});
letterButton.addEventListener("click", () => {
  find("letter-title").textContent = finale.title;
  find("letter-art").replaceChildren(photoButton(finale.photo, "岁末信笺 · 插图"));
  textParagraphs(find("letter-story"), finale.story);
  letterDialog.showModal();
  chime(0);
});

buildIndex();
updateProgress();
setSoundButton();
wishes.forEach((text, index) => addWish(text, index));
