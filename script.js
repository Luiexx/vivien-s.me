/* =====================================================================
   🍑 HIER KANNST DU ALLE INHALTE ANPASSEN 🍑
   Texte gibt es jeweils auf Deutsch (de) und Englisch (en).
   Bilder: einfach eine Datei in den Ordner "img/" legen und den Pfad
   bei "img" eintragen, z. B. img: "img/zeichnen.jpg". Ohne Bild wird
   das Emoji als Sticker angezeigt.
   ===================================================================== */

const CONTENT = {
  // Profilbild im Steckbrief (leer lassen = Pfirsich-Sticker)
  profilePhoto: "",

  steckbrief: [
    { label: { de: "Name", en: "Name" }, value: { de: "Vivien", en: "Vivien" } },
    { label: { de: "Spitzname", en: "Nickname" }, value: { de: "Vivi", en: "Vivi" } },
    { label: { de: "Geburtstag", en: "Birthday" }, value: { de: "__. ________", en: "__ ________" } },
    { label: { de: "Sternzeichen", en: "Star sign" }, value: { de: "✨ ???", en: "✨ ???" } },
    { label: { de: "Lieblingsfarbe", en: "Favourite colour" }, value: { de: "Peach", en: "Peach" }, swatch: true },
    { label: { de: "Lieblingstier", en: "Favourite animal" }, value: { de: "Frösche, natürlich 🐸", en: "Frogs, obviously 🐸" } },
    { label: { de: "Lieblingsessen", en: "Favourite food" }, value: { de: "…", en: "…" } },
    { label: { de: "Das mag ich", en: "I like" }, value: { de: "Gemütliche Abende & Tee", en: "Cosy evenings & tea" } },
    { label: { de: "Das mag ich nicht", en: "I don't like" }, value: { de: "Montage", en: "Mondays" } },
    { label: { de: "Motto", en: "Motto" }, value: { de: "Einfach mal entspannen.", en: "Just chill." } },
  ],

  // Das Museum: eine Karte pro Hobby
  hobbies: [
    { emoji: "🎨", img: "", title: { de: "Zeichnen", en: "Drawing" }, year: { de: "seit 2015", en: "since 2015" },
      text: { de: "Kritzeleien, Skizzen und manchmal sogar richtige Bilder.", en: "Doodles, sketches and sometimes even real paintings." } },
    { emoji: "📚", img: "", title: { de: "Lesen", en: "Reading" }, year: { de: "seit immer", en: "forever" },
      text: { de: "Am liebsten mit Decke, Tee und viel zu spät am Abend.", en: "Best with a blanket, tea and way too late at night." } },
    { emoji: "🎮", img: "", title: { de: "Gaming", en: "Gaming" }, year: { de: "seit 2010", en: "since 2010" },
      text: { de: "Gemütliche Spiele, in denen man Gemüse anbaut und Freunde findet.", en: "Cosy games about growing veggies and making friends." } },
    { emoji: "📷", img: "", title: { de: "Fotografie", en: "Photography" }, year: { de: "seit 2019", en: "since 2019" },
      text: { de: "Sonnenuntergänge, Blumen und zufällige Frösche.", en: "Sunsets, flowers and random frogs." } },
    { emoji: "🧁", img: "", title: { de: "Backen", en: "Baking" }, year: { de: "seit 2018", en: "since 2018" },
      text: { de: "Ergebnis variiert, Spaß ist garantiert.", en: "Results may vary, fun is guaranteed." } },
    { emoji: "🎧", img: "", title: { de: "Musik", en: "Music" }, year: { de: "jeden Tag", en: "every day" },
      text: { de: "Kopfhörer rein, Welt raus.", en: "Headphones in, world out." } },
  ],

  // Top 5 – Platz 1 zuerst
  top5: {
    series: {
      tab: { de: "📺 Serien", en: "📺 Series" },
      items: [
        { title: "Serie Nr. 1", emoji: "💖", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Serie Nr. 2", emoji: "✨", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Serie Nr. 3", emoji: "🌙", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Serie Nr. 4", emoji: "🍿", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Serie Nr. 5", emoji: "🌸", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
      ],
    },
    movies: {
      tab: { de: "🎬 Filme", en: "🎬 Movies" },
      items: [
        { title: "Film Nr. 1", emoji: "💖", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Film Nr. 2", emoji: "✨", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Film Nr. 3", emoji: "🌙", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Film Nr. 4", emoji: "🍿", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Film Nr. 5", emoji: "🌸", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
      ],
    },
    books: {
      tab: { de: "📚 Bücher", en: "📚 Books" },
      items: [
        { title: "Buch Nr. 1", emoji: "💖", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Buch Nr. 2", emoji: "✨", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Buch Nr. 3", emoji: "🌙", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Buch Nr. 4", emoji: "🍿", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
        { title: "Buch Nr. 5", emoji: "🌸", why: { de: "Hier kommt deine Begründung hin.", en: "Your reason goes here." } },
      ],
    },
  },

  // Was der Frosch sagt, wenn man ihn anklickt
  frogLines: {
    de: ["Quak! 💚", "Hihi, das kitzelt!", "Hüpf hüpf!", "Schreib ins Gästebuch! 📖", "Ich mag Peach 🍑", "Noch mal!", "Quaaaak ✨"],
    en: ["Ribbit! 💚", "Hehe, that tickles!", "Hop hop!", "Sign the guestbook! 📖", "I like peach 🍑", "Again!", "Ribbiiit ✨"],
  },
};

/* =====================================================================
   GÄSTEBUCH-SPEICHER
   Ohne Einstellung werden Einträge nur im Browser der Besucher*in
   gespeichert (Testmodus). Damit ALLE Gäste die Einträge sehen,
   trage hier deine Supabase-Daten ein (Anleitung in der README.md).
   ===================================================================== */
const GUESTBOOK = {
  supabaseUrl: "",      // z. B. "https://abcd1234.supabase.co"
  supabaseAnonKey: "",  // der "anon public" Key
  table: "guestbook",
};

/* ===================================================================== */
/* Ab hier: Technik – muss normalerweise nicht angepasst werden          */
/* ===================================================================== */

const I18N = {
  de: {
    "nav.about": "Steckbrief", "nav.museum": "Museum", "nav.top5": "Top 5", "nav.guestbook": "Gästebuch",
    "hero.hi": "Hallo, schön dass du da bist!", "hero.title1": "Willkommen in", "hero.title2": "kleiner Ecke",
    "hero.sub": "Mach's dir gemütlich, schau dich um und vergiss nicht, ins Gästebuch zu schreiben.",
    "about.title": "Mein Steckbrief", "about.stamp": "STECKBRIEF", "about.caption": "das bin ich :)",
    "museum.title": "Das Museum meiner Hobbies", "museum.sub": "Bitte nicht berühren. Okay, ein bisschen klicken ist erlaubt.",
    "museum.exhibit": "Exponat",
    "top5.title": "Meine Top 5", "top5.why": "Warum?",
    "gb.title": "Gästebuch", "gb.sub": "Hinterlass mir einen kleinen Gruß!", "gb.name": "Dein Name", "gb.namePh": "z. B. Froschfreund*in",
    "gb.msg": "Deine Nachricht", "gb.msgPh": "Schreib was Nettes…", "gb.pick": "Such dir einen Sticker aus:", "gb.send": "Eintragen ✨",
    "gb.thanks": "Danke für deinen Eintrag! 💖", "gb.empty": "Noch keine Einträge. Sei die erste Person! 🐸",
    "gb.local": "Testmodus: Einträge werden nur in deinem Browser gespeichert.", "gb.error": "Hoppla, das hat nicht geklappt. Versuch's gleich nochmal.",
    "gb.loading": "Lade Einträge…",
    "cookie.text": "Diese Seite verwendet <b>keine</b> Cookies.", "cookie.ok": "Ok", "cookie.yes": "COOKIES!",
    "footer.made": "Gemacht mit", "footer.and": "und viel",
    "langBtn": "EN", "title": "Vivien · Hallo! 🐸",
  },
  en: {
    "nav.about": "About me", "nav.museum": "Museum", "nav.top5": "Top 5", "nav.guestbook": "Guestbook",
    "hero.hi": "Hi, so nice that you're here!", "hero.title1": "Welcome to", "hero.title2": "little corner",
    "hero.sub": "Make yourself comfy, look around and don't forget to sign the guestbook.",
    "about.title": "About me", "about.stamp": "PROFILE", "about.caption": "that's me :)",
    "museum.title": "The Museum of My Hobbies", "museum.sub": "Please do not touch. Okay, a little clicking is allowed.",
    "museum.exhibit": "Exhibit",
    "top5.title": "My Top 5", "top5.why": "Why?",
    "gb.title": "Guestbook", "gb.sub": "Leave me a little hello!", "gb.name": "Your name", "gb.namePh": "e.g. frog fan",
    "gb.msg": "Your message", "gb.msgPh": "Write something nice…", "gb.pick": "Pick a sticker:", "gb.send": "Sign ✨",
    "gb.thanks": "Thanks for signing! 💖", "gb.empty": "No entries yet. Be the first! 🐸",
    "gb.local": "Test mode: entries are only saved in your browser.", "gb.error": "Oops, that didn't work. Please try again.",
    "gb.loading": "Loading entries…",
    "cookie.text": "This site uses <b>no</b> cookies.", "cookie.ok": "Ok", "cookie.yes": "COOKIES!",
    "footer.made": "Made with", "footer.and": "and lots of",
    "langBtn": "DE", "title": "Vivien · Hi! 🐸",
  },
};

const $ = (s, el = document) => el.querySelector(s);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

let lang = store.get("lang") || "de"; // startet auf Deutsch
let currentTab = "series";
const t = (key) => I18N[lang][key] ?? key;
const pick = (obj) => (obj && typeof obj === "object" ? obj[lang] ?? obj.de : obj);

function el(tag, attrs = {}, ...children) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k === "style") n.style.cssText = v;
    else n.setAttribute(k, v);
  }
  for (const c of children) if (c != null) n.append(c);
  return n;
}
const sticker = (emoji, extra = "") => el("span", { class: `sticker ${extra}` }, emoji);

