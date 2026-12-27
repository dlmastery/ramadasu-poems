"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const svgNS = "http://www.w3.org/2000/svg";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const primaryDeity = "శ్రీ వేంకటేశ్వరుడు";
const months = ["జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్", "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్"];
const englishMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const deityArt = new Map([
  [primaryDeity, "venkateswara"], ["వేంకట కృష్ణుడు", "krishna"],
  ["వేంకట రాముడు", "rama"], ["నరసింహుడు", "narasimha"],
  ["వేంకట విష్ణువు", "vishnu"], ["విశ్వేశ్వరుడు", "shiva"],
  ["గోవిందుడు", "balakrishna"], ["వేంకట నారాయణుడు", "vishnu"],
  ["శ్రీకూర్ముడు", "kurma"], ["సీతారాములు", "rama"], ["వేంకట హరి", "vishnu"],
  ["రాధాకృష్ణులు", "radha"], ["వేంగమాంబ", "t_devotion"]
]);
const themes = {
  surrender: ["శరణాగతి", "Surrender"], plea: ["విన్నపం", "Plea"],
  praise: ["స్తుతి", "Praise"], "self-reproach": ["ఆత్మనింద", "Self-reproach"],
  darshan: ["దర్శనం", "Darshan"], festival: ["ఉత్సవం", "Festival"],
  liberation: ["ముక్తి", "Liberation"], "the-mind": ["మనసు", "The mind"],
  devotion: ["భక్తి", "Devotion"], "names-and-forms": ["నామరూపాలు", "Names and forms"],
  "the-mother": ["అమ్మ", "The mother"], lila: ["లీల", "Lila"]
};
const occasions = {
  "Ratha Saptami": "రథ సప్తమి", Ekadashi: "ఏకాదశి", "Pushpa Yagam": "పుష్పయాగం",
  "Vaikuntha Uttara Dwara Darshanam": "వైకుంఠ ఉత్తర ద్వార దర్శనం",
  "Pushpa Vahana": "పుష్ప వాహనం", "Vaikuntha Ekadashi": "వైకుంఠ ఏకాదశి",
  "Narasimha Jayanti": "నరసింహ జయంతి"
};
const navigation = [
  ["#/", "home", "హోమ్", "Home"], ["#/deities", "deity", "దైవాలు", "Deities"],
  ["#/themes", "lotus", "భావాలు", "Themes"], ["#/months", "month", "నెలలు", "Months"],
  ["#/all", "all", "అన్ని సంకీర్తనలు", "All songs"], ["#/book", "book", "చిన్న పుస్తకం", "Book"]
];
const main = $("#main");
let english = false;
try { english = localStorage.getItem("ramadasu-language") === "en"; } catch {}
let songs = [];
let byNumber = new Map();
let byDeity = new Map();
let byTheme = new Map();
let byMonth = new Map();
let ready = false;
let loadFailed = false;
let stopPage = () => {};
let noticeTimer;
let currentRoute;

function tr(te, en) {
  return english ? en : te;
}

function el(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

function symbol(id, className) {
  const svg = document.createElementNS(svgNS, "svg");
  const use = document.createElementNS(svgNS, "use");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);
  use.setAttribute("href", "#" + id);
  svg.append(use);
  return svg;
}

function link(href, label, className, icon) {
  const node = el("a", className);
  node.href = href;
  if (icon) node.append(symbol("i-" + icon, "icon"));
  node.append(el("span", "", label));
  return node;
}

function button(label, icon, handler, className = "button") {
  const node = el("button", className);
  node.type = "button";
  if (icon) node.append(symbol("i-" + icon, "icon"));
  node.append(el("span", "", label));
  node.addEventListener("click", handler);
  return node;
}

function picture(key, className = "", eager = false) {
  const img = el("img", className);
  img.alt = "";
  img.decoding = "async";
  img.loading = eager ? "eager" : "lazy";
  img.src = "pics/" + key + ".jpg";
  return img;
}

function deityPicture(name) {
  return deityArt.get(name) || "venkateswara";
}

function songPicture(song) {
  if (song.deity !== primaryDeity) return deityPicture(song.deity);
  const firstTheme = song.themes?.[0];
  return Object.hasOwn(themes, firstTheme) ? "t_" + firstTheme : "venkateswara";
}

function frame(key, wings = false, eager = false) {
  const wrap = el("span", "frame");
  wrap.append(picture(key, "", eager));
  if (wings) wrap.append(el("span", "door-wing left"), el("span", "door-wing right"));
  wrap.append(symbol("arch", "arch-ornament"));
  return wrap;
}

function titleOf(song) {
  return tr(song.title, song.title_en || song.title) || String(song.n);
}

function refrainOf(song) {
  return song.refrain || titleOf(song);
}

function deityName(key) {
  return tr(key, byDeity.get(key)?.[0]?.deity_en || key);
}

