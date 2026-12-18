/* Binaa Real Estate: built on the Serop Kizirian engine (media registry by id, blur-up images,
   lightbox, WhatsApp composer, floating WhatsApp, tab routing, site-visit booking, shortlist,
   land owners' form, Arabic and English with RTL, schematic map), with Binaa's own pieces:
   rotating campaign headlines, the blueprint-to-reality scroll paint, gable cards, the booking page.
   Everything that shows text is drawn by a render function so a language switch can redraw it. */
{
  const MEDIA = window.BN_MEDIA || {};
  const PROJECTS = window.BN_PROJECTS || [];
  const C = window.BN_CONTACT || {};
  const I18N = window.BN_I18N;
  const tr = (s) => I18N.tr(s);
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const elh = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; n.innerHTML = html; return n; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wa = (text, num) => "https://wa.me/" + (num || C.whatsapp) + "?text=" + encodeURIComponent(text);
  const bySlug = (s) => PROJECTS.find((p) => p.slug === s || (p.alias || []).includes(s)) || null;
  const img = (id) => (id && MEDIA[id]) || null;
  const REAL = PROJECTS.filter((p) => !p.sample);
  const MAIN = REAL[0] || PROJECTS[0];
  const STATUSES = [...new Set(PROJECTS.map((p) => p.status).filter(Boolean))];
  const GOALS = { live: "A home to live in", invest: "An investment" };
  const HELLO = "Hello, I'd like to know more about Binaa 46, 47.";

  /* ---------- Saved shortlist (this browser only) ---------- */
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem("bn-saved") || "[]")); } catch (e) {}
  const persist = () => { try { localStorage.setItem("bn-saved", JSON.stringify([...saved])); } catch (e) {} };
  function syncSaved() {
    $$("[data-saved-count]").forEach((n) => (n.textContent = String(saved.size)));
    $$(".saved-link").forEach((a) => a.classList.toggle("has", saved.size > 0));
    $$("[data-heart]").forEach((b) => {
      const on = saved.has(b.dataset.heart);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", tr(on ? "Remove" : "Save") + " " + tr((bySlug(b.dataset.heart) || {}).title || ""));
    });
  }
  function heart(slug) {
    const b = el("button", "heart"); b.type = "button"; b.dataset.heart = slug;
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.1A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1Z"/></svg>';
    return b;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-heart]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const s = b.dataset.heart;
    saved.has(s) ? saved.delete(s) : saved.add(s);
    persist(); syncSaved();
    if (!$("#view-projects").hidden) renderRows();
  });

  /* ---------- Images ---------- */
  const warmed = new Set();
  function warm(src) { if (!src || warmed.has(src)) return; warmed.add(src); const i = new Image(); i.decoding = "async"; i.src = src; }
  function blurUp(host, im, m) {
    if (m.lqip) host.style.backgroundImage = 'url("' + m.lqip + '")';
    host.classList.add("blur-up");
    const done = () => host.classList.add("is-loaded");
    if (im.complete && im.naturalWidth) done(); else { im.addEventListener("load", done); im.addEventListener("error", done); }
  }
  // Fill a frame with a registered image, or the line elevation when there is none.
  function fill(host, id, opts) {
    opts = opts || {};
    const ph = el("div", "ph");
    ph.innerHTML = '<svg aria-hidden="true"><use href="#elevation"/></svg><span>' + esc(tr("Photos coming soon")) + "</span>";
    host.appendChild(ph);
    const m = img(id);
    if (!m) { host.classList.add("is-empty"); return host; }
    const node = document.createElement("img");
    node.src = opts.full ? m.src : (m.thumb || m.src);
    node.alt = opts.decorative ? "" : tr(m.alt || "");
    node.decoding = "async";
    node.loading = opts.eager ? "eager" : "lazy";
    if (opts.eager) node.setAttribute("fetchpriority", "high");
    node.width = m.width; node.height = m.height;
    if (m.focal) node.style.objectPosition = m.focal;
    blurUp(host, node, m);
    node.addEventListener("error", () => { node.remove(); host.classList.add("is-empty"); });
    host.prepend(node);
    return host;
  }
  const frame = (id, opts) => fill(el("div", "frame"), id, opts);
  $$("[data-img]").forEach((f) => fill(f, f.dataset.img, { eager: f.hasAttribute("data-eager"), full: true, decorative: true }));

  /* ---------- Contact details ---------- */
  async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); btn.textContent = tr("Copied"); }
    catch (e) {
      const t = btn.closest("li") && $(".num", btn.closest("li"));
      if (t) { const r = document.createRange(); r.selectNodeContents(t); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      btn.textContent = tr("Selected");
    }
    setTimeout(() => (btn.textContent = tr("Copy")), 1600);
  }
  function mapLink(href, cls) { const a = el("a", cls || "link", tr("Open in Maps")); a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; }
  function renderContact() {
    $$("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
    $$("[data-ig]").forEach((a) => { a.href = "https://instagram.com/" + C.instagram; a.textContent = "@" + C.instagram; });
    $$("[data-wa-general]").forEach((a) => (a.href = wa(tr(HELLO))));
    const phones = $("[data-phones]"); phones.replaceChildren();
    (C.phones || []).forEach((p) => {
      const li = el("li");
      const box = el("div", "num-box");
      const num = el("span", "num", p.display); num.dir = "ltr";
      box.append(num, el("small", "", tr(p.kind)));
      li.appendChild(box);
      const mini = el("div", "mini");
      if (p.wa) { const w = el("a", "", tr("WhatsApp")); w.href = wa(tr(HELLO), p.wa); w.target = "_blank"; w.rel = "noopener"; mini.appendChild(w); }
      const t = el("a", "", tr("Call")); t.href = "tel:" + p.tel; mini.appendChild(t);
      const c = el("button", "", tr("Copy")); c.type = "button"; c.addEventListener("click", () => copy(p.display, c));
      mini.appendChild(c); li.appendChild(mini); phones.appendChild(li);
    });
    const places = $("[data-office-list]"); places.replaceChildren();
    (C.places || []).forEach((o) => {
      const li = el("li"); const d = el("div");
      d.appendChild(el("strong", "", tr(o.name))); d.appendChild(el("span", "", tr(o.place)));
      li.appendChild(d); if (o.map) li.appendChild(mapLink(o.map)); places.appendChild(li);
    });
    const foot = $("[data-foot-contact]"); foot.replaceChildren();
    (C.phones || []).forEach((p) => {
      const a = el("a", "", p.display); a.dir = "ltr";
      if (p.wa) { a.href = wa(tr(HELLO), p.wa); a.target = "_blank"; a.rel = "noopener"; } else a.href = "tel:" + p.tel;
      foot.appendChild(a);
    });
    const ig = el("a", "", "@" + C.instagram); ig.dir = "ltr"; ig.href = "https://instagram.com/" + C.instagram; ig.target = "_blank"; ig.rel = "noopener";
    foot.append(ig, el("span", "", tr("Saida, South Lebanon")));
  }

  /* ---------- Project cards + rows ---------- */
  function badge(p) {
    const b = el("span", "badge" + (p.sample ? " is-sample" : ""), tr(p.status));
    if (p.sample) b.textContent = tr("Sample") + " · " + tr(p.status);
    return b;
  }
  function chips(p) { const ul = el("ul", "chips"); (p.chips || []).forEach((t) => ul.appendChild(el("li", "", tr(t)))); return ul; }
  function feature(p) {
    const c = el("article", "feature rv" + (p.sample ? " is-sample" : ""));
    const a = el("a", "feature-link"); a.href = "#" + p.slug; a.dataset.go = p.slug;
    const media = el("div", "feature-media");
    media.appendChild(frame(p.coverId));
    media.insertAdjacentHTML("beforeend", '<svg class="feature-roof" viewBox="0 0 400 92" aria-hidden="true"><path d="M0 91 L200 1 L400 91" fill="none" stroke="currentColor" stroke-width="1.6" pathLength="1"/></svg>');
    a.appendChild(media);
    const copy = el("div", "feature-copy");
    copy.append(badge(p), el("p", "eyebrow", tr(p.location)), el("h3", "display", tr(p.title)), el("p", "feature-sum", tr(p.summary)), chips(p), el("span", "more", tr("View project")));
    a.appendChild(copy);
    c.append(a, heart(p.slug));
    return c;
  }
  function renderCards() { $("[data-cards]").replaceChildren(...PROJECTS.map(feature)); reveal($("[data-cards]")); }

  function row(p) {
    const r = el("article", "row rv" + (p.sample ? " is-sample" : ""));
    const media = el("div", "row-media");
    const link = el("a", ""); link.href = "#" + p.slug; link.dataset.go = p.slug; link.setAttribute("aria-label", tr("View project") + ": " + tr(p.title));
    link.appendChild(frame(p.rowId || p.coverId));
    media.append(link, heart(p.slug));
    const copyBox = el("div", "row-copy");
    copyBox.append(badge(p), el("p", "eyebrow", tr(p.location)), el("h2", "display l", tr(p.title)));
    if (p.tagline) copyBox.appendChild(el("p", "row-tagline", tr(p.tagline)));
    copyBox.appendChild(el("p", "", tr(p.summary)));
    copyBox.appendChild(chips(p));
    const act = el("div", "actions");
    const v = el("a", "btn", tr("View project")); v.href = "#" + p.slug; v.dataset.go = p.slug;
    act.appendChild(v);
    if (!p.sample) { const b = el("button", "btn line", tr("Book a site visit")); b.type = "button"; b.dataset.visit = p.slug; act.appendChild(b); }
    copyBox.appendChild(act);
    r.append(media, copyBox);
    return r;
  }

  /* ---------- Projects filters (status + saved) ---------- */
  const filter = { status: "all", saved: false };
  function chip(label, on, fn) { const b = el("button", "chip", label); b.type = "button"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.addEventListener("click", fn); return b; }
  function renderRows() {
    $("[data-filters]").replaceChildren(
      chip(tr("All projects"), filter.status === "all" && !filter.saved, () => { filter.status = "all"; filter.saved = false; renderRows(); }),
      ...STATUSES.map((s) => chip(tr(s), filter.status === s && !filter.saved, () => { filter.status = s; filter.saved = false; renderRows(); })),
      chip(tr("Saved") + " (" + saved.size + ")", filter.saved, () => { filter.saved = true; renderRows(); })
    );
    const rows = $("[data-rows]");
    const list = PROJECTS.filter((p) => (filter.saved ? saved.has(p.slug) : filter.status === "all" || p.status === filter.status));
    rows.replaceChildren(...list.map(row)); reveal(rows);
    if (!list.length) {
      const e = el("div", "empty");
      e.appendChild(el("h2", "display m", tr(filter.saved ? "No saved projects yet" : "Nothing here yet")));
      e.appendChild(el("p", "", tr(filter.saved ? "Tap the heart on any project to keep it on your shortlist." : "Tell us what you're looking for and we'll call you with options.")));
      const all = el("button", "btn", tr("See all projects")); all.type = "button";
      all.addEventListener("click", () => { filter.status = "all"; filter.saved = false; renderRows(); });
      e.appendChild(all);
      rows.appendChild(e);
    }
    syncSaved();
  }

  /* ---------- Quick enquiry bar (home) ---------- */
  const finder = $("[data-finder]");
  const TYPES = { "3": "3 bedrooms", "3m": "3 bedrooms + maid's room" };
  const TYPE_EN = { "3": "3-bedroom", "3m": "3-bedroom + maid's room" };
  const ASKS = { price: "the price list", plans: "the floor plans", visit: "a site visit" };
  function syncFinder() {
    const F = finder.elements;
    const text = I18N.lang === "ar"
      ? "مرحبًا، أنا مهتم بشقة " + tr(TYPES[F.type.value]) + " في مشروع بناء 46، 47 (مجدليون). أرغب في " + tr(ASKS[F.ask.value]) + "."
      : "Hello, I'm interested in a " + TYPE_EN[F.type.value] + " apartment at Binaa 46, 47 (Majdelyoun). I'd like " + ASKS[F.ask.value] + ".";
    $("[data-finder-send]").href = wa(text);
  }
  finder.addEventListener("change", syncFinder);
  finder.addEventListener("submit", (e) => { e.preventDefault(); $("[data-finder-send]").click(); });

  /* ---------- Forms: site visit, land owners ---------- */
  const DAYS = ["Weekday", "Saturday"];
  const TIMES = ["Morning", "Afternoon"];
  function pills(name, list, key) {
    return '<div class="pills">' + list.map((t, i) =>
      '<label><input type="radio" name="' + name + '" id="' + key + "-" + name + "-" + i + '" value="' + t + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(tr(t)) + "</span></label>").join("") + "</div>";
  }
  function missingMsg(miss) {
    const list = miss.map(tr).join(I18N.lang === "ar" ? " و" : " and ");
    return I18N.lang === "ar" ? "أضف " + list + " لإرسال الطلب." : "Add " + list + " to send the request.";
  }
  function guard(f, send, msg, extra, okText) {
    send.addEventListener("click", (e) => {
      const F = f.elements, miss = [];
      if (!F.fullname.value.trim()) miss.push("your name");
      if (F.phone.value.replace(/\D/g, "").length < 7) miss.push("a phone number we can reach");
      (extra || []).forEach(([n, label]) => { if (!F[n].value.trim()) miss.push(label); });
      if (miss.length) { e.preventDefault(); msg.textContent = missingMsg(miss); return; }
      msg.textContent = tr(okText);
    });
    f.addEventListener("submit", (e) => { e.preventDefault(); send.click(); });
  }
  const line = (k, v) => tr(k) + ": " + v;
  function visitForm(key) {
    const f = el("form", "form"); f.noValidate = true;
    f.innerHTML =
      '<div class="two">' +
        '<div class="field"><label for="' + key + '-name">' + esc(tr("Full name")) + '</label><input id="' + key + '-name" name="fullname" autocomplete="name"></div>' +
        '<div class="field"><label for="' + key + '-phone">' + esc(tr("Phone number")) + '</label><input id="' + key + '-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+961" dir="ltr"></div>' +
      "</div>" +
      '<div class="two">' +
        '<div class="field"><label for="' + key + '-goal">' + esc(tr("I'm looking for")) + '</label><select id="' + key + '-goal" name="goal">' +
          Object.entries(GOALS).map(([v, t]) => '<option value="' + v + '">' + esc(tr(t)) + "</option>").join("") + "</select></div>" +
        '<div class="field"><label for="' + key + '-project">' + esc(tr("Project")) + '</label><select id="' + key + '-project" name="project">' +
          REAL.map((p) => '<option value="' + p.slug + '">' + esc(tr(p.title)) + "</option>").join("") + '<option value="">' + esc(tr("Not sure yet")) + "</option></select></div>" +
      "</div>" +
      '<div class="two"><fieldset class="field"><legend>' + esc(tr("Preferred day")) + "</legend>" + pills("day", DAYS, key) + "</fieldset>" +
      '<fieldset class="field"><legend>' + esc(tr("Preferred time")) + "</legend>" + pills("time", TIMES, key) + "</fieldset></div>" +
      '<p class="form-msg" role="status"></p>' +
      '<a class="btn light" target="_blank" rel="noopener">' + esc(tr("Send request on WhatsApp")) + "</a>";
    const F = f.elements, send = $("a.btn", f), msg = $(".form-msg", f);
    const text = () => {
      const p = bySlug(F.project.value);
      return [tr("Hello, I'd like to book a site visit."), "",
        line("Name", F.fullname.value.trim()),
        line("Phone", F.phone.value.trim()),
        line("Looking for", tr(GOALS[F.goal.value])),
        line("Project", p ? tr(p.title) : tr("Not sure yet")),
        line("Preferred day", tr(f.querySelector("input[name=day]:checked").value)),
        line("Preferred time", tr(f.querySelector("input[name=time]:checked").value))].join("\n");
    };
    const sync = () => (send.href = wa(text()));
    f.addEventListener("input", sync); f.addEventListener("change", sync); sync();
    guard(f, send, msg, [], "WhatsApp opens with your request filled in. Press send there to confirm.");
    f.preselect = (slug) => { const p = bySlug(slug); F.project.value = p && !p.sample ? p.slug : (slug === "" ? "" : MAIN.slug); msg.textContent = ""; sync(); };
    return f;
  }
  function landForm() {
    const f = el("form", "form"); f.noValidate = true;
    f.innerHTML =
      '<div class="two">' +
        '<div class="field"><label for="land-name">' + esc(tr("Full name")) + '</label><input id="land-name" name="fullname" autocomplete="name"></div>' +
        '<div class="field"><label for="land-phone">' + esc(tr("Phone number")) + '</label><input id="land-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+961" dir="ltr"></div>' +
      "</div>" +
      '<div class="two">' +
        '<div class="field"><label for="land-where">' + esc(tr("Land location")) + '</label><input id="land-where" name="where" placeholder="' + esc(tr("Town or area")) + '"></div>' +
        '<div class="field"><label for="land-size">' + esc(tr("Plot size")) + '</label><input id="land-size" name="size" inputmode="numeric" placeholder="m²"></div>' +
      "</div>" +
      '<p class="form-msg" role="status"></p>' +
      '<a class="btn light" target="_blank" rel="noopener">' + esc(tr("Send details on WhatsApp")) + "</a>";
    const F = f.elements, send = $("a.btn", f), msg = $(".form-msg", f);
    const text = () => {
      const size = F.size.value.trim().replace(/\s*m²?\s*$/i, "");
      return [tr("Hello, I own land and I'd like to talk about developing it with Binaa."), "",
        line("Name", F.fullname.value.trim()),
        line("Phone", F.phone.value.trim()),
        line("Location", F.where.value.trim()),
        line("Plot size", size ? size + " m²" : tr("Not given"))].join("\n");
    };
    const sync = () => (send.href = wa(text()));
    f.addEventListener("input", sync); f.addEventListener("change", sync); sync();
    guard(f, send, msg, [["where", "where the land is"]], "WhatsApp opens with your land details filled in. Press send there and we'll call you.");
    return f;
  }
  const sheet = $("#visitSheet");
  let sheetForm = null;
  function renderForms() {
    $('[data-form-slot="contact"]').replaceChildren(visitForm("contact"));
    sheetForm = visitForm("sheet");
    $('[data-form-slot="sheet"]').replaceChildren(sheetForm);
    $("[data-land-slot]").replaceChildren(landForm());
  }
  function openVisit(slug) {
    sheetForm.preselect(slug || MAIN.slug);
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
    setTimeout(() => sheetForm.elements.fullname.focus(), 30);
  }
  const closeVisit = () => (sheet.close ? sheet.close() : sheet.removeAttribute("open"));
  $("[data-close]", sheet).addEventListener("click", closeVisit);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeVisit(); });
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-visit]"); if (t) openVisit(t.dataset.visit || ""); });

  /* ---------- Booking page ---------- */
  const STUDIO = {
    type: [{ v: "3", l: "3 bedrooms" }, { v: "3m", l: "3 bedrooms + maid's room" }],
    floor: [{ v: "any", l: "No preference", f: [] }, { v: "lower", l: "Lower floors", f: [0, 1] }, { v: "middle", l: "Middle floors", f: [2] }, { v: "upper", l: "Upper floors", f: [3, 4] }],
    purpose: [{ v: "live", l: "To live in" }, { v: "invest", l: "To invest" }],
    extras: [{ v: "price", l: "Price list" }, { v: "plans", l: "Floor plans" }, { v: "payment", l: "Payment options" }, { v: "visit", l: "A site visit" }]
  };
  const pick = { type: "3", floor: "any", purpose: "live", extras: ["price"] };
  try { Object.assign(pick, JSON.parse(localStorage.getItem("bn-booking") || "{}")); } catch (e) {}
  const opt = (group) => STUDIO[group].find((o) => o.v === pick[group]) || STUDIO[group][0];

  // Illustration only: a gabled building whose floors light up with the preferred level.
  function buildingSVG() {
    const win = (x, y, w, h) => '<rect class="win" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>';
    let floors = "";
    for (let i = 0; i < 4; i++) {
      const y = 360 - 56 * (i + 1);
      const left = '<rect class="band" x="120" y="' + y + '" width="240" height="56"/>' + [140, 196, 252, 308].map((x) => win(x, y + 12, 34, 44)).join("");
      const right = '<rect class="band" x="360" y="' + y + '" width="180" height="56"/>' + [380, 434, 488].map((x) => win(x, y + 12, 32, 44)).join("");
      floors += '<g class="fl" data-fl="' + i + '">' + left + (i < 3 ? right : "") + "</g>";
    }
    const attic = '<g class="fl" data-fl="4"><path class="band" d="M120 136 L240 60 L360 136 Z"/><path class="band" d="M360 192 L450 132 L540 192 Z"/>' +
      '<path class="win" d="M196 124 L240 96 L284 124 Z"/><path class="win" d="M422 182 L450 163 L478 182 Z"/></g>';
    return '<svg viewBox="0 0 640 420" role="img" aria-label="">' +
      '<path class="hill" d="M0 330 Q150 280 300 318 T640 300 V420 H0 Z"/>' +
      '<rect class="ground" x="0" y="360" width="640" height="60"/>' +
      floors + attic +
      '<g class="ink"><path d="M120 360 V136 L240 60 L360 136 V360"/><path d="M360 360 V192 L450 132 L540 192 V360"/>' +
      '<path d="M108 144 L240 46 L372 144"/><path d="M360 200 L450 118 L552 200"/>' +
      '<path d="M120 304 H540 M120 248 H540 M120 192 H540 M120 136 H360"/><path d="M40 360 H600"/></g>' +
      '<g class="tree"><circle cx="76" cy="318" r="26"/><path d="M76 344 V360"/><circle cx="584" cy="326" r="20"/><path d="M584 346 V360"/></g>' +
      "</svg>";
  }
  function studioBrief() {
    const ex = pick.extras.length ? pick.extras.map((v) => tr(STUDIO.extras.find((o) => o.v === v).l)).join(I18N.lang === "ar" ? "، " : ", ") : tr("Nothing yet");
    const F = $("[data-studio]").elements;
    return [tr("Hello, I'd like to book an apartment at Binaa 46, 47 (Majdelyoun)."), "",
      line("Name", F.fullname.value.trim()),
      line("Phone", F.phone.value.trim()), "",
      line("Apartment", tr(opt("type").l)),
      line("Floor", tr(opt("floor").l)),
      line("Purpose", tr(opt("purpose").l)),
      line("Please send me", ex)].join("\n");
  }
  function syncStudio() {
    const on = opt("floor").f;
    $$(".fl", $("[data-preview]")).forEach((g) => g.classList.toggle("on", on.includes(+g.dataset.fl)));
    $("[data-preview]").classList.toggle("is-any", !on.length);
    ["type", "floor", "purpose"].forEach((g) => { const l = $('[data-pick-label="' + g + '"]'); if (l) l.textContent = tr(opt(g).l); });
    $("[data-studio-send]").href = wa(studioBrief());
    try { localStorage.setItem("bn-booking", JSON.stringify(pick)); } catch (e) {}
  }
  function renderStudio() {
    if (!$("[data-preview] svg")) $("[data-preview]").innerHTML = buildingSVG();
    Object.keys(STUDIO).forEach((g) => {
      const multi = g === "extras";
      $('[data-opts="' + g + '"]').innerHTML = STUDIO[g].map((o, i) => {
        const on = multi ? pick.extras.includes(o.v) : pick[g] === o.v;
        return '<label class="opt-item"><input type="' + (multi ? "checkbox" : "radio") + '" name="' + g + '" id="st-' + g + "-" + i + '" value="' + o.v + '"' + (on ? " checked" : "") + ">" +
          '<span class="opt-chip">' + esc(tr(o.l)) + "</span></label>";
      }).join("");
    });
    syncStudio();
  }
  const studio = $("[data-studio]");
  studio.addEventListener("change", (e) => {
    const t = e.target; if (!t.name || !STUDIO[t.name]) { syncStudio(); return; }
    if (t.name === "extras") pick.extras = $$('input[name="extras"]:checked', studio).map((i) => i.value);
    else pick[t.name] = t.value;
    syncStudio();
  });
  studio.addEventListener("input", (e) => { if (e.target.name === "fullname" || e.target.name === "phone") $("[data-studio-send]").href = wa(studioBrief()); });
  guard(studio, $("[data-studio-send]"), $(".brief .form-msg"), [], "WhatsApp opens with your booking request filled in. Press send there and our team will call you.");

  /* ---------- Map (schematic, approximate) ---------- */
  const MAP = { w: 520, h: 540, lon0: 35.33, lon1: 35.45, lat0: 33.51, lat1: 33.614 };
  const px = ([lat, lon]) => [((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * MAP.w, ((MAP.lat1 - lat) / (MAP.lat1 - MAP.lat0)) * MAP.h];
  const COAST = [[33.62, 35.403], [33.6, 35.39], [33.582, 35.38], [33.567, 35.3695], [33.553, 35.366], [33.53, 35.358], [33.505, 35.347]];
  function mapSVG() {
    const pts = COAST.map(px);
    const coast = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const sea = coast + " L0 " + MAP.h + " L0 0 Z";
    const ridges = [90, 190, 300].map((d, k) => '<path d="' + pts.map((p, i) => (i ? "L" : "M") + (p[0] + d + (i % 2) * 16).toFixed(1) + " " + p[1].toFixed(1)).join(" ") + '" fill="none" stroke="#7e1630" stroke-opacity="' + (0.16 - k * 0.04) + '" stroke-width="1.2"/>').join("");
    const pins = PROJECTS.filter((p) => p.pin).map((p) => {
      const [x, y] = px(p.pin);
      return '<a href="#' + p.slug + '" data-go="' + p.slug + '" class="pin">' +
        '<circle class="pulse" cx="' + x + '" cy="' + y + '" r="12"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="12" fill="#7e1630" stroke="#fff" stroke-width="3"/>' +
        '<path d="M' + (x - 5) + " " + (y + 3) + " V" + (y - 1) + " L" + x + " " + (y - 5.5) + " L" + (x + 5) + " " + (y - 1) + " V" + (y + 3) + ' Z" fill="#fff"/>' +
        '<text x="' + (x + 20) + '" y="' + (y - 2) + '" class="pin-label">' + esc(tr(p.title)) + "</text>" +
        '<text x="' + (x + 20) + '" y="' + (y + 17) + '" class="pin-sub">' + esc(tr(p.region)) + "</text></a>";
    }).join("");
    const [sx, sy] = px(C.city.pin);
    return '<svg viewBox="0 0 ' + MAP.w + " " + MAP.h + '" direction="ltr" role="img" aria-label="' + esc(tr("Where we build")) + '">' +
      '<rect width="' + MAP.w + '" height="' + MAP.h + '" fill="#f6f2f0"/>' + ridges +
      '<path d="' + sea + '" fill="#5a0d1f"/>' +
      '<path d="' + coast + '" fill="none" stroke="#fff" stroke-width="2"/>' +
      '<text x="38" y="330" class="sea-name" transform="rotate(-70 38 330)">' + esc(tr("Mediterranean")) + "</text>" +
      '<rect x="' + (sx - 5) + '" y="' + (sy - 5) + '" width="10" height="10" fill="#fff" stroke="#5a0d1f" stroke-width="2"/>' +
      '<text x="' + (sx - 16) + '" y="' + (sy + 6) + '" text-anchor="end" class="sea-label">' + esc(tr("Saida")) + "</text>" +
      pins + "</svg>";
  }
  function renderMap() {
    $("[data-map]").innerHTML = mapSVG();
    const legend = $("[data-map-legend]"); legend.replaceChildren();
    PROJECTS.filter((p) => p.pin).forEach((p) => {
      const li = el("li"); const a = el("a", "", tr(p.title) + ", " + tr(p.region)); a.href = "#" + p.slug; a.dataset.go = p.slug;
      li.appendChild(el("i", "key")); li.appendChild(a);
      if (p.map) li.appendChild(mapLink(p.map, "small-link"));
      legend.appendChild(li);
    });
    const li = el("li", "is-office"); li.append(el("i", "key"), el("span", "", tr("Saida")));
    legend.appendChild(li);
  }

  /* ---------- Project page: banner, figures, section nav, overview, apartments, location ---------- */
  const pHero = $("[data-p-hero]"), pStats = $("[data-p-stats]"), pNav = $("[data-p-nav]"), pBody = $("[data-p-body]");
  let shots = [];
  function secHead(kicker, titleHtml) {
    const h = el("div", "sec-head rv");
    h.append(el("p", "eyebrow", tr(kicker)), elh("h2", "display l", tr(titleHtml)));
    return h;
  }
  function zoomable(m, title, cls) {
    const b = el("button", cls); b.type = "button"; b.setAttribute("aria-label", tr("Tap to enlarge") + ": " + tr(m.alt || ""));
    const im = document.createElement("img"); im.src = m.thumb || m.src; im.alt = tr(m.alt || ""); im.width = m.width; im.height = m.height; im.loading = "lazy"; im.decoding = "async";
    blurUp(b, im, m);
    b.append(im, el("span", "zoom-hint", tr("Tap to enlarge")));
    b.addEventListener("click", () => openLb(0, title, [m]));
    return b;
  }
  function renderProject(p) {
    const title = tr(p.title);

    // Banner
    pHero.replaceChildren();
    const inner = el("div", "shell p-hero-inner");
    const copy = el("div", "p-hero-copy");
    const back = el("a", "back"); back.href = "#projects"; back.dataset.go = "projects";
    back.innerHTML = '<span aria-hidden="true">←</span> ' + esc(tr("All projects"));
    copy.append(back, badge(p), el("p", "eyebrow", tr(p.location)), el("h1", "display xxl", title));
    copy.insertAdjacentHTML("beforeend", '<svg class="roofline" aria-hidden="true"><use href="#roofline"/></svg>');
    copy.appendChild(el("p", "p-tagline", tr(p.tagline || p.summary)));
    const act = el("div", "actions");
    if (!p.sample) {
      const b = el("a", "btn light", tr("Book this project")); b.href = "#book"; b.dataset.go = "book";
      const v = el("button", "btn line-light", tr("Book a site visit")); v.type = "button"; v.dataset.visit = p.slug;
      act.append(b, v);
    } else {
      const w = el("a", "btn line-light", tr("Ask on WhatsApp")); w.target = "_blank"; w.rel = "noopener"; w.href = wa(tr(HELLO));
      act.appendChild(w);
    }
    copy.appendChild(act);
    const media = el("div", "p-hero-media");
    media.appendChild(frame(p.heroId || p.coverId, { eager: true, full: true, decorative: true })).classList.add("gable");
    inner.append(copy, media);
    pHero.append(inner, heart(p.slug));

    // Figures
    const sg = el("div", "shell p-stats-grid");
    (p.stats || []).forEach(([v, l]) => { const d = el("div", "rv"); const s = el("strong", "", tr(v)); s.dir = "auto"; d.append(s, el("span", "", tr(l))); sg.appendChild(d); });
    pStats.replaceChildren(sg); pStats.hidden = !(p.stats || []).length;

    pBody.replaceChildren();

    // Overview
    const ov = el("section", "shell band p-overview"); ov.id = "sec-overview";
    const prose = el("div", "p-prose rv");
    prose.append(el("p", "eyebrow", tr(p.type)), elh("h2", "display l", tr("The <b>project</b>")));
    (p.description || [p.summary]).forEach((t) => prose.appendChild(el("p", "", tr(t))));
    const side = el("div", "p-facts rv");
    if ((p.facts || []).length) {
      const dl = el("dl", "facts-list");
      p.facts.forEach(([k, v]) => { const d = el("div"); d.append(el("dt", "", tr(k)), el("dd", "", tr(v))); dl.appendChild(d); });
      side.appendChild(dl);
    }
    if ((p.highlights || []).length) {
      const hl = el("ul", "ticks");
      p.highlights.forEach((t) => hl.appendChild(el("li", "", tr(t))));
      side.appendChild(hl);
    }
    if (p.sample) side.appendChild(el("p", "note", tr("This is a sample entry. It shows how a project page looks once its details are added.")));
    ov.append(prose, side);
    pBody.appendChild(ov);

    // Apartments: the render on one side, the apartment types on the other
    const secs = [["sec-overview", "Overview"]];
    if ((p.types || []).length) {
      const ap = el("section", "p-types"); ap.id = "sec-types";
      const sh = el("div", "shell band");
      sh.appendChild(secHead("Apartments", "Two layouts, <b>one address</b>"));
      const grid = el("div", "types-grid");
      const m = img(p.renderId || p.coverId);
      if (m) { const fig = el("div", "types-media rv"); fig.append(zoomable(m, title, "render"), el("p", "fine-note", tr("Project render. Final details are confirmed with you by our team."))); grid.appendChild(fig); }
      const list = el("div", "types");
      p.types.forEach((t) => {
        const c = el("article", "type rv");
        c.append(el("p", "eyebrow", tr(t.kicker)), el("h3", "display m", tr(t.name)), el("p", "", tr(t.text)));
        const ul = el("ul", "rooms"); (t.rooms || []).forEach((r) => ul.appendChild(el("li", "", tr(r)))); c.appendChild(ul);
        const a = el("a", "link", tr("Ask for the floor plan")); a.target = "_blank"; a.rel = "noopener";
        a.href = wa(I18N.lang === "ar" ? "مرحبًا، أود الحصول على مخطط شقة " + tr(t.name) + " في " + title + "." : "Hello, I'd like the floor plan for the " + t.name + " layout at " + p.title + ".");
        c.appendChild(a);
        list.appendChild(c);
      });
      const price = el("div", "type-price rv");
      const ps = el("strong", "", p.priceFrom); ps.dir = "ltr";
      price.append(el("span", "", tr("Starting from")), ps);
      const bk = el("a", "btn", tr("Start your booking")); bk.href = "#book"; bk.dataset.go = "book"; price.appendChild(bk);
      list.appendChild(price);
      grid.appendChild(list); sh.appendChild(grid); ap.appendChild(sh); pBody.appendChild(ap);
      secs.push(["sec-types", "Apartments"]);
    }

    // Location
    if (p.site) {
      const ss = el("section", "p-site"); ss.id = "sec-site";
      const sh = el("div", "shell band site-grid");
      const sm = el("div", "site-media rv"); sm.innerHTML = mapSVG();
      const sc = el("div", "site-copy rv");
      sc.append(el("p", "eyebrow", tr("Location")), el("h2", "display l", tr(p.site.title)), el("p", "", tr(p.site.text)));
      const ul = el("ul", "ticks"); (p.site.points || []).forEach((t) => ul.appendChild(el("li", "", tr(t)))); sc.appendChild(ul);
      const act2 = el("div", "actions");
      const vb = el("button", "btn light", tr("Book a site visit")); vb.type = "button"; vb.dataset.visit = p.slug;
      act2.appendChild(vb);
      if (p.map) { const g = mapLink(p.map, "btn line-light"); g.textContent = tr("Open in Google Maps"); act2.appendChild(g); }
      sc.appendChild(act2);
      sh.append(sm, sc); ss.appendChild(sh); pBody.appendChild(ss);
      secs.push(["sec-site", "Location"]);
    }

    // Section nav
    pNav.replaceChildren(...secs.map(([id, label]) => {
      const x = el("button", "p-nav-link", tr(label)); x.type = "button"; x.dataset.sec = id;
      x.addEventListener("click", () => document.getElementById(id).scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" }));
      return x;
    }));
    if (!p.sample) { const nv = el("button", "btn small", tr("Book a site visit")); nv.type = "button"; nv.dataset.visit = p.slug; pNav.appendChild(nv); }
    pNav.parentElement.hidden = secs.length < 2;
    spy();

    const others = PROJECTS.filter((o) => o.slug !== p.slug).slice(0, 2);
    $("[data-more]").replaceChildren(...others.map(feature));
    $("[data-more-wrap]").hidden = !others.length;
    reveal($("#view-project"));
    syncSaved();
  }
  // Highlight the section being read in the project nav
  function spy() {
    if ($("#view-project").hidden) return;
    const links = $$(".p-nav-link", pNav); if (!links.length) return;
    const line = window.innerHeight * 0.42;
    let on = links[0];
    links.forEach((l) => { const s = document.getElementById(l.dataset.sec); if (s && s.getBoundingClientRect().top <= line) on = l; });
    links.forEach((l) => l.classList.toggle("on", l === on));
  }
  window.addEventListener("scroll", spy, { passive: true });

  /* ---------- Lightbox ---------- */
  const lb = $(".lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
  let lbI = 0, lbTitle = "", lastFocus = null;
  function show() {
    const m = shots[lbI];
    lbImg.src = m.thumb || m.src; lbImg.alt = tr(m.alt || "");
    if (m.thumb) { const full = new Image(); full.onload = () => { if (shots[lbI] === m) lbImg.src = m.src; }; full.src = m.src; }
    lbCap.textContent = lbTitle + (m.cap ? " · " + tr(m.cap) : "") + (shots.length > 1 ? "   " + (lbI + 1) + " / " + shots.length : "");
    lb.classList.toggle("is-single", shots.length < 2);
  }
  function openLb(i, title, list) { if (list) shots = list; if (!shots.length) return; lastFocus = document.activeElement; lbI = i; lbTitle = title; show(); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); $("[data-lb-close]", lb).focus(); }
  function closeLb() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); if (lastFocus) lastFocus.focus(); }
  const step = (d) => { lbI = (lbI + d + shots.length) % shots.length; show(); };
  $("[data-lb-close]", lb).addEventListener("click", closeLb);
  $("[data-lb-prev]", lb).addEventListener("click", () => step(-1));
  $("[data-lb-next]", lb).addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1);
  });

  /* ---------- Tabs: bare #tokens ---------- */
  const VIEWS = { home: "Binaa Real Estate", projects: "Projects", about: "About us", contact: "Contact us", book: "Booking" };
  let current = "home";
  function route(token, keepScroll) {
    token = (token || "").replace(/^#/, "") || "home";
    current = token;
    const p = bySlug(token);
    if (token === "saved") filter.saved = true;
    const view = p ? "project" : token === "saved" ? "projects" : token === "sell" ? "home" : (VIEWS[token] ? token : "home");
    $$(".view").forEach((v) => (v.hidden = v.id !== "view-" + view));
    const tab = p ? "projects" : view;
    $$("[data-tab]").forEach((a) => (a.dataset.tab === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    if (p) renderProject(p);
    if (view === "projects") renderRows();
    const name = tr("Binaa Real Estate");
    document.title = p ? tr(p.title) + " | " + name : (view === "home" ? name : tr(VIEWS[view]) + " | " + name);
    if (!keepScroll) {
      if (token === "sell") requestAnimationFrame(() => $("#sell").scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }));
      else window.scrollTo(0, 0);
    }
    syncFab(); paint();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]"); if (!a) return;
    e.preventDefault();
    const t = a.dataset.go;
    if (t === "projects") filter.saved = false;
    if (location.hash.replace("#", "") === t) { route(t); return; }
    location.hash = t;
  });
  window.addEventListener("hashchange", () => route(location.hash));

  /* ---------- Reveal on scroll ---------- */
  const rvIO = "IntersectionObserver" in window && !reduced()
    ? new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rvIO.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
    : null;
  function reveal(root) {
    $$(".rv:not(.in)", root || document).forEach((n, i) => {
      if (!rvIO) { n.classList.add("in"); return; }
      const sibs = n.parentElement ? Array.from(n.parentElement.children).filter((c) => c.classList.contains("rv")) : [];
      n.style.transitionDelay = Math.min(sibs.indexOf(n), 4) * 90 + "ms";
      rvIO.observe(n);
    });
  }

  /* ---------- Home hero: slides and campaign headlines change together ---------- */
  (function heroSlides() {
    const box = $("[data-hero-slides]"); if (!box) return;
    const slides = $$(".hero-slide", box), ticks = $$("[data-hero-ticks] i", box), lines = $$("[data-hero-lines] .hl");
    let i = 0;
    const mark = () => lines.forEach((l, k) => { l.classList.toggle("is-on", k === i); k === i ? l.removeAttribute("aria-hidden") : l.setAttribute("aria-hidden", "true"); });
    const show = (n) => {
      slides[i].classList.remove("is-on"); ticks[i].classList.remove("on");
      i = n % slides.length;
      slides[i].classList.add("is-on"); ticks[i].classList.add("on"); mark();
    };
    mark();
    if (slides.length > 1 && !reduced()) setInterval(() => { if (!document.hidden && !$("#view-home").hidden) show(i + 1); }, 5600);
  })();

  /* ---------- From blueprint to reality: the render is painted over the drawing as the section scrolls ---------- */
  const bp = $("[data-bp]"), bpBar = $("[data-bp-bar]");
  let bpTick = false;
  function paint() {
    bpTick = false;
    if (!bp || bp.offsetParent === null) return;
    const r = bp.getBoundingClientRect(), vh = window.innerHeight;
    let p = reduced() ? 1 : (vh * 0.9 - r.top) / (r.height + vh * 0.25);
    p = Math.max(0, Math.min(1, p));
    bp.style.setProperty("--p", p.toFixed(4));
    bp.classList.toggle("is-done", p >= 0.995);
    if (bpBar) bpBar.style.transform = "scaleX(" + p.toFixed(4) + ")";
  }
  const queuePaint = () => { if (!bpTick) { bpTick = true; requestAnimationFrame(paint); } };
  window.addEventListener("scroll", queuePaint, { passive: true });
  window.addEventListener("resize", queuePaint);

  /* ---------- Language ---------- */
  const toggle = $("[data-lang-toggle]");
  function renderAll() {
    renderContact(); renderCards(); renderForms(); renderStudio(); renderMap();
    $$(".ph span").forEach((n) => (n.textContent = tr("Photos coming soon")));
    I18N.apply();
    syncFinder();
    toggle.textContent = I18N.lang === "ar" ? "English" : "عربي";
    toggle.lang = I18N.lang === "ar" ? "en" : "ar";
    toggle.setAttribute("aria-label", I18N.lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    syncSaved();
  }
  toggle.addEventListener("click", () => {
    I18N.set(I18N.lang === "ar" ? "en" : "ar");
    renderAll();
    route(current, true);
  });

  /* ---------- Header shadow + floating WhatsApp ---------- */
  const header = $(".site-header");
  const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", syncHeader, { passive: true }); syncHeader();
  // The project nav sticks right under the header, whatever height the header has
  const syncHH = () => document.documentElement.style.setProperty("--hh", header.offsetHeight + "px");
  window.addEventListener("resize", syncHH); window.addEventListener("load", syncHH); syncHH();
  const fab = $(".fab"), blocking = new Set();
  function syncFab() { fab.classList.toggle("is-hidden", [...blocking].some((n) => n.offsetParent !== null)); }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? blocking.add(en.target) : blocking.delete(en.target)));
      syncFab();
    }, { threshold: 0.1 });
    $$(".hero, .page-head, .p-hero, .p-site, .form-card, .land, .brief, .cta, .site-footer").forEach((n) => io.observe(n));
  }

  renderAll();
  route(location.hash);
  reveal();

  /* ---------- Opening intro: once per visit, skipped for reduced motion ---------- */
  (function intro() {
    const box = $("#intro"); if (!box) return;
    const root = document.documentElement;
    if (!root.classList.contains("show-intro")) { box.remove(); return; }
    try { sessionStorage.setItem("bn-intro", "1"); } catch (e) {}
    let gone = false;
    const end = () => {
      if (gone) return; gone = true;
      box.remove();
      root.classList.remove("show-intro");
      setTimeout(() => root.classList.remove("intro-playing"), 2500);
    };
    box.addEventListener("animationend", (e) => { if (e.animationName === "introLift") end(); });
    box.addEventListener("click", () => {
      if (box.classList.contains("is-leaving")) return;
      box.classList.add("is-leaving");
      root.classList.add("intro-skipped");
    });
    setTimeout(end, 5200);
  })();

  window.addEventListener("load", () => {
    // Warm the images a visitor is most likely to open next: hero slides and covers
    const ids = $$(".hero-slide").map((n) => n.dataset.img).concat(PROJECTS.flatMap((p) => [p.coverId, p.heroId]));
    const go = () => ids.map(img).filter(Boolean).forEach((m) => warm(m.thumb || m.src));
    "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 1200);
  });
}