/* ---------- Sprache ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    const v = t(n.dataset.i18n);
    if (v.includes("<b>")) n.innerHTML = v; else n.textContent = v;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => (n.placeholder = t(n.dataset.i18nPh)));
  $("#langToggle").textContent = t("langBtn");
  renderSteckbrief();
  renderGallery();
  renderTop5();
  renderEntries();
}
$("#langToggle").addEventListener("click", () => {
  lang = lang === "de" ? "en" : "de";
  store.set("lang", lang);
  applyLang();
});

/* ---------- Theme ---------- */
$("#themeToggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  store.set("theme", next);
});

/* ---------- Steckbrief ---------- */
function renderSteckbrief() {
  const list = $("#steckbriefList");
  list.replaceChildren();
  for (const row of CONTENT.steckbrief) {
    const dd = el("dd", {}, pick(row.value));
    if (row.swatch) dd.append(el("span", { class: "swatch" }));
    list.append(el("div", { class: "sb-row" }, el("dt", {}, pick(row.label) + ":"), dd));
  }
  if (CONTENT.profilePhoto) {
    $("#profilePhoto").replaceChildren(el("img", { src: CONTENT.profilePhoto, alt: "Vivien" }));
  }
}

/* ---------- Museum ---------- */
function artFor(h) {
  return h.img ? el("img", { src: h.img, alt: pick(h.title), loading: "lazy" }) : sticker(h.emoji);
}
function renderGallery() {
  const g = $("#gallery");
  g.replaceChildren();
  CONTENT.hobbies.forEach((h, i) => {
    const tilt = ((i * 37) % 7) - 3; // leicht schief, aber stabil
    const btn = el("button", { class: "exhibit", style: `--tilt:${tilt}deg`, "aria-label": pick(h.title) },
      el("div", { class: "frame" }, el("div", { class: "canvas" }, artFor(h))),
      el("div", { class: "plaque" },
        el("b", {}, pick(h.title)),
        el("small", {}, `${t("museum.exhibit")} ${lang === "de" ? "Nr." : "No."} ${i + 1} · ${pick(h.year)}`)));
    btn.addEventListener("click", () => openLightbox(h));
    g.append(btn);
  });
}
function openLightbox(h) {
  $("#lbArt").replaceChildren(artFor(h));
  $("#lbTitle").textContent = pick(h.title);
  $("#lbText").textContent = pick(h.text);
  $("#lightbox").classList.add("open");
  $("#lightbox").setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  $("#lightbox").classList.remove("open");
  $("#lightbox").setAttribute("aria-hidden", "true");
}
$("#lbClose").addEventListener("click", closeLightbox);
$("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

/* ---------- Top 5 ---------- */
function renderTop5() {
  const tabs = $("#top5Tabs");
  tabs.replaceChildren();
  for (const [key, cat] of Object.entries(CONTENT.top5)) {
    const b = el("button", { class: "tab", role: "tab", "aria-selected": String(key === currentTab) }, pick(cat.tab));
    b.addEventListener("click", () => { currentTab = key; renderTop5(); });
    tabs.append(b);
  }
  const list = $("#top5List");
  list.replaceChildren();
  CONTENT.top5[currentTab].items.slice(0, 5).forEach((it, i) => {
    list.append(el("li", { class: "card", style: `animation-delay:${i * 70}ms` },
      el("div", { class: "rank" }, String(i + 1)),
      el("div", {},
        el("h3", {}, it.title, it.emoji ? sticker(it.emoji) : null),
        el("p", {}, el("span", { class: "why" }, t("top5.why") + " "), pick(it.why)))));
  });
}

/* ---------- Gästebuch ---------- */
const STICKERS = ["🐸", "🍑", "💖", "🌸", "⭐", "🦋", "🍓", "🌈", "☁️", "🧁"];
let chosenSticker = STICKERS[0];
let entries = [];
const useSupabase = Boolean(GUESTBOOK.supabaseUrl && GUESTBOOK.supabaseAnonKey);

function renderStickerOptions() {
  const box = $("#stickerOptions");
  box.replaceChildren();
  for (const s of STICKERS) {
    const b = el("button", { type: "button", "aria-pressed": String(s === chosenSticker), "aria-label": s }, s);
    b.addEventListener("click", () => { chosenSticker = s; renderStickerOptions(); });
    box.append(b);
  }
}

function sbHeaders() {
  return {
    apikey: GUESTBOOK.supabaseAnonKey,
    Authorization: `Bearer ${GUESTBOOK.supabaseAnonKey}`,
    "Content-Type": "application/json",
  };
}
async function loadEntries() {
  if (useSupabase) {
    $("#gbEntries").replaceChildren(el("p", { class: "gb-empty" }, t("gb.loading")));
    try {
      const r = await fetch(`${GUESTBOOK.supabaseUrl}/rest/v1/${GUESTBOOK.table}?select=*&order=created_at.desc&limit=200`, { headers: sbHeaders() });
      if (!r.ok) throw new Error(r.status);
      entries = await r.json();
    } catch (e) {
      console.warn("Gästebuch konnte nicht geladen werden", e);
      entries = [];
    }
  } else {
    try { entries = JSON.parse(store.get("guestbook") || "[]"); } catch { entries = []; }
    $("#gbNote").textContent = t("gb.local");
  }
  renderEntries();
}
async function saveEntry(entry) {
  if (useSupabase) {
    const r = await fetch(`${GUESTBOOK.supabaseUrl}/rest/v1/${GUESTBOOK.table}`, {
      method: "POST",
      headers: { ...sbHeaders(), Prefer: "return=representation" },
      body: JSON.stringify(entry),
    });
    if (!r.ok) throw new Error(r.status);
    const [saved] = await r.json();
    entries.unshift(saved || entry);
  } else {
    entries.unshift({ ...entry, created_at: new Date().toISOString() });
    store.set("guestbook", JSON.stringify(entries.slice(0, 100)));
  }
}
function renderEntries() {
  const box = $("#gbEntries");
  if (!box) return;
  box.replaceChildren();
  if (!entries.length) { box.append(el("p", { class: "gb-empty" }, t("gb.empty"))); return; }
  entries.forEach((e, i) => {
    const date = e.created_at ? new Date(e.created_at).toLocaleDateString(lang === "de" ? "de-DE" : "en-GB") : "";
    const tilt = ((i * 53) % 5) - 2;
    // textContent schützt vor eingeschleustem HTML
    box.append(el("article", { class: "note", style: `--tilt:${tilt}deg` },
      sticker(e.sticker || "🐸"),
      el("p", {}, String(e.message || "")),
      el("footer", {}, `– ${String(e.name || "?")}${date ? " · " + date : ""}`)));
  });
}
$("#gbForm").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const f = ev.target;
  const name = f.elements.name.value.trim().slice(0, 40);
  const message = f.elements.message.value.trim().slice(0, 400);
  if (!name || !message) return;
  const btn = f.querySelector("button[type=submit]");
  btn.disabled = true;
  try {
    await saveEntry({ name, message, sticker: chosenSticker });
    f.reset();
    $("#gbNote").textContent = t("gb.thanks");
    renderEntries();
    burst(btn, ["💖", "✨", chosenSticker, "🍑"]);
  } catch (e) {
    console.warn(e);
    $("#gbNote").textContent = t("gb.error");
  } finally {
    btn.disabled = false;
  }
});