function themeName(key) {
  return Object.hasOwn(themes, key) ? themes[key][english ? 1 : 0] : key;
}

function monthKey(index) {
  return "2026-" + String(index + 1).padStart(2, "0");
}

function monthName(key) {
  const index = Number(key?.slice(5, 7)) - 1;
  return (english ? englishMonths : months)[index] || key;
}

function dateLabel(value) {
  if (!value) return "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const [year, month, day] = value.split("-");
  return Number(day) + " " + monthName(year + "-" + month) + " " + year;
}

function occasionLabel(song) {
  return song.occasion && tr(occasions[song.occasion] || song.occasion, song.occasion);
}

function hrefFor(type, key) {
  return "#/" + type + "/" + encodeURIComponent(key);
}

function readRoute() {
  const [path, query = ""] = location.hash.slice(1).split("?");
  const [, type = "", rawKey = ""] = path.split("/");
  let key = rawKey;
  try { key = decodeURIComponent(rawKey); } catch {}
  return {type, key, query: new URLSearchParams(query)};
}

function showNotice(message) {
  const status = $("#notice");
  clearTimeout(noticeTimer);
  status.textContent = message;
  noticeTimer = setTimeout(() => { status.textContent = ""; }, 4200);
}

function sectionTitle(label) {
  const wrap = el("div", "section-title");
  wrap.append(symbol("lotus"), el("h2", "", label));
  return wrap;
}

function leaf(className = "", tag = "div") {
  const paper = el(tag, "leaf " + className);
  const cord = document.createElementNS(svgNS, "svg");
  cord.setAttribute("viewBox", "0 0 18 120");
  cord.setAttribute("preserveAspectRatio", "none");
  cord.setAttribute("class", "cord");
  cord.setAttribute("aria-hidden", "true");
  const artwork = [
    ["path", {d:"M9-5C4 7 14 14 8 26S11 49 8 62 12 89 7 99 11 115 9 125", fill:"none", stroke:"#79472f", "stroke-width":"1.6"}],
    ["ellipse", {cx:8, cy:24, rx:3.1, ry:2, fill:"#664129"}],
    ["ellipse", {cx:8, cy:98, rx:3.1, ry:2, fill:"#664129"}],
    ["path", {d:"M8 22q-9 2-1 6 7 2 4-3m-3 71q8-4 6 3-3 4-6 0", fill:"none", stroke:"#ad7443", "stroke-width":"1.4"}]
  ];
  for (const [tagName, attrs] of artwork) {
    const part = document.createElementNS(svgNS, tagName);
    for (const [name, value] of Object.entries(attrs)) part.setAttribute(name, value);
    cord.append(part);
  }
  paper.append(symbol("grain", "grain"), cord);
  return paper;
}

// Keep the newline on the preceding source line, including across a page break.
function sourceLines(value) {
  return value.split("\n").map((line, index, lines) => ({
    line, newline: index < lines.length - 1,
    refrain: /^\s*\/\/.+\/\/\s*$/u.test(line)
  }));
}

function verseLine(source) {
  const node = el("span", "verse-line" + (source.refrain ? " refrain" : ""));
  if (source.refrain) {
    const leading = source.line.match(/^\s+/u)?.[0] || "";
    if (leading) node.append(el("span", "indent", leading));
    node.append(el("span", "", source.line.slice(leading.length)));
  } else {
    node.textContent = source.line;
  }
  if (source.newline) {
    const newline = el("span", "", "\n");
    newline.hidden = true;
    node.append(newline);
  }
  if (!source.line) node.classList.add("blank-line");
  return node;
}

function verse(lines) {
  const block = el("div", "verse");
  block.append(...lines.map(verseLine));
  return block;
}

function splitPoem(lines) {
  let end = lines.findIndex(({line}) => /^\s*(?:[*#]\s*)?సంకీర్తన\s*(?:సంఖ్య|సంఖ్?య)/u.test(line));
  if (end < 0) {
    const signature = lines.findIndex(({line}) => /వేంకట\s*రామ\s*.*విరచిత/u.test(line));
    const beforeSignature = signature < 0 ? lines : lines.slice(0, signature);
    const blessing = beforeSignature.findLastIndex(({line}) => /దివ్య\s*ఆశీ[సశ]/u.test(line));
    end = blessing >= 0 ? blessing : signature >= 0 ? signature : lines.length;
  }
  const body = lines.slice(0, end);
  const firstRefrain = body.findIndex(({refrain}) => refrain);
  let firstEnd = firstRefrain + 1;
  if (firstEnd === 0) {
    const firstBlank = body.findIndex(({line}, index) => index > 0 && !line.trim());
    firstEnd = firstBlank > 0 ? firstBlank + 1 : Math.min(1, body.length);
  }
  const spreads = [{kind:"pallavi", lines:body.slice(0, firstEnd)}];
  let charanam = [];
  for (const line of body.slice(firstEnd)) {
    charanam.push(line);
    if (line.refrain || (!line.line.trim() && charanam.some(item => item.line.trim()))) {
      spreads.push({kind:"charanam", lines:charanam});
      charanam = [];
    }
  }
  if (charanam.length) spreads.push({kind:"charanam", lines:charanam});
  if (end < lines.length) spreads.push({kind:"colophon", lines:lines.slice(end)});
  return spreads;
}

function toranam() {
  const wrap = el("div", "toranam");
  for (let i = 0; i < 8; i++) wrap.append(symbol("toranam"));
  return wrap;
}

function banner(title, subtitle, art = "hero") {
  const node = el("header", "banner");
  const copy = el("div", "banner-copy");
  copy.append(el("h1", "", title));
  if (subtitle) copy.append(el("p", "", subtitle));
  node.append(picture(art, art === "hero" ? "wide" : "", true), toranam(), copy);
  return node;
}

function markCurrent(node, url) {
  const {type, key} = currentRoute;
  const current = "#/" + type + (key ? "/" + encodeURIComponent(key) : "");
  if (url === current || (!key && url === "#/book" && type === "book")) {
    node.setAttribute("aria-current", "page");
  }
}

function buildIndex(container) {
  container.replaceChildren(el("h2", "index-title", tr("దైవాలు", "Deities")));
  for (const [key, group] of byDeity) {
    const url = hrefFor("deity", key);
    const row = el("a", "index-link");
    row.href = url;
    markCurrent(row, url);
    row.append(picture(deityPicture(key)), el("span", "", deityName(key)), el("span", "count", group.length));
    container.append(row);
  }
  const grid = el("div", "index-months");
  for (let i = 0; i < months.length; i++) {
    const key = monthKey(i);
    const url = hrefFor("month", key);
    const tile = el("a");
    tile.href = url;
    markCurrent(tile, url);
    tile.append(el("span", "", monthName(key)), el("span", "count", byMonth.get(key)?.length || 0));
    grid.append(tile);
  }
  container.append(el("h2", "index-title", tr("నెలలు", "Months")), grid);
}

function buildNavigation() {
  document.documentElement.lang = tr("te", "en");
  const top = $("#top-nav");
  const bottom = $("#bottom-nav");
  const drawer = $("#drawer-nav");
  top.replaceChildren();
  bottom.replaceChildren();
  drawer.replaceChildren();
  navigation.forEach(([url, icon, te, en], index) => {
    const item = link(url, tr(te, en), "nav-link", icon);
    markCurrent(item, url);
    top.append(item);
    drawer.append(item.cloneNode(true));
    if (index < 4) bottom.append(item.cloneNode(true));
  });
  bottom.append(button(tr("మరిన్ని", "More"), "menu", () => $("#drawer").showModal(), "nav-link"));
  const language = $("#language");
  language.replaceChildren(symbol("i-language", "icon"), el("span", "", tr("English", "తెలుగు")));
  language.setAttribute("lang", tr("en", "te"));
  $("#drawer-title").textContent = tr("మార్గాలు", "Explore");
  $("#art-credit").textContent = tr("చిత్రాలు కృత్రిమ మేధతో రూపొందించబడ్డాయి.", "The paintings were made by AI.");
  if (ready) {
    buildIndex($("#sidebar"));
    buildIndex($("#drawer-index"));
  }
}

function localDate() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth()+1, now.getDate()]
    .map(part => String(part).padStart(2, "0")).join("-");
}

function dailySong() {
  const today = localDate();
  const exact = byMonth.get(today.slice(0, 7))?.find(song => song.date === today);
  if (exact) return exact;
  const day = Math.floor(Date.parse(today) / 86400000);
  return songs[((day % songs.length) + songs.length) % songs.length];
}

function animateHero(hero, canvas) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  let request = 0;
  let width = 0;
  let height = 0;
  let particles = [];
  const resize = () => {
    width = hero.clientWidth;
    height = hero.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    particles = Array.from({length:width < 600 ? 19 : 34}, (_, index) => ({
      x: Math.random() * width, y: Math.random() * height, size: 1.6 + Math.random() * 4.4,
      phase: Math.random() * Math.PI * 2, drift: 7 + Math.random() * 20, petal: index % 3 === 0
    }));
  };
  const move = event => {
    const box = hero.getBoundingClientRect();
    hero.style.setProperty("--light-x", 32 + (event.clientX - box.left) / box.width * 47 + "%");
    hero.style.setProperty("--light-y", 16 + (event.clientY - box.top) / box.height * 43 + "%");
  };
  let previous;
  const draw = time => {
    const delta = previous === undefined ? 0 : Math.min((time - previous) / 1000, .05);
    previous = time;
    context.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y += delta * p.drift;
      p.phase += delta * .8;
      if (p.y > height + 12) p.y = -12;
      const x = p.x + Math.sin(p.phase) * 23;
      context.save();
      context.translate(x, p.y);
      context.rotate(p.phase);
      context.globalAlpha = .35 + .26 * Math.sin(p.phase);
      context.fillStyle = p.petal ? "#ed958c" : "#fff2ac";
      context.beginPath();
      if (p.petal) {
        context.moveTo(0, -p.size * 1.3);
        context.quadraticCurveTo(p.size * 1.8, 0, 0, p.size);
        context.quadraticCurveTo(-p.size, 0, 0, -p.size * 1.3);
      } else {
        context.shadowBlur = 11;
        context.shadowColor = "#ffda73";
        context.arc(0, 0, p.size * .55, 0, Math.PI * 2);
      }
      context.fill();
      context.restore();
    }
    request = requestAnimationFrame(draw);
  };
  const stop = () => {
    cancelAnimationFrame(request);
    context.clearRect(0, 0, width, height);
    previous = undefined;
  };
  const sync = () => {
    stop();
    if (!reduced.matches && !document.hidden && hero.getBoundingClientRect().bottom > 0) {
      request = requestAnimationFrame(draw);
    } else if (reduced.matches) {
      hero.style.removeProperty("--light-x");
      hero.style.removeProperty("--light-y");
    }
  };
  const pointer = event => { if (!reduced.matches) move(event); };
  const observer = new IntersectionObserver(sync);
  observer.observe(hero);
  resize();
  window.addEventListener("resize", resize);
  hero.addEventListener("pointermove", pointer);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  return () => {
    stop();
    observer.disconnect();
    window.removeEventListener("resize", resize);
    hero.removeEventListener("pointermove", pointer);
    document.removeEventListener("visibilitychange", sync);
    reduced.removeEventListener("change", sync);
  };
}