/* ---------- Frosch ---------- */
const frog = $("#frog");
let frogTimer;
let lastLine = -1;
frog.addEventListener("click", () => {
  frog.classList.remove("jump");
  void frog.offsetWidth; // Animation neu starten
  frog.classList.add("jump", "happy", "talk");
  const lines = CONTENT.frogLines[lang];
  let i;
  do { i = Math.floor(Math.random() * lines.length); } while (i === lastLine && lines.length > 1);
  lastLine = i;
  $("#frogBubble").textContent = lines[i];
  burst(frog, ["💚", "✨", "⭐"]);
  clearTimeout(frogTimer);
  frogTimer = setTimeout(() => frog.classList.remove("happy", "talk"), 1800);
});
frog.addEventListener("animationend", () => frog.classList.remove("jump"));

// Frosch schaut der Maus hinterher
const pupils = $(".frog-pupils");
addEventListener("mousemove", (e) => {
  const r = frog.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2);
  const dy = e.clientY - (r.top + r.height / 3);
  const d = Math.hypot(dx, dy) || 1;
  pupils.style.transform = `translate(${(dx / d) * 2.5}px, ${(dy / d) * 2.5}px)`;
}, { passive: true });

/* ---------- Cookie-Gag ---------- */
const cookie = $("#cookie");
if (store.get("cookieGag") === "done") cookie.classList.add("hide");
$("#cookieOk").addEventListener("click", () => {
  cookie.classList.add("hide");
  store.set("cookieGag", "done");
});
$("#cookieYes").addEventListener("click", () => {
  const n = reduceMotion ? 8 : 40;
  for (let i = 0; i < n; i++) {
    const c = el("span", { class: "falling-cookie" }, "🍪");
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = 1.4 + Math.random() * 1.8 + "rem";
    c.style.setProperty("--spin", (Math.random() * 720 - 360) + "deg");
    c.style.animationDuration = 2 + Math.random() * 2.5 + "s";
    c.style.animationDelay = Math.random() * 1.2 + "s";
    document.body.append(c);
    c.addEventListener("animationend", () => c.remove());
  }
  cookie.classList.add("hide");
  store.set("cookieGag", "done");
});