function makeHero(song) {
  const hero = el("section", "hero");
  const canvas = el("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const copy = el("div", "hero-copy");
  const actions = el("div", "actions");
  if (song) actions.append(button(tr("ఈ రోజు సంకీర్తన", "Today's song"), "book", () => goToSection("today")));
  actions.append(button(tr("తలుపులు తెరవండి", "Open the doors"), "deity",
    () => goToSection("doors"), "button secondary"));
  const heading = el("h1", "", "వేంకట రామ సంకీర్తనలు");
  heading.lang = "te";
  copy.append(heading, el("p", "", tr("వేంకట రామ దాసు", "Venkata Rama Dasu")), actions);
  hero.append(picture("hero", "hero-image", true), el("div", "hero-shade"),
    el("div", "hero-light"), canvas, toranam(), copy);
  $("#opening").append(hero);
  return animateHero(hero, canvas);
}

function goToSection(id) {
  const section = document.getElementById(id);
  section.focus({preventScroll:true});
  section.scrollIntoView({behavior:reduced.matches ? "instant" : "smooth"});
}

function dailySection(song) {
  const section = el("section", "home-section");
  section.id = "today";
  section.tabIndex = -1;
  const spread = el("div", "daily-spread");
  const paper = leaf();
  const lines = sourceLines(song.text);
  const ribbon = el("div", "verse");
  const actions = el("div", "actions");
  let cursor = 0;
  let timer;
  let paused = false;
  let revealed = false;
  let started = false;
  const toggle = button(tr("ఆపండి", "Pause"), null, () => {
    paused = !paused;
    clearTimeout(timer);
    toggle.firstChild.textContent = paused ? tr("కొనసాగించండి", "Resume") : tr("ఆపండి", "Pause");
    if (!paused && started) tick();
  }, "button secondary");
  const all = button(tr("అన్నీ చూపండి", "Show all"), null, showAll, "button secondary");
  function complete() {
    revealed = true;
    if (document.activeElement === all || document.activeElement === toggle) {
      actions.lastChild.focus({preventScroll:true});
    }
    all.hidden = true;
    toggle.hidden = true;
  }
  function showAll() {
    clearTimeout(timer);
    while (cursor < lines.length) ribbon.append(verseLine(lines[cursor++]));
    complete();
  }
  function tick() {
    if (revealed || paused) return;
    const row = verseLine(lines[cursor++]);
    row.classList.add("reveal-line");
    ribbon.append(row);
    if (cursor < lines.length) timer = setTimeout(tick, 1400);
    else complete();
  }
  const start = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    start.disconnect();
    started = true;
    if (reduced.matches) showAll();
    else tick();
  });
  const motionChange = () => { if (reduced.matches) showAll(); };
  actions.append(toggle, all, link(hrefFor("p", song.n), tr("పుస్తకం తెరవండి", "Open song"), "button", "book"));
  paper.append(ribbon, actions);
  spread.append(frame(songPicture(song)), paper);
  section.append(sectionTitle(tr("ఈ రోజు సంకీర్తన", "Today's song")), spread);
  if (reduced.matches) showAll();
  else start.observe(ribbon.parentElement);
  reduced.addEventListener("change", motionChange);
  return [section, () => {
    clearTimeout(timer);
    start.disconnect();
    reduced.removeEventListener("change", motionChange);
  }];
}

function doorGrid(type) {
  const grid = el("div", "door-grid");
  const entries = type === "deity" ? [...byDeity.keys()] : Object.keys(themes);
  for (const key of entries) {
    const group = (type === "deity" ? byDeity : byTheme).get(key) || [];
    const label = type === "deity" ? deityName(key) : themeName(key);
    const art = type === "deity" ? deityPicture(key) : "t_" + key;
    const door = el("a", "door" + (key === primaryDeity ? " featured" : ""));
    door.href = hrefFor(type, key);
    const caption = el("div", "door-title");
    const count = tr(group.length + " సంకీర్తనలు", group.length + (group.length === 1 ? " song" : " songs"));
    caption.append(el("h3", "", label), el("small", "count", count));
    door.append(frame(art, true), caption);
    door.addEventListener("click", event => {
      if (reduced.matches || event.detail === 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || event.button !== 0 || matchMedia("(hover: hover)").matches) return;
      event.preventDefault();
      door.classList.add("opening");
      setTimeout(() => { if (door.isConnected) location.hash = door.hash; }, 280);
    });
    grid.append(door);
  }
  return grid;
}

function shelf() {
  const grid = el("div", "shelf");
  for (let i = 0; i < months.length; i++) {
    const key = monthKey(i);
    const bundle = el("a", "bundle");
    bundle.href = hrefFor("month", key);
    bundle.append(symbol("grain", "grain"), el("span", "", monthName(key)),
      el("span", "count", byMonth.get(key)?.length || 0));
    grid.append(bundle);
  }
  return grid;
}

function home() {
  const song = dailySong();
  const stopHero = makeHero(song);
  const [today, stopDaily] = dailySection(song);
  const deities = el("section", "home-section");
  deities.id = "doors";
  deities.tabIndex = -1;
  deities.append(sectionTitle(tr("దైవాలు", "Deities")), doorGrid("deity"));
  const themeDoors = el("section", "home-section");
  themeDoors.append(sectionTitle(tr("భావాలు", "Themes")), doorGrid("theme"));
  const monthShelf = el("section", "home-section");
  monthShelf.append(sectionTitle(tr("సంకీర్తనల నెలలు · 2026", "Songs by month · 2026")), shelf());
  const poet = el("section", "placeholder");
  const copy = el("div");
  copy.append(el("h2", "", tr("వేంకట రామ దాసు", "Venkata Rama Dasu")),
    el("p", "", tr("కవి ఛాయాచిత్రం, వారి మాటలకు స్థలం", "Space for the poet's photograph and words")));
  poet.append(symbol("lotus"), copy);
  main.append(today, deities, themeDoors, monthShelf, poet);
  return () => { stopHero(); stopDaily(); };
}

function landing(type) {
  const labels = {
    deities: tr("దైవాలు", "Deities"), themes: tr("భావాలు", "Themes"),
    months: tr("సంకీర్తనల నెలలు", "Songs by month")
  };
  const art = type === "deities" ? "venkateswara" : type === "themes" ? "t_devotion" : "hero";
  main.append(banner(labels[type], type === "months" ? "2026" : "", art),
    type === "months" ? shelf() : doorGrid(type === "deities" ? "deity" : "theme"));
}