/* ---------- kleine Emoji-Explosion ---------- */
function burst(target, emojis) {
  if (reduceMotion) return;
  const r = target.getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    const s = el("span", { class: "trail-star" }, emojis[i % emojis.length]);
    s.style.left = r.left + r.width / 2 + "px";
    s.style.top = r.top + r.height / 3 + "px";
    s.style.fontSize = "20px";
    s.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    s.style.setProperty("--dy", (Math.random() * -120 - 20) + "px");
    s.style.animationDuration = "1s";
    document.body.append(s);
    s.addEventListener("animationend", () => s.remove());
  }
}

/* ---------- Sternen-Spur am Mauszeiger ---------- */
if (!reduceMotion && matchMedia("(pointer: fine)").matches) {
  const colors = ["#a9c7ff", "#c8b5ff", "#ffb3d1", "#ffc3a6", "#ff9e7d"];
  const shapes = ["✦", "★", "✧", "⋆"];
  let last = 0;
  addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - last < 35) return;
    last = now;
    const s = el("span", { class: "trail-star" }, shapes[Math.floor(Math.random() * shapes.length)]);
    s.style.left = e.clientX + "px";
    s.style.top = e.clientY + "px";
    s.style.color = colors[Math.floor(Math.random() * colors.length)];
    s.style.fontSize = 10 + Math.random() * 10 + "px";
    s.style.setProperty("--dx", (Math.random() * 30 - 15) + "px");
    s.style.setProperty("--dy", (Math.random() * 30 + 5) + "px");
    document.body.append(s);
    s.addEventListener("animationend", () => s.remove());
  }, { passive: true });
}

/* ---------- Start ---------- */
$("#year").textContent = new Date().getFullYear();
renderStickerOptions();
applyLang();
loadEntries();