function summary(song) {
  return song.text.split("\n").find(line => line.trim() && !/^\s*\/\//.test(line)) || song.title;
}

function songTile(song) {
  const tile = leaf("song-leaf", "a");
  tile.href = hrefFor("p", song.n);
  const panel = el("div");
  const meta = el("div", "meta");
  meta.append(el("span", "count", "#" + song.n), el("time", "", dateLabel(song.date)));
  meta.lastChild.dateTime = song.date;
  const opening = el("p", "opening-words", summary(song));
  opening.lang = "te";
  panel.append(el("h2", "", refrainOf(song)), opening, meta);
  tile.append(frame(songPicture(song)), panel);
  return tile;
}

function searchable(song) {
  return [song.n, song.date, song.title, song.title_en, song.refrain, song.deity,
    song.deity_en, song.occasion, occasions[song.occasion], song.text, song.te, song.en,
    ...(song.themes || []).flatMap(key => themes[key] || [key])].join(" ").normalize().toLowerCase();
}

const teluguNumbers = "౦౧౨౩౪౫౬౭౮౯";
function normalizeSearch(query) {
  return query.normalize().toLowerCase().replace(/[౦-౯]/g, digit => teluguNumbers.indexOf(digit)).trim();
}

function browse({type, key, query}) {
  let heading = tr("అన్ని సంకీర్తనలు", "All songs");
  let group = songs;
  let art = "hero";
  if (type === "deity") {
    heading = deityName(key);
    group = byDeity.get(key) || [];
    art = deityPicture(key);
  } else if (type === "theme") {
    heading = themeName(key);
    group = byTheme.get(key) || [];
    if (Object.hasOwn(themes, key)) art = "t_" + key;
  } else if (type === "month") {
    heading = monthName(key) + " " + key.slice(0, 4);
    group = byMonth.get(key) || [];
  }
  const subtitle = tr(group.length + " సంకీర్తనలు", group.length + (group.length === 1 ? " song" : " songs"));
  main.append(banner(heading, subtitle, art));
  if (type === "deity") {
    const controls = el("p", "actions");
    controls.append(link("#/book?deity=" + encodeURIComponent(key), tr("చిన్న పుస్తకం", "Booklet"), "button secondary", "book"));
    main.append(controls);
  }

  const panel = el("div", "search-panel");
  const search = el("input");
  search.type = "search";
  search.id = "catalog-search";
  search.value = query.get("q") || "";
  search.placeholder = tr("తెలుగు, English, 4055", "Telugu, English, 4055");
  const searchLabel = el("label", "", tr("సంకీర్తన వెతకండి", "Search songs"));
  searchLabel.htmlFor = search.id;
  const field = el("div", "input-wrap");
  field.append(symbol("i-search", "icon"), search);
  const searchBox = el("div");
  searchBox.append(searchLabel, field);

  const form = el("form");
  const number = el("input");
  number.type = "text";
  number.inputMode = "numeric";
  number.id = "song-number";
  number.placeholder = "4055";
  const jumpLabel = el("label", "", tr("సంఖ్యకు వెళ్ళండి", "Jump to song number"));
  jumpLabel.htmlFor = number.id;
  const jumpField = el("div", "input-wrap");
  const submit = el("button", "button", tr("వెళ్ళండి", "Go"));
  jumpField.append(number, submit);
  form.append(jumpLabel, jumpField);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const target = normalizeSearch(number.value).replace(/^#/, "");
    if (byNumber.has(target)) location.hash = hrefFor("p", target);
    else showNotice(tr("ఆ సంఖ్యతో సంకీర్తన దొరకలేదు.", "No song has that number."));
  });
  panel.append(searchBox, form);
  const count = el("p", "meta");
  count.setAttribute("role", "status");
  const results = el("div", "browse-results");
  const index = group.map(song => ({song, haystack:searchable(song)}));
  const update = () => {
    const terms = normalizeSearch(search.value).split(/\s+/u).filter(Boolean);
    const matches = index.filter(({haystack}) => terms.every(term => haystack.includes(term)));
    count.textContent = tr(matches.length + " సంకీర్తనలు", matches.length + (matches.length === 1 ? " song" : " songs"));
    results.replaceChildren(...matches.map(({song}) => songTile(song)));
    if (!matches.length) results.append(el("p", "empty", tr("సంకీర్తనలు దొరకలేదు.", "No songs found.")));
  };
  search.addEventListener("input", () => {
    update();
    const params = new URLSearchParams(location.hash.split("?")[1] || "");
    if (search.value.trim()) params.set("q", search.value);
    else params.delete("q");
    const path = location.hash.split("?")[0];
    history.replaceState(null, "", path + (params.size ? "?" + params : ""));
  });
  main.append(panel, count, results);
  update();
}

async function shareSong(song) {
  if (navigator.share) {
    try {
      await navigator.share({title:titleOf(song), url:location.href});
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(location.href);
    showNotice(tr("లింక్ కాపీ అయింది.", "Link copied."));
  } catch {
    window.prompt(tr("ఈ లింక్ కాపీ చేయండి", "Copy this link"), location.href);
  }
}

function annotation(label, copy) {
  const note = el("section", "annotation");
  note.append(el("h2", "", label),
    el("small", "meta", tr("కృత్రిమ మేధతో రూపొందించబడింది", "Made by AI")), el("p", "", copy));
  return note;
}

function poem(song) {
  const heading = el("header", "reader-title");
  heading.append(el("h1", "", titleOf(song)),
    el("p", "meta", ["#" + song.n, dateLabel(song.date), deityName(song.deity), occasionLabel(song)].filter(Boolean).join(" · ")));
  const lines = sourceLines(song.text);
  const spreads = splitPoem(lines);
  const book = el("div", "reader-book");
  book.tabIndex = 0;
  book.setAttribute("aria-label", tr("తాళపత్ర పుస్తకం", "Palm-leaf book"));
  const controls = el("div", "reader-controls");
  const position = el("span", "meta");
  position.setAttribute("aria-live", "polite");
  let page = 0;
  let whole = false;
  const prev = button(tr("ముందు", "Back"), "left", () => turn(-1));
  const next = button(tr("తరువాత", "Next"), "arrow", () => turn(1));
  const toggle = button(tr("అంతా ఒకేసారి", "Read all at once"), "book", () => {
    whole = !whole;
    draw();
  }, "button secondary");
  controls.append(prev, position, next, toggle);
  function draw(direction = 0) {
    const spread = el("div", "reader-spread");
    const contents = spreads[page];
    if (whole || page > 0) spread.classList.add("single");
    if (direction) spread.classList.add(direction > 0 ? "turn-next" : "turn-prev");
    if (!whole && page === 0) spread.append(frame(songPicture(song), false, true));
    const paper = leaf(whole ? "whole-poem" : contents.kind);
    if (whole || page > 0) {
      const bookmark = frame(songPicture(song), false, true);
      bookmark.classList.add("painted-bookmark");
      paper.append(bookmark);
    }
    const poemText = verse(whole ? lines : contents.lines);
    poemText.lang = "te";
    paper.append(poemText);
    spread.append(paper);
    book.replaceChildren(spread);
    position.textContent = whole ? tr("పూర్తి సంకీర్తన", "Complete song") : (page + 1) + " / " + spreads.length;
    prev.disabled = whole || page === 0;
    next.disabled = whole || page === spreads.length - 1;
    toggle.lastChild.textContent = whole ? tr("పుటలుగా చూడండి", "Read by leaf") : tr("అంతా ఒకేసారి", "Read all at once");
    toggle.setAttribute("aria-pressed", String(whole));
  }
  function turn(direction) {
    const target = page + direction;
    if (whole || target < 0 || target >= spreads.length) return;
    page = target;
    draw(direction);
    if (document.activeElement === prev && prev.disabled || document.activeElement === next && next.disabled) {
      book.focus({preventScroll:true});
    }
    if (book.getBoundingClientRect().top < 85) book.scrollIntoView({block:"start"});
  }
  const onKey = event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.target.matches("input, textarea, select, [contenteditable]")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      turn(event.key === "ArrowLeft" ? -1 : 1);
    }
  };
  let gesture;
  book.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch" && event.isPrimary) gesture = [event.clientX, event.clientY];
  });
  book.addEventListener("pointercancel", () => { gesture = null; });
  book.addEventListener("pointerup", event => {
    if (!gesture) return;
    const dx = event.clientX - gesture[0];
    const dy = event.clientY - gesture[1];
    gesture = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.35) turn(dx < 0 ? 1 : -1);
  });
  document.addEventListener("keydown", onKey);

  const info = el("div", "reader-info");
  if (song.te) {
    const note = annotation(tr("భావం", "Meaning in Telugu"), song.te);
    note.lastChild.lang = "te";
    info.append(note);
  }
  if (english && song.en) info.append(annotation("English translation", song.en));
  const chips = el("div", "chips");
  for (const key of song.themes || []) chips.append(link(hrefFor("theme", key), themeName(key)));
  if (chips.childElementCount) info.append(chips);
  const actions = el("div", "actions");
  actions.append(button(tr("పంచుకోండి", "Share"), "share", () => shareSong(song)),
    button(tr("ముద్రించండి", "Print"), "print", () => window.print(), "button secondary"));
  info.append(actions);
  const siblings = el("nav", "poem-nav");
  siblings.setAttribute("aria-label", tr("పక్క సంకీర్తనలు", "Adjacent songs"));
  const index = songs.indexOf(song);
  if (index > 0) siblings.append(link(hrefFor("p", songs[index - 1].n), refrainOf(songs[index - 1]), "button secondary", "left"));
  if (index < songs.length - 1) siblings.append(link(hrefFor("p", songs[index + 1].n), refrainOf(songs[index + 1]), "button secondary", "arrow"));
  info.append(siblings);
  const printLeaf = bookPage(song, false);
  printLeaf.classList.add("print-only");
  main.append(heading, book, controls, info, printLeaf);
  draw();
  return () => document.removeEventListener("keydown", onKey);
}

function bookPage(song, includePainting = true) {
  const paper = leaf("book-page", "article");
  if (includePainting) paper.append(frame(songPicture(song)));
  paper.append(el("h2", "", titleOf(song)), el("p", "meta", "#" + song.n + " · " + dateLabel(song.date)));
  const copy = verse(sourceLines(song.text));
  copy.lang = "te";
  paper.append(copy);
  return paper;
}

function fitPrintPages() {
  const pages = $(".book-pages");
  if (!pages) return;
  const gauge = el("div", "print-gauge");
  gauge.setAttribute("aria-hidden", "true");
  document.body.append(gauge);
  const availableHeight = 192 * 96 / 25.4;
  for (const page of pages.querySelectorAll(".book-page")) {
    page.style.removeProperty("--print-verse");
    const sample = page.cloneNode(true);
    gauge.replaceChildren(sample);
    let size = 11;
    while (sample.getBoundingClientRect().height > availableHeight && size > 7) {
      size -= .5;
      sample.style.setProperty("--print-verse", size + "pt");
    }
    if (size < 11) page.style.setProperty("--print-verse", size + "pt");
  }
  gauge.remove();
}

function booklet(query) {
  const key = query.get("deity");
  const group = key ? byDeity.get(key) || [] : songs;
  const title = key ? deityName(key) : tr("వేంకట రామ సంకీర్తనలు", "Venkata Rama Sankeertanas");
  const attribution = tr("వేంకట రామ దాసు", "Venkata Rama Dasu");
  const cover = banner(title, attribution);
  cover.classList.add("no-print");
  const printCover = el("div", "book-cover print-only");
  printCover.append(picture("hero", "", true), symbol("lotus"), el("h1", "", title),
    el("p", "", attribution), el("small", "", "ముసాయిదా · draft"),
    el("small", "", tr("చిత్రాలు కృత్రిమ మేధతో రూపొందించబడ్డాయి.", "The paintings were made by AI.")));
  const actions = el("div", "actions no-print");
  const print = button(tr("A5 ముద్రించండి", "Print A5 booklet"), "print", async () => {
    print.disabled = true;
    try {
      const images = [...pages.querySelectorAll("img")];
      await Promise.all([document.fonts.ready, ...images.map(img => {
        img.loading = "eager";
        return img.decode().catch(() => {});
      })]);
      if (print.isConnected) window.print();
    } finally {
      print.disabled = false;
    }
  });
  actions.append(print,
    link("#/all", tr("అన్ని సంకీర్తనలు", "All songs"), "button secondary", "all"));
  const pages = el("div", "book-pages");
  for (const song of group) pages.append(bookPage(song));
  if (!group.length) pages.append(el("p", "empty", tr("సంకీర్తనలు దొరకలేదు.", "No songs found.")));
  main.append(cover, printCover, actions, pages);
}

function notFound() {
  main.append(banner(tr("సంకీర్తన దొరకలేదు", "Song or page not found"), ""),
    link("#/all", tr("అన్ని సంకీర్తనలు", "All songs"), "button", "all"));
}

function render(shouldFocus = false) {
  stopPage();
  stopPage = () => {};
  currentRoute = readRoute();
  buildNavigation();
  $("#opening").replaceChildren();
  main.replaceChildren();
  document.title = tr("వేంకట రామ సంకీర్తనలు", "Venkata Rama Sankeertanas");
  const {type, key, query} = currentRoute;
  if (loadFailed || (ready && !songs.length)) {
    main.append(banner(document.title, ""), el("p", "empty", tr(
      "సంకీర్తనల దస్త్రం అందుబాటులో లేదు. data.json ను తనిఖీ చేయండి.",
      "The song catalog is unavailable. Check that data.json is present and contains songs.")));
  } else if (!ready) {
    const loading = el("p", "loading", tr("సంకీర్తనలు తెరుస్తున్నాము…", "Opening the song catalog…"));
    loading.setAttribute("role", "status");
    main.append(loading);
  } else if (!type) stopPage = home();
  else if (["deities", "themes", "months"].includes(type)) landing(type);
  else if (["all", "deity", "theme", "month"].includes(type)) browse(currentRoute);
  else if (type === "p" && byNumber.has(key)) {
    const song = byNumber.get(key);
    document.title = titleOf(song) + " · " + document.title;
    stopPage = poem(song);
  } else if (type === "book") booklet(query);
  else notFound();
  if (shouldFocus) {
    main.focus({preventScroll:true});
    window.scrollTo(0, 0);
  }
}

function pushGroup(map, key, song) {
  if (!map.has(key)) map.set(key, []);
  map.get(key).push(song);
}

async function loadCatalog() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error("data.json: " + response.status);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Expected an array of songs");
    songs = data.filter(song => song && song.n != null && typeof song.text === "string")
      .sort((a, b) => Number(a.n) - Number(b.n));
    const groupedDeities = new Map();
    for (const song of songs) {
      byNumber.set(String(song.n), song);
      pushGroup(groupedDeities, song.deity, song);
      for (const theme of new Set(song.themes || [])) pushGroup(byTheme, theme, song);
      if (song.date) pushGroup(byMonth, song.date.slice(0, 7), song);
    }
    const deityOrder = [...new Set([...deityArt.keys(), ...groupedDeities.keys()])];
    byDeity = new Map(deityOrder.map(key => [key, groupedDeities.get(key) || []]));
    ready = true;
  } catch {
    loadFailed = true;
  }
  render();
}

$("#language").addEventListener("click", () => {
  english = !english;
  try { localStorage.setItem("ramadasu-language", english ? "en" : "te"); } catch {}
  render();
});
$(".skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});
const drawer = $("#drawer");
$("#close-drawer").addEventListener("click", () => drawer.close());
drawer.addEventListener("click", event => {
  if (event.target === drawer || event.target.closest("a")) drawer.close();
});
window.addEventListener("hashchange", () => { if (drawer.open) drawer.close(); render(true); });
window.addEventListener("beforeprint", fitPrintPages);
render();
loadCatalog();
