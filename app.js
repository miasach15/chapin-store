import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const TILE = { green: "var(--sage)", yellow: "var(--butter)", navy: "var(--sky)", paper: "var(--paper-2)" };
const BORDER = { green: "#487169", yellow: "#FFD43B", navy: "#B5D4EE", paper: "var(--line)" };
const FOREST = { name: "Sage Green", body: "#487169", trim: "#3A5E57", ink: "#FAF8F1" };
const LIGHTBLUE = { name: "Light Blue", body: "#D6E8F7", trim: "#B5D4EE", ink: "#487169" };
const GOLD = { name: "Yellow", body: "#FFD43B", trim: "#EDBD1F", ink: "#487169" };
const OAT = { name: "Cream", body: "#FAF8F1", trim: "#E6E1D2", ink: "#487169" };

const PHOTO = { navy: "img/case-navy.webp", blue: "img/case-seersucker.webp", green: "img/case-green.webp" };
const PRODUCTS = [
  { id: "varsity", name: "Varsity Crewneck", type: "crew", cat: "crewnecks", price: 45, tile: "yellow", art: "big", text: "CHAPIN",
    variants: [FOREST, OAT, LIGHTBLUE], details: "Midweight fleece crewneck with CHAPIN in collegiate letters across the chest. Ribbed collar, cuffs and hem. Unisex fit; size up for a roomier look." },
  { id: "hoodie", name: "Classic Hoodie", type: "hood", cat: "hoodies", price: 55, tile: "green", art: "big", text: "CHAPIN",
    variants: [FOREST, GOLD, LIGHTBLUE, OAT], details: "Heavyweight pullover hoodie with lined hood, drawcords and a front pocket. Unisex fit." },
  { id: "stripe", name: "Stripe Crew", type: "crew", cat: "crewnecks", price: 50, tile: "navy", art: "script", text: "Chapin", stripe: true,
    variants: [{ ...OAT, name: "Cream / Green", stripe: "#487169", ink: "#FAF8F1" }, { ...OAT, name: "Cream / Blue", stripe: "#D6E8F7", ink: "#487169" }], details: "Color-blocked crewneck with a wide chest stripe and an embroidered script wordmark. Unisex fit." },
  { id: "quarter", name: "Quarter-Zip", type: "zip", cat: "quarter-zips", price: 60, tile: "yellow", art: "chest", text: "CHAPIN",
    variants: [FOREST, OAT], details: "Brushed fleece quarter-zip with a stand collar and a small embroidered chest logo. Unisex fit." },
  { id: "class", name: "Class Crewneck", type: "crew", cat: "crewnecks", price: 45, tile: "navy", art: "stack", text: "CLASS OF|2027",
    variants: [GOLD, LIGHTBLUE, OAT], details: "Crewneck for the graduating class with a stacked chest print. Unisex fit." },
  { id: "athletics", name: "Athletics Hoodie", type: "hood", cat: "hoodies", price: 55, tile: "yellow", art: "letter", text: "C",
    variants: [FOREST, LIGHTBLUE], details: "Team hoodie with a varsity letter C on the chest. Lined hood and front pocket. Unisex fit." },
  { id: "crest", name: "Embroidered Crewneck", type: "crew", cat: "crewnecks", price: 50, tile: "green", art: "chest", text: "CHAPIN",
    variants: [OAT, GOLD, LIGHTBLUE, FOREST], details: "Garment-dyed crewneck with a small CHAPIN wordmark embroidered on the left chest. Relaxed fit." },
  { id: "gators", name: "Gators Crewneck", type: "crew", cat: "crewnecks", price: 45, tile: "navy", art: "big", text: "GATORS",
    variants: [OAT, FOREST, LIGHTBLUE], details: "Crewneck with GATORS in collegiate letters across the chest. Unisex fit." },
  { id: "case-navy", name: "Navy Quilted Pencil Case", cat: "accessories", price: 24, tile: "yellow", photo: PHOTO.navy, sizes: ["One size"],
    variants: [{ name: "Navy", body: "#1F2A44" }], details: "Quilted navy cotton pencil case with a navy gingham lining, a matching zipper and a cream script C embroidered on the front." },
  { id: "case-seersucker", name: "Seersucker Pencil Case", cat: "accessories", price: 24, tile: "navy", photo: PHOTO.blue, sizes: ["One size"],
    variants: [{ name: "Light Blue Seersucker", body: "#BFD7F2" }], details: "Quilted light blue seersucker pencil case with a yellow gingham lining, a white zipper and a yellow script C embroidered on the front." },
  { id: "case-green", name: "Green Quilted Pencil Case", cat: "accessories", price: 24, tile: "green", photo: PHOTO.green, sizes: ["One size"],
    variants: [{ name: "Green", body: "#1F5A3A" }], details: "Quilted green cotton pencil case with a green gingham lining, a matching zipper and a cream script C embroidered on the front." },
];
let byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const money = n => "$" + n.toFixed(0);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let uidSeq = 0;
function garment(p, v) {
  if (p.photo) return `<img class="photo" src="${p.photo}" alt="${esc(p.name)}" loading="lazy">`;
  const id = "g" + (++uidSeq);
  const body = "M74 34 Q100 46 126 34 L156 44 Q170 50 174 64 L190 128 L166 136 L150 90 L150 172 L50 172 L50 90 L34 136 L10 128 L26 64 Q30 50 44 44 Z";
  const shade = "rgba(0,0,0,.16)";
  let s = `<svg viewBox="0 0 200 200" role="img" aria-label="${esc(p.name)} in ${esc(v.name)}"><defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs>`;
  if (p.type === "hood") s += `<path d="M70 40 Q64 6 100 4 Q136 6 130 40 Q100 52 70 40 Z" fill="${v.trim}"/><path d="M78 38 Q76 14 100 12 Q124 14 122 38 Q100 46 78 38 Z" fill="${shade}"/>`;
  s += `<path d="${body}" fill="${v.body}" stroke="${shade}" stroke-width="1"/>`;
  if (p.stripe) s += `<g clip-path="url(#${id})"><rect x="0" y="94" width="200" height="34" fill="${v.stripe}"/><rect x="0" y="90" width="200" height="2.5" fill="${v.ink}"/><rect x="0" y="130" width="200" height="2.5" fill="${v.ink}"/></g>`;
  s += `<path d="M10 128 L34 136 L31 146 L7 138 Z" fill="${v.trim}"/><path d="M190 128 L166 136 L169 146 L193 138 Z" fill="${v.trim}"/><rect x="50" y="163" width="100" height="11" fill="${v.trim}"/>`;
  if (p.type === "crew") s += `<path d="M72 33 Q100 56 128 33 L124 31 Q100 47 76 31 Z" fill="${v.trim}"/>`;
  if (p.type === "hood") {
    s += `<path d="M76 38 Q100 50 124 38" fill="none" stroke="${v.trim}" stroke-width="3"/>`;
    if (p.zip) s += `<line x1="100" y1="44" x2="100" y2="164" stroke="${v.trim}" stroke-width="2.5"/>`;
    else s += `<line x1="93" y1="44" x2="91" y2="72" stroke="${v.ink}" stroke-width="1.6"/><line x1="107" y1="44" x2="109" y2="72" stroke="${v.ink}" stroke-width="1.6"/><path d="M66 128 L134 128 L144 162 L56 162 Z" fill="none" stroke="${shade}" stroke-width="1.5"/>`;
  }
  if (p.type === "zip") s += `<path d="M76 26 L124 26 L127 40 Q100 52 73 40 Z" fill="${v.trim}"/><line x1="100" y1="30" x2="100" y2="86" stroke="${v.ink}" stroke-width="2"/><rect x="97" y="84" width="6" height="9" rx="1" fill="${v.ink}"/>`;
  const t = p.text, ink = v.ink, V = `font-family="Graduate, Rockwell, serif" fill="${ink}" text-anchor="middle"`;
  const midY = p.zip ? 0 : 0;
  if (p.art === "big") {
    if (p.zip) {
      const [a, b] = t.split(" ");
      s += `<text x="76" y="92" ${V} font-size="15">${esc(a)}</text><text x="125" y="92" ${V} font-size="15">${esc(b)}</text>`;
    } else s += `<text x="100" y="${p.type === "hood" ? 104 : 96 + midY}" ${V} font-size="${t.length > 6 ? 19 : 23}" letter-spacing="1">${esc(t)}</text>`;
  } else if (p.art === "script") {
    s += `<text x="100" y="118" font-family="Parisienne, cursive" fill="${ink}" text-anchor="middle" font-size="26">${esc(t)}</text>`;
  } else if (p.art === "chest") {
    s += `<text x="126" y="66" ${V} font-size="8">${esc(t)}</text>`;
  } else if (p.art === "stack") {
    const [a, b] = t.split("|");
    s += `<text x="100" y="84" ${V} font-size="11" letter-spacing="2">${esc(a)}</text><text x="100" y="118" ${V} font-size="34">${esc(b)}</text>`;
  } else if (p.art === "letter") {
    s += `<text x="100" y="${p.type === "hood" ? 116 : 112}" ${V} font-size="54">${esc(t)}</text>`;
  }
  return s + "</svg>";
}

/* ================= Supabase connection ================= */
const CFG = window.CHAPIN_CONFIG || {};
const configured = /^https:\/\/.+\.supabase\.co\/?$/.test(CFG.supabaseUrl || "") && (CFG.supabaseAnonKey || "").length > 20;
const sb = configured ? createClient(CFG.supabaseUrl, CFG.supabaseAnonKey) : null;

/* ---------- products incl. drops ---------- */
const PALETTE = { "Sage Green": FOREST, "Light Blue": LIGHTBLUE, "Yellow": GOLD, "Cream": OAT };
const ARTS = ["big", "script", "chest", "stack", "letter"];
let drops = [];
let settings = { open: true, pickup: "", payLink: "" };
const ms = v => (v ? new Date(v).getTime() : null);
function dropProduct(d) {
  const type = ["crew", "hood", "zip"].includes(d.type) ? d.type : "crew";
  const variants = (Array.isArray(d.colors) ? d.colors : []).map(c => PALETTE[c]).filter(Boolean);
  return { id: "d_" + d.id, drop: true, dropId: d.id, name: String(d.name || "Limited drop").slice(0, 60), type,
    cat: type === "hood" ? "hoodies" : type === "zip" ? "quarter-zips" : "crewnecks", price: Math.max(0, Math.round(Number(d.price) || 0)),
    tile: "yellow", art: ARTS.includes(d.art) ? d.art : "big", text: String(d.print_text || "CHAPIN").slice(0, 24),
    variants: variants.length ? variants : [FOREST], details: String(d.details || "Limited drop."),
    closesAt: ms(d.closes_at), live: d.open !== false, createdAt: ms(d.created_at) };
}
function rebuildProducts() { byId = Object.fromEntries(PRODUCTS.concat(drops.map(dropProduct)).map(p => [p.id, p])); }
const dropIsLive = p => p.drop && p.live && (!p.closesAt || Date.now() < p.closesAt);
const orderable = p => !!p && settings.open !== false && (!p.drop || dropIsLive(p));
const shortDate = t => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" });

/* ---------- state ---------- */
const LS = "chapin-store-cart-v1";
let cart = [];
try { cart = JSON.parse(localStorage.getItem(LS) || "[]").filter(l => l && l.pid && l.size); } catch (e) { cart = []; }
const saveLocal = () => { try { localStorage.setItem(LS, JSON.stringify(cart)); } catch (e) {} };
const cartLines = () => cart.filter(l => byId[l.pid]);
let me = null, myEmail = "", role = null, isOwner = false, isStaff = false, isMember = false, savedOrder = null, myStatus = null;
let suggestions = [], voteDocs = {}, preorders = [], statuses = {}, inventory = {};
let filter = "all";
const STAGES = [["received", "Received"], ["ordered", "Sent to printer"], ["ready", "Ready for pickup"], ["picked", "Picked up"]];
const STAGE_NAME = Object.fromEntries(STAGES);
const METHODS = ["Cash", "Check", "Online / app", "School account", "Other"];
const stageOf = id => (statuses[id] && statuses[id].stage) || "received";
const locked = () => myStatus && myStatus.stage && myStatus.stage !== "received";

function codeOf(id) {
  let h = 2166136261; for (const c of String(id)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  h >>>= 0; const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; let s = "";
  for (let i = 0; i < 4; i++) { s += A[h % A.length]; h = Math.floor(h / A.length); }
  return s;
}
function setStatus(id, msg) { const el = document.getElementById(id); if (el) el.textContent = msg; }
function writeErr(e) {
  const m = String((e && (e.message || e.error_description)) || "");
  if (e && (e.code === "42501" || /row-level security|permission/i.test(m))) return "You're not allowed to do that. If preorders are closed or your order is with the printer, it can't be changed.";
  if (/JWT|session/i.test(m)) return "Your sign-in expired. Sign in again and retry.";
  return "Couldn't save just now. Try again in a moment.";
}
async function must(q) { const { data, error } = await q; if (error) throw error; return data; }

/* ---------- auth ---------- */
const authDlg = document.getElementById("authDlg");
function openAuth(msg) {
  if (!sb) return alert("The store isn't connected to its database yet.");
  setStatus("authStatus", msg || "");
  if (authDlg.showModal) authDlg.showModal(); else authDlg.setAttribute("open", "");
}
document.getElementById("authClose").onclick = () => authDlg.close();
authDlg.addEventListener("click", e => { if (e.target === authDlg) authDlg.close(); });
const backTo = () => location.origin + location.pathname;
document.getElementById("googleBtn").hidden = CFG.googleSignIn === false;
document.getElementById("emailForm").hidden = CFG.emailSignIn === false;
document.getElementById("authOr").hidden = CFG.googleSignIn === false || CFG.emailSignIn === false;
document.getElementById("googleBtn").onclick = async () => {
  const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: backTo(), queryParams: { hd: "chapin.edu", prompt: "select_account" } } });
  if (error) setStatus("authStatus", "Google sign-in isn't set up yet. Use the email link instead.");
};
document.getElementById("emailForm").addEventListener("submit", async e => {
  e.preventDefault();
  const email = document.getElementById("authEmail").value.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setStatus("authStatus", "Enter your full email address.");
  if (!email.endsWith("@chapin.edu")) setStatus("authStatus", "Checking… only @chapin.edu emails and store staff can sign in.");
  else setStatus("authStatus", "Sending…");
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: backTo() } });
  if (error) setStatus("authStatus", /database error|chapin/i.test(error.message) ? "Only @chapin.edu emails can use the Chapin Store." : /rate/i.test(error.message) ? "Too many sign-in emails right now. Wait a few minutes and try again." : "Couldn't send the link. Try again in a moment.");
  else setStatus("authStatus", `Check ${email} for a sign-in link. You can close this.`);
});
document.getElementById("navAuth").onclick = async () => {
  if (me) { await sb.auth.signOut(); return; }
  openAuth();
};
document.querySelectorAll("[data-signin]").forEach(b => b.addEventListener("click", () => openAuth()));
function renderAuthUi() {
  document.getElementById("navAuth").textContent = me ? "Sign out" : "Sign in";
  document.getElementById("navAuth").title = me ? "Signed in as " + myEmail : "";
  document.getElementById("whoami").textContent = me ? `Signed in as ${myEmail}${role ? " (" + role + ")" : ""}` : "";
  document.getElementById("orderSignin").hidden = !!me || !sb;
  document.getElementById("suggSignin").hidden = !!me || !sb;
  document.getElementById("notConnected").hidden = !!sb;
}

/* ---------- ticker ---------- */
function renderTicker() {
  const t = settings.open === false ? "Preorders are closed  ✦  " + (settings.pickup ? "Pickup: " + settings.pickup + "  ✦  " : "Pay at pickup  ✦  ") : "Preorders are open now  ✦  Pay at pickup  ✦  ";
  document.getElementById("tickerText").textContent = t.repeat(6);
}
renderTicker();
/* ---------- shop grid ---------- */
const CATS = [["all", "All"], ["crewnecks", "Crewnecks"], ["hoodies", "Hoodies"], ["quarter-zips", "Quarter-zips"], ["accessories", "Accessories"]];
const filtersEl = document.getElementById("filters");
const shopList = () => PRODUCTS.concat(drops.map(dropProduct).filter(dropIsLive));
function renderFilters() {
  const cats = shopList().some(p => p.drop) ? [["drops", "Limited drops"], ...CATS] : CATS;
  if (filter === "drops" && cats === CATS) filter = "all";
  filtersEl.innerHTML = cats.map(([k, l]) => `<button type="button" data-k="${k}" aria-pressed="${filter === k}">${l}</button>`).join("");
}
filtersEl.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; filter = b.dataset.k; renderFilters(); renderGrid(); });
const FAV = "chapin-store-favs-v1";
let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem(FAV) || "[]")); } catch (e) {}
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" fill="FILL" stroke="currentColor" stroke-width="1.6"/></svg>';
function renderGrid() {
  const list = shopList().sort((a, b) => (b.drop ? 1 : 0) - (a.drop ? 1 : 0))
    .filter(p => filter === "all" || (filter === "drops" ? p.drop : p.cat === filter));
  document.getElementById("grid").innerHTML = list.map(p => `
    <div class="tile">
      ${p.drop ? `<span class="badge">Limited drop${p.closesAt ? " · until " + esc(shortDate(p.closesAt)) : ""}</span>` : ""}
      <button class="open" type="button" data-id="${esc(p.id)}">
        <div class="sq" style="border-color:${BORDER[p.tile]}">${garment(p, p.variants[0])}</div>
        <span class="nm">${esc(p.name)}</span>
        <span class="pr">${money(p.price)}</span>
      </button>
      <button class="heart" type="button" data-fav="${esc(p.id)}" aria-pressed="${favs.has(p.id)}" aria-label="Save ${esc(p.name)} to favorites">${HEART.replace("FILL", favs.has(p.id) ? "currentColor" : "none")}</button>
    </div>`).join("");
}
document.getElementById("grid").addEventListener("click", e => {
  const h = e.target.closest("[data-fav]");
  if (h) {
    const id = h.dataset.fav; favs.has(id) ? favs.delete(id) : favs.add(id);
    try { localStorage.setItem(FAV, JSON.stringify([...favs])); } catch (err) {}
    renderGrid(); return;
  }
  const t = e.target.closest("[data-id]"); if (t) openSheet(t.dataset.id);
});

/* ---------- product sheet ---------- */
const sheet = document.getElementById("sheet");
let cur = null, curV = 0, curSize = null, curQty = 1;
function openSheet(id) {
  cur = byId[id]; if (!cur) return; curV = 0; curSize = cur.sizes && cur.sizes.length === 1 ? cur.sizes[0] : null; curQty = 1;
  document.getElementById("pName").textContent = cur.name;
  document.getElementById("pPrice").textContent = money(cur.price) + (cur.drop && cur.closesAt ? "  ·  Limited drop, orders close " + shortDate(cur.closesAt) : "");
  document.getElementById("pDetails").textContent = cur.details;
  document.getElementById("pPickup").textContent = (settings.pickup ? "Pickup: " + settings.pickup + ". " : "Pickup day is to be announced. Orders are collected at school once the shipment arrives. ") + "Payment is handled at pickup, not on this page.";
  document.getElementById("addMsg").textContent = "";
  renderSheet();
  if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
}
function renderSheet() {
  const v = cur.variants[curV];
  if (cur.photo) document.getElementById("shots").innerHTML = `<div class="photo-main">${garment(cur, v)}</div>`;
  else document.getElementById("shots").innerHTML = `
    <div style="background:${TILE[cur.tile]}">${garment(cur, v)}</div>
    <div class="lineup">${cur.variants.map(x => garment(cur, x)).join("")}</div>
    <div>${garment(cur, v)}</div>
    <div class="close-up" style="background:${v.body}">${garment(cur, v)}</div>`;
  document.getElementById("colorLbl").textContent = "Select color: " + v.name;
  document.getElementById("swatches").innerHTML = cur.variants.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === curV}" aria-label="${esc(x.name)}"><i style="background:${x.stripe ? `linear-gradient(${x.body} 0 35%, ${x.stripe} 35% 65%, ${x.body} 65%)` : x.body}"></i></button>`).join("");
  document.getElementById("sizes").innerHTML = (cur.sizes || SIZES).map(s => `<button type="button" data-s="${s}" aria-pressed="${s === curSize}">${s}</button>`).join("");
  document.getElementById("qVal").textContent = curQty;
  const add = document.getElementById("addBtn");
  const can = orderable(cur) && !locked();
  add.disabled = !curSize || !can;
  add.textContent = !can ? (locked() ? "Your order is already with the printer" : "Preorders are closed") : curSize ? `Add to preorder · ${money(cur.price * curQty)}` : "Select a size";
}
document.getElementById("swatches").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { curV = +b.dataset.i; renderSheet(); } });
document.getElementById("sizes").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { curSize = b.dataset.s; renderSheet(); } });
document.getElementById("qMinus").onclick = () => { curQty = Math.max(1, curQty - 1); renderSheet(); };
document.getElementById("qPlus").onclick = () => { curQty = Math.min(10, curQty + 1); renderSheet(); };
document.getElementById("closeSheet").onclick = () => sheet.close ? sheet.close() : sheet.removeAttribute("open");
sheet.addEventListener("click", e => { if (e.target === sheet) sheet.close(); });
document.getElementById("addBtn").onclick = () => {
  if (!curSize || !orderable(cur) || locked()) return;
  const color = cur.variants[curV].name;
  const ex = cart.find(l => l.pid === cur.id && l.color === color && l.size === curSize);
  if (ex) ex.qty = Math.min(10, ex.qty + curQty); else cart.push({ pid: cur.id, color, size: curSize, qty: curQty });
  saveLocal(); renderCart(); document.getElementById("agreePay").checked = false;
  document.getElementById("addMsg").innerHTML = `Added ${esc(color)}, size ${curSize}. <a href="#preorder" id="goCart">Review and save your preorder</a>`;
  document.getElementById("goCart").onclick = () => sheet.close();
};

/* ---------- cart ---------- */
const lineTotal = l => byId[l.pid].price * l.qty;
const variantOf = l => byId[l.pid].variants.find(v => v.name === l.color) || byId[l.pid].variants[0];
const slim = items => (items || []).map(l => ({ pid: l.pid, color: l.color, size: l.size, qty: l.qty }));
function sameItems(a, b) { return JSON.stringify(slim(a)) === JSON.stringify(slim(b)); }
function renderMyStatus() {
  const el = document.getElementById("myStatus");
  if (!savedOrder || !me) { el.hidden = true; return; }
  const st = myStatus || {}, stage = st.stage || "received", idx = STAGES.findIndex(s => s[0] === stage);
  el.hidden = false;
  el.innerHTML = `
    <div class="row"><span>Your pickup code</span><span class="code big-code">${codeOf(me)}</span></div>
    <div class="steps">${STAGES.map(([k, l], i) => `<span class="${i <= idx ? "on" : ""}">${l}</span>`).join("")}</div>
    <div class="row"><span>${st.paid ? "Paid" + (st.method ? " (" + esc(st.method) + ")" : "") : "Due at pickup"}</span><b>${money(savedOrder.total || 0)}</b></div>
    <div>Pickup: ${settings.pickup ? esc(settings.pickup) : "day to be announced"}</div>
    ${!st.paid && /^https:\/\//i.test(settings.payLink || "") ? `<div><a href="${esc(settings.payLink)}" target="_blank" rel="noopener noreferrer">Pay ahead online</a> (optional)</div>` : ""}
    <div style="font-size:12px;color:var(--muted)">Show this code when you pick up your order.</div>`;
}
function renderCart() {
  const el = document.getElementById("cart"), lines = cartLines();
  const n = lines.reduce((a, l) => a + l.qty, 0);
  document.getElementById("navCount").textContent = n; document.getElementById("navCart").classList.toggle("has", n > 0);
  if (!lines.length) {
    el.innerHTML = `<div class="empty"><b>Nothing here yet</b>Open a sweatshirt above, pick a color and size, and add it to your preorder.</div>`;
  } else {
    el.innerHTML = `<div class="cart-list">${cart.map((l, i) => {
      const p = byId[l.pid]; if (!p) return "";
      const closed = !orderable(p) && !(savedOrder && (savedOrder.items || []).some(s => s.pid === l.pid && s.color === l.color && s.size === l.size));
      return `<div class="line">
        <div class="thumb" style="background:${TILE[p.tile]}">${garment(p, variantOf(l))}</div>
        <div><div class="nm">${esc(p.name)}</div><div class="sub">${esc(l.color)} · ${esc(l.size)} · ${money(p.price)} each${closed ? " · <b>no longer available</b>" : ""}</div></div>
        <div class="right"><div class="qty"><button type="button" data-a="dec" data-i="${i}" aria-label="Fewer">−</button><span>${l.qty}</span><button type="button" data-a="inc" data-i="${i}" aria-label="More">+</button></div>
        <button class="linkish" type="button" data-a="rm" data-i="${i}">Remove</button></div>
      </div>`; }).join("")}</div>
      <div class="total"><span>Total, due at pickup</span><b>${money(lines.reduce((a, l) => a + lineTotal(l), 0))}</b></div>`;
  }
  const tot = lines.reduce((a, l) => a + lineTotal(l), 0);
  document.getElementById("agreeText").textContent = tot
    ? `By checking this box, I agree to pay ${money(tot)} for my preorder when I pick it up at school.`
    : "By checking this box, I agree to pay the total for my preorder when I pick it up at school.";
  document.getElementById("savedPill").hidden = !(savedOrder && sameItems(savedOrder.items, lines));
  const note = document.getElementById("closedNote");
  note.hidden = !(settings.open === false || locked());
  note.textContent = locked() ? "Your order is with the printer now, so it can't be changed here. Talk to the store if something's wrong." : "Preorders are closed right now. Saved orders still count.";
  document.getElementById("saveBtn").disabled = settings.open === false || locked();
  document.getElementById("cancelBtn").disabled = settings.open === false || locked();
  document.getElementById("cart").classList.toggle("locked", !!locked());
  renderMyStatus();
}
document.getElementById("cart").addEventListener("click", e => {
  const b = e.target.closest("button[data-a]"); if (!b) return;
  if (locked()) return;
  const i = +b.dataset.i, l = cart[i]; if (!l) return;
  if (b.dataset.a === "inc") { if (!orderable(byId[l.pid])) return; l.qty = Math.min(10, l.qty + 1); }
  if (b.dataset.a === "dec") { l.qty -= 1; if (l.qty < 1) cart.splice(i, 1); }
  if (b.dataset.a === "rm") cart.splice(i, 1);
  saveLocal(); renderCart();
  document.getElementById("agreePay").checked = false;
  if (savedOrder) setStatus("orderStatus", "You have unsaved changes. Check the box again and save your preorder to update it.");
});

document.getElementById("orderForm").addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("buyerName").value.trim(), lines = cartLines();
  if (settings.open === false) return setStatus("orderStatus", "Preorders are closed right now.");
  if (locked()) return setStatus("orderStatus", "Your order is already with the printer, so it can't be changed here.");
  if (!lines.length) return setStatus("orderStatus", "Add at least one sweatshirt before saving.");
  const was = savedOrder ? savedOrder.items || [] : [];
  const bad = lines.find(l => !orderable(byId[l.pid]) && !was.some(s => s.pid === l.pid && s.color === l.color && s.size === l.size && s.qty >= l.qty));
  if (bad) return setStatus("orderStatus", `${byId[bad.pid].name} is no longer available. Remove it to save.`);
  if (!name) { document.getElementById("buyerName").focus(); return setStatus("orderStatus", "Add your name so the store knows whose order this is."); }
  if (!document.getElementById("buyerGrade").value) { document.getElementById("buyerGrade").focus(); return setStatus("orderStatus", "Pick your class."); }
  if (!document.getElementById("agreePay").checked) { document.getElementById("agreePay").focus(); return setStatus("orderStatus", "Check the box to agree to pay at pickup before saving your preorder."); }
  if (!me) return openAuth("Sign in with your Chapin email to save your preorder.");
  if (!isMember) return setStatus("orderStatus", "Only @chapin.edu accounts can order.");
  const now = Date.now();
  const body = { name, grade: document.getElementById("buyerGrade").value, note: document.getElementById("buyerNote").value.trim(),
    items: lines.map(l => ({ pid: l.pid, name: byId[l.pid].name, color: l.color, size: l.size, qty: l.qty, price: byId[l.pid].price })),
    total: lines.reduce((a, l) => a + lineTotal(l), 0), agreedToPay: true, agreedAt: now, createdAt: (savedOrder && savedOrder.createdAt) || now, updatedAt: now };
  setStatus("orderStatus", "Saving…");
  try {
    await must(sb.from("preorders").upsert({ user_id: me, name: body.name, grade: body.grade, note: body.note, items: body.items, total: body.total,
      agreed_to_pay: true, agreed_at: new Date(body.agreedAt).toISOString(), created_at: new Date(body.createdAt).toISOString(), updated_at: new Date().toISOString() }));
    savedOrder = body; renderCart();
    document.getElementById("cancelBtn").hidden = false;
    setStatus("orderStatus", `Preorder saved: ${body.items.reduce((a, l) => a + l.qty, 0)} item(s), ${money(body.total)} due at pickup. Your pickup code is ${codeOf(me)}.`);
  } catch (err) { setStatus("orderStatus", writeErr(err)); }
});
let cancelArmed = false;
document.getElementById("cancelBtn").addEventListener("click", async e => {
  const b = e.currentTarget;
  if (locked() || settings.open === false) return;
  if (!cancelArmed) { cancelArmed = true; b.textContent = "Tap again to cancel your preorder"; setTimeout(() => { cancelArmed = false; b.textContent = "Cancel my preorder"; }, 4000); return; }
  cancelArmed = false;
  try { await must(sb.from("preorders").delete().eq("user_id", me)); savedOrder = null; b.hidden = true; b.textContent = "Cancel my preorder"; renderCart(); setStatus("orderStatus", "Preorder canceled. Your picks are still listed if you change your mind."); }
  catch (err) { setStatus("orderStatus", writeErr(err)); }
});

/* ---------- suggestions ---------- */
function voteCounts() {
  const c = {};
  Object.values(voteDocs).forEach(ids => (ids || []).forEach(id => { c[id] = (c[id] || 0) + 1; }));
  return c;
}
function renderSugg() {
  const el = document.getElementById("suggList");
  if (!suggestions.length) {
    el.innerHTML = me ? `<div class="empty"><b>No ideas yet</b>Post the first one. Everyone at Chapin can vote on it.</div>` : `<div class="empty"><b>Sign in to see ideas</b>Ideas and votes are for the Chapin community. Sign in with your Chapin email.</div>`;
    return;
  }
  const c = voteCounts(), mine = new Set((me && voteDocs[me]) || []);
  const list = [...suggestions].sort((a, b) => (c[b.id] || 0) - (c[a.id] || 0) || b.createdAt - a.createdAt);
  el.innerHTML = list.map(s => `
    <div class="sugg">
      <button class="vote" type="button" data-v="${esc(s.id)}" aria-pressed="${mine.has(s.id)}" aria-label="Vote for this idea">
        <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 2 L13 11 L1 11 Z" fill="currentColor"/></svg><b>${c[s.id] || 0}</b>
      </button>
      <div><div class="kind">${esc(s.kind || "Idea").toUpperCase()}${(me && s.by === me) || isStaff ? `<button class="linkish" type="button" data-del="${esc(s.id)}">Delete</button>` : ""}</div><p>${esc(s.text)}</p></div>
    </div>`).join("");
}
document.getElementById("suggForm").addEventListener("submit", async e => {
  e.preventDefault();
  const ta = document.getElementById("suggText"), text = ta.value.trim();
  if (text.length < 3) { ta.focus(); return setStatus("suggStatus", "Write a few words about your idea first."); }
  if (!me) return openAuth("Sign in with your Chapin email to post an idea.");
  try {
    await must(sb.from("suggestions").insert({ text, kind: document.getElementById("suggKind").value }));
    refresh();
    ta.value = ""; setStatus("suggStatus", "Posted. Thanks for the idea.");
  } catch (err) { setStatus("suggStatus", writeErr(err)); }
});
let voteBusy = false;
document.getElementById("suggList").addEventListener("click", async e => {
  const del = e.target.closest("[data-del]");
  if (del) { try { await must(sb.from("suggestions").delete().eq("id", del.dataset.del)); refresh(); } catch (err) { setStatus("suggStatus", writeErr(err)); } return; }
  const b = e.target.closest("[data-v]"); if (!b) return;
  if (!me) return openAuth("Sign in with your Chapin email to vote.");
  if (voteBusy) return; voteBusy = true;
  const had = (voteDocs[me] || []).includes(b.dataset.v);
  try {
    if (had) await must(sb.from("votes").delete().eq("user_id", me).eq("suggestion_id", b.dataset.v));
    else await must(sb.from("votes").insert({ suggestion_id: b.dataset.v }));
    await loadIdeas();
  }
  catch (err) { setStatus("suggStatus", writeErr(err)); }
  voteBusy = false;
});

/* ================= STORE MANAGER (owner only) ================= */
const lineName = l => (byId[l.pid] && byId[l.pid].name) || l.name || l.pid;
const linePrice = l => Number(l.price ?? (byId[l.pid] && byId[l.pid].price) ?? 0);
const skuKey = (pid, color, size) => `${pid}__${color}__${size}`.replace(/[^A-Za-z0-9_-]/g, "-");
const orderDate = o => o.createdAt || o.agreedAt || o.updatedAt || 0;
const nonPicked = () => preorders.filter(o => stageOf(o.id) !== "picked");
function demandBySku() {
  const d = {};
  nonPicked().forEach(o => (o.items || []).forEach(l => { const k = skuKey(l.pid, l.color, l.size); d[k] = d[k] || { pid: l.pid, name: lineName(l), color: l.color, size: l.size, qty: 0 }; d[k].qty += l.qty; }));
  return d;
}
/* oldest orders get stock first */
function allocation() {
  const left = {}; Object.entries(inventory).forEach(([k, v]) => { left[k] = Number(v.onHand) || 0; });
  const res = {};
  [...nonPicked()].sort((a, b) => orderDate(a) - orderDate(b)).forEach(o => {
    const need = (o.items || []).map(l => [skuKey(l.pid, l.color, l.size), l.qty]);
    const short = need.reduce((a, [k, q]) => a + Math.max(0, q - Math.max(0, left[k] || 0)), 0);
    if (!short) need.forEach(([k, q]) => { left[k] -= q; });
    res[o.id] = short;
  });
  return res;
}

/* tabs */
const TABKEY = "chapin-store-mgr-tab";
function showTab(t) {
  document.querySelectorAll("#mgrTabs button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === t)));
  ["dash", "ord", "inv", "drops"].forEach(k => { document.getElementById("tab-" + k).hidden = k !== t; });
  try { localStorage.setItem(TABKEY, t); } catch (e) {}
}
document.getElementById("mgrTabs").addEventListener("click", e => { const b = e.target.closest("button[data-tab]"); if (b) showTab(b.dataset.tab); });

/* dashboard */
function hbars(rows, fmt) {
  if (!rows.length) return `<p class="none">No orders yet.</p>`;
  const max = Math.max(...rows.map(r => r[1]), 1);
  return rows.map(([n, v, extra]) => `<div class="hbar" title="${esc(n)}: ${v}${extra ? ", " + esc(extra) : ""}"><span class="nm">${esc(n)}</span><span class="track"><span class="fill" style="display:block;width:${(v / max) * 100}%"></span></span><span class="v">${fmt ? fmt(v, extra) : v}</span></div>`).join("");
}
function renderDash() {
  let units = 0, revenue = 0, collected = 0, owed = 0, picked = 0;
  const style = {}, cls = {}, size = {}, color = {}, days = {};
  preorders.forEach(o => {
    const st = statuses[o.id] || {};
    if (st.paid) collected += Number(st.paidAmount ?? o.total) || 0; else owed += Number(o.total) || 0;
    if (st.stage === "picked") picked++;
    const day = new Date(orderDate(o)); day.setHours(0, 0, 0, 0); days[+day] = (days[+day] || 0) + 1;
    (o.items || []).forEach(l => {
      const nm = lineName(l), r = linePrice(l) * l.qty;
      units += l.qty; revenue += r;
      style[nm] = style[nm] || [0, 0]; style[nm][0] += l.qty; style[nm][1] += r;
      const g = o.grade || "Not given"; cls[g] = (cls[g] || 0) + l.qty;
      size[l.size] = (size[l.size] || 0) + l.qty;
      color[l.color] = (color[l.color] || 0) + l.qty;
    });
  });
  document.getElementById("kpis").innerHTML = [
    [preorders.length, "Orders"], [units, "Items sold"], [money(revenue), "Total sales"], [money(collected), "Collected"], [money(owed), "Still owed"], [`${picked}/${preorders.length}`, "Picked up"]
  ].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join("");
  const sorted = o => Object.entries(o).sort((a, b) => b[1] - a[1]);
  const styleRows = Object.entries(style).sort((a, b) => b[1][0] - a[1][0]).map(([n, [u, r]]) => [n, u, money(r)]);
  document.getElementById("chStyle").innerHTML = hbars(styleRows, (v, x) => `${v} · ${x}`);
  document.getElementById("chClass").innerHTML = hbars(sorted(cls));
  document.getElementById("chSize").innerHTML = hbars(SIZES.filter(s => size[s]).map(s => [s, size[s]]).concat(Object.keys(size).filter(s => !SIZES.includes(s)).map(s => [s, size[s]])));
  document.getElementById("chColor").innerHTML = hbars(sorted(color));
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const cols = []; for (let i = 29; i >= 0; i--) { const d = new Date(today); d.setDate(d.getDate() - i); cols.push([+d, days[+d] || 0]); }
  const cmax = Math.max(...cols.map(c => c[1]), 1);
  document.getElementById("chDays").innerHTML = preorders.length
    ? `<div class="cols">${cols.map(([d, n]) => `<i title="${esc(shortDate(d))}: ${n} order${n === 1 ? "" : "s"}" style="height:${n ? Math.max(3, (n / cmax) * 100) : 0}%"></i>`).join("")}</div><div class="cols-axis"><span>${esc(shortDate(cols[0][0]))}</span><span>Peak: ${cmax} in a day</span><span>Today</span></div>`
    : `<p class="none">No orders yet.</p>`;
  const vc = voteCounts();
  document.getElementById("chIdeas").innerHTML = suggestions.length
    ? hbars([...suggestions].sort((a, b) => (vc[b.id] || 0) - (vc[a.id] || 0)).slice(0, 6).map(s => [s.text, vc[s.id] || 0]))
    : `<p class="none">No ideas posted yet.</p>`;
  const tips = [];
  if (styleRows.length) tips.push(`Best seller: ${styleRows[0][0]} with ${styleRows[0][1]} sold (${styleRows[0][2]}).`);
  const topC = sorted(cls)[0]; if (topC) tips.push(`Biggest buyers: ${topC[0]}, ${topC[1]} items.`);
  const topS = sorted(size)[0]; if (topS) tips.push(`Most-ordered size is ${topS[0]}. Order extra of it.`);
  const busy = sorted(days)[0]; if (busy) tips.push(`Busiest day: ${shortDate(+busy[0])} with ${busy[1]} order${busy[1] == 1 ? "" : "s"}.`);
  const unpaidPicked = preorders.filter(o => (statuses[o.id] || {}).stage === "picked" && !(statuses[o.id] || {}).paid).length;
  if (unpaidPicked) tips.push(`${unpaidPicked} order${unpaidPicked === 1 ? " was" : "s were"} picked up without being marked paid. Check the Orders tab.`);
  const topIdea = [...suggestions].sort((a, b) => (vc[b.id] || 0) - (vc[a.id] || 0))[0];
  if (topIdea && vc[topIdea.id]) tips.push(`Most-wanted idea: "${topIdea.text}" (${vc[topIdea.id]} votes). A good candidate for the next drop.`);
  document.getElementById("insights").innerHTML = tips.map(t => `<li>${esc(t)}</li>`).join("");
}

/* orders & pickup */
let csv = "";
function renderOrdersTbl() {
  const q = document.getElementById("ordSearch").value.trim().toLowerCase(), f = document.getElementById("ordFilter").value;
  const alloc = allocation();
  const rows = [...preorders].sort((a, b) => orderDate(b) - orderDate(a)).filter(o => {
    const st = statuses[o.id] || {}, stage = stageOf(o.id);
    if (f === "open" && stage === "picked") return false;
    if (f === "unpaid" && st.paid) return false;
    if (STAGE_NAME[f] && stage !== f) return false;
    if (!q) return true;
    return [o.name, o.grade, codeOf(o.id)].some(v => String(v || "").toLowerCase().includes(q));
  });
  document.getElementById("peopleTbl").innerHTML = `<tr><th>Code</th><th>Name</th><th>Class</th><th>Items</th><th style="text-align:right">Total</th><th>Stock</th><th>Paid</th><th>Stage</th><th>Note</th></tr>` +
    (rows.length ? rows.map(o => {
      const st = statuses[o.id] || {}, stage = stageOf(o.id), short = alloc[o.id];
      const stock = stage === "picked" ? `<span class="chip">Done</span>` : short ? `<span class="chip warn">Waiting on ${short}</span>` : `<span class="chip ok">In stock</span>`;
      return `<tr>
        <td class="code">${codeOf(o.id)}</td><td>${esc(o.name || "")}</td><td>${esc(o.grade || "")}</td>
        <td>${(o.items || []).map(l => `${l.qty}× ${esc(lineName(l))} (${esc(l.color)}, ${esc(l.size)})`).join("<br>")}</td>
        <td class="n">${money(Number(o.total) || 0)}</td><td>${stock}</td>
        <td><select data-pay="${esc(o.id)}" aria-label="Payment for ${esc(o.name || "")}"><option value="">Not paid</option>${METHODS.map(m => `<option ${st.paid && st.method === m ? "selected" : ""}>${m}</option>`).join("")}</select></td>
        <td><select data-stage="${esc(o.id)}" aria-label="Stage for ${esc(o.name || "")}">${STAGES.map(([k, l]) => `<option value="${k}" ${k === stage ? "selected" : ""}>${l}</option>`).join("")}</select></td>
        <td>${esc(o.note || "")}</td></tr>`;
    }).join("") : `<tr><td colspan="9">${preorders.length ? "No orders match." : "No preorders yet. They show up here as people save."}</td></tr>`);
  const qq = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  csv = ["pickup_code,name,class,ordered_on,style,color,size,qty,price,stage,paid,method,note"].concat([...preorders].sort((a, b) => orderDate(a) - orderDate(b)).flatMap(o => {
    const st = statuses[o.id] || {};
    return (o.items || []).map(l => [codeOf(o.id), o.name, o.grade, new Date(orderDate(o)).toISOString().slice(0, 10), lineName(l), l.color, l.size, l.qty, linePrice(l), STAGE_NAME[stageOf(o.id)], st.paid ? "yes" : "no", st.method || "", o.note].map(qq).join(","));
  })).join("\n");
}
async function adjustStock(items, sign) {
  for (const l of items || []) {
    const k = skuKey(l.pid, l.color, l.size), inv = inventory[k];
    if (!inv) continue;
    const next = { ...inv, onHand: (Number(inv.onHand) || 0) + sign * l.qty, updatedAt: Date.now() };
    await saveInv(k, next);
  }
}
async function writeStatus(id, patch) {
  const next = { ...(statuses[id] || {}), ...patch, updatedAt: Date.now() };
  await must(sb.from("order_status").upsert({ user_id: id, stage: next.stage || "received", paid: !!next.paid, method: next.method || "",
    paid_amount: Math.round(Number(next.paidAmount) || 0), paid_at: next.paidAt ? new Date(next.paidAt).toISOString() : null,
    picked_up_at: next.pickedUpAt ? new Date(next.pickedUpAt).toISOString() : null, stock_deducted: !!next.stockDeducted, updated_at: new Date().toISOString() }));
  statuses[id] = next;
}
async function setStage(id, stage) {
  const o = preorders.find(p => p.id === id); if (!o) return;
  const st = statuses[id] || {}, patch = { stage };
  if (stage === "picked" && !st.stockDeducted) { await adjustStock(o.items, -1); patch.stockDeducted = true; patch.pickedUpAt = Date.now(); }
  if (stage !== "picked" && st.stockDeducted) { await adjustStock(o.items, +1); patch.stockDeducted = false; patch.pickedUpAt = null; }
  await writeStatus(id, patch);
}
document.getElementById("peopleTbl").addEventListener("change", async e => {
  const s = e.target;
  try {
    if (s.dataset.stage) {
      const o = preorders.find(p => p.id === s.dataset.stage);
      await setStage(s.dataset.stage, s.value);
      const st = statuses[s.dataset.stage] || {};
      setStatus("ordStatus", s.value === "picked" && !st.paid ? `${o ? o.name : "Order"} marked picked up, but it isn't marked paid yet.` : `Updated ${o ? o.name : "order"}.`);
    }
    if (s.dataset.pay !== undefined) {
      const o = preorders.find(p => p.id === s.dataset.pay);
      await writeStatus(s.dataset.pay, s.value ? { paid: true, method: s.value, paidAt: Date.now(), paidAmount: Number(o && o.total) || 0 } : { paid: false, method: "", paidAt: null, paidAmount: 0 });
      setStatus("ordStatus", s.value ? `Marked ${o ? o.name : "order"} paid (${s.value}).` : `Marked ${o ? o.name : "order"} not paid.`);
    }
  } catch (err) { setStatus("ordStatus", writeErr(err)); }
  renderManager();
});
document.getElementById("ordSearch").addEventListener("input", renderOrdersTbl);
document.getElementById("ordFilter").addEventListener("change", renderOrdersTbl);
async function bulk(btn, pick, stage, label) {
  const list = pick(); if (!list.length) return setStatus("ordStatus", "Nothing to update.");
  btn.disabled = true; setStatus("ordStatus", `Updating ${list.length}…`);
  try { for (const o of list) await setStage(o.id, stage); setStatus("ordStatus", `${list.length} order${list.length === 1 ? "" : "s"} ${label}.`); }
  catch (err) { setStatus("ordStatus", writeErr(err)); }
  btn.disabled = false; renderManager();
}
document.getElementById("bulkOrdered").onclick = e => bulk(e.currentTarget, () => preorders.filter(o => stageOf(o.id) === "received"), "ordered", "marked sent to printer");
document.getElementById("bulkReady").onclick = e => bulk(e.currentTarget, () => { const a = allocation(); return preorders.filter(o => ["received", "ordered"].includes(stageOf(o.id)) && a[o.id] === 0); }, "ready", "marked ready for pickup");
document.getElementById("copyCsv").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(csv); setStatus("csvStatus", "Copied. Paste it into a spreadsheet."); }
  catch (e) { setStatus("csvStatus", "Your browser blocked copying. Select the table above and copy it instead."); }
});

/* inventory */
let reorderCsv = "", reorderRows = [];
function renderInv() {
  const dem = demandBySku(), keys = new Set([...Object.keys(dem), ...Object.keys(inventory)]);
  const onlyShort = document.getElementById("invShort").checked;
  let onHandSum = 0, toOrderSum = 0;
  const rows = [...keys].map(k => {
    const inv = inventory[k] || {}, d = dem[k] || {};
    const pid = inv.pid || d.pid, name = (byId[pid] && byId[pid].name) || d.name || inv.name || pid;
    const onHand = Number(inv.onHand) || 0, keep = Number(inv.keep) || 0, open = d.qty || 0;
    const toOrder = Math.max(0, open + keep - Math.max(0, onHand));
    onHandSum += Math.max(0, onHand); toOrderSum += toOrder;
    return { k, pid, name: String(name || "Item"), color: inv.color || d.color, size: inv.size || d.size, onHand, keep, open, toOrder, tracked: !!inventory[k] };
  }).sort((a, b) => a.name.localeCompare(b.name) || String(a.color).localeCompare(String(b.color)) || SIZES.indexOf(a.size) - SIZES.indexOf(b.size));
  reorderRows = rows.filter(r => r.toOrder > 0);
  document.getElementById("invKpis").innerHTML = `<div><b>${onHandSum}</b><span>Items on hand</span></div><div><b>${Object.values(dem).reduce((a, d) => a + d.qty, 0)}</b><span>Items owed to buyers</span></div><div><b>${toOrderSum}</b><span>Items to order</span></div>`;
  const shown = onlyShort ? reorderRows : rows;
  document.getElementById("invTbl").innerHTML = `<tr><th>Style</th><th>Color</th><th>Size</th><th>On hand</th><th style="text-align:right">Open orders</th><th>Keep extra</th><th style="text-align:right">To order</th></tr>` +
    (shown.length ? shown.map(r => `<tr>
      <td>${esc(r.name)}</td><td>${esc(r.color)}</td><td>${esc(r.size)}</td>
      <td><input type="number" step="1" value="${r.onHand}" data-inv="${esc(r.k)}" data-f="onHand" aria-label="On hand"> ${r.onHand < 0 ? `<span class="neg">recount</span>` : ""}</td>
      <td class="n">${r.open}</td>
      <td><input type="number" min="0" step="1" value="${r.keep}" data-inv="${esc(r.k)}" data-f="keep" aria-label="Keep extra"></td>
      <td class="n">${r.toOrder ? `<b>${r.toOrder}</b>` : "0"}</td></tr>`).join("")
      : `<tr><td colspan="7">${onlyShort ? "Nothing needs ordering." : "No stock or orders yet. Add stock below, or wait for preorders."}</td></tr>`);
  const qq = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  reorderCsv = ["style,color,size,qty_to_order"].concat(reorderRows.map(r => [r.name, r.color, r.size, r.toOrder].map(qq).join(","))).join("\n");
  const rowMeta = Object.fromEntries(rows.map(r => [r.k, r])); renderInv.meta = rowMeta;
}
document.getElementById("invShort").addEventListener("change", renderInv);
document.getElementById("invTbl").addEventListener("change", async e => {
  const i = e.target.closest("input[data-inv]"); if (!i) return;
  const k = i.dataset.inv, r = renderInv.meta[k]; if (!r) return;
  const val = Math.round(Number(i.value) || 0);
  const next = { pid: r.pid, name: r.name, color: r.color, size: r.size, onHand: r.onHand, keep: r.keep, ...(inventory[k] || {}), [i.dataset.f]: i.dataset.f === "keep" ? Math.max(0, val) : val, updatedAt: Date.now() };
  try { await saveInv(k, next); setStatus("invStatus", `Saved ${r.name}, ${r.color}, ${r.size}.`); }
  catch (err) { setStatus("invStatus", writeErr(err)); }
  renderManager();
});
document.getElementById("copyReorder").addEventListener("click", async () => {
  if (!reorderRows.length) return setStatus("invStatus", "Nothing needs ordering right now.");
  try { await navigator.clipboard.writeText(reorderCsv); setStatus("invStatus", `Copied ${reorderRows.length} line(s). Paste it into an email or spreadsheet for the printer.`); }
  catch (e) { setStatus("invStatus", "Your browser blocked copying."); }
});
let recvArmed = false;
document.getElementById("receiveAll").addEventListener("click", async e => {
  const b = e.currentTarget;
  if (!reorderRows.length) return setStatus("invStatus", "Nothing on the reorder list.");
  const n = reorderRows.reduce((a, r) => a + r.toOrder, 0);
  if (!recvArmed) { recvArmed = true; setStatus("invStatus", `Tap again to add ${n} items to stock, exactly the reorder list.`); setTimeout(() => { recvArmed = false; }, 5000); return; }
  recvArmed = false; b.disabled = true;
  try {
    for (const r of [...reorderRows]) {
      const next = { pid: r.pid, name: r.name, color: r.color, size: r.size, keep: r.keep, ...(inventory[r.k] || {}), onHand: r.onHand + r.toOrder, updatedAt: Date.now() };
      await saveInv(r.k, next);
    }
    setStatus("invStatus", `Added ${n} items to stock. Use "Mark in-stock orders ready" on the Orders tab next.`);
  } catch (err) { setStatus("invStatus", writeErr(err)); }
  b.disabled = false; renderManager();
});
function fillStockForm() {
  const st = document.getElementById("stStyle"), prev = st.value;
  st.innerHTML = Object.values(byId).map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
  if (byId[prev]) st.value = prev;
  const p = byId[st.value], cc = document.getElementById("stColor"), pc = cc.value;
  cc.innerHTML = p ? p.variants.map(v => `<option>${esc(v.name)}</option>`).join("") : "";
  if ([...cc.options].some(o => o.value === pc)) cc.value = pc;
  const sz = document.getElementById("stSize"), ps = sz.value, sizes = (p && p.sizes) || SIZES;
  sz.innerHTML = sizes.map(s => `<option>${s}</option>`).join(""); if (sizes.includes(ps)) sz.value = ps;
}
document.getElementById("stStyle").addEventListener("change", fillStockForm);
document.getElementById("stockForm").addEventListener("submit", async e => {
  e.preventDefault();
  const pid = document.getElementById("stStyle").value, color = document.getElementById("stColor").value, size = document.getElementById("stSize").value;
  const qty = Math.round(Number(document.getElementById("stQty").value) || 0);
  if (!byId[pid] || qty < 1) return setStatus("invStatus", "Pick a style and a quantity of at least 1.");
  const k = skuKey(pid, color, size), inv = inventory[k] || { keep: 0, onHand: 0 };
  const next = { ...inv, pid, name: byId[pid].name, color, size, onHand: (Number(inv.onHand) || 0) + qty, updatedAt: Date.now() };
  try { await saveInv(k, next); setStatus("invStatus", `Added ${qty} × ${byId[pid].name} (${color}, ${size}).`); }
  catch (err) { setStatus("invStatus", writeErr(err)); }
  renderManager();
});

/* drops & settings */
document.getElementById("dColors").innerHTML = Object.keys(PALETTE).map((c, i) => `<label><input type="checkbox" value="${esc(c)}" ${i < 2 ? "checked" : ""}> ${esc(c)}</label>`).join("");
function dropDraft() {
  const close = document.getElementById("dClose").value;
  return { name: document.getElementById("dName").value.trim(), price: Math.round(Number(document.getElementById("dPrice").value) || 0),
    type: document.getElementById("dType").value, art: document.getElementById("dArt").value, text: document.getElementById("dText").value.trim() || "CHAPIN",
    colors: [...document.querySelectorAll("#dColors input:checked")].map(i => i.value), details: document.getElementById("dDetails").value.trim(),
    closesAt: close ? new Date(close + "T23:59:59").getTime() : null };
}
function renderDropPrev() { const dd = dropDraft(); const p = dropProduct({ id: "preview", ...dd, print_text: dd.text }); document.getElementById("dropPrev").innerHTML = garment(p, p.variants[0]); }
document.getElementById("dropForm").addEventListener("input", renderDropPrev);
document.getElementById("dropForm").addEventListener("submit", async e => {
  e.preventDefault();
  const d = dropDraft();
  if (!d.name) return setStatus("dropStatus", "Give the drop a name.");
  if (d.price < 1) return setStatus("dropStatus", "Set a price.");
  if (!d.colors.length) return setStatus("dropStatus", "Pick at least one color.");
  if (d.closesAt && d.closesAt < Date.now()) return setStatus("dropStatus", "The closing date is in the past.");
  try { await must(sb.from("drops").insert({ name: d.name, price: d.price, type: d.type, art: d.art, print_text: d.text, colors: d.colors, details: d.details, closes_at: d.closesAt ? new Date(d.closesAt).toISOString() : null, open: true })); refresh(); setStatus("dropStatus", `${d.name} is live in the shop.`); e.target.reset(); renderDropPrev(); }
  catch (err) { setStatus("dropStatus", writeErr(err)); }
});
function renderDropList() {
  const sold = {};
  preorders.forEach(o => (o.items || []).forEach(l => { sold[l.pid] = sold[l.pid] || [0, 0]; sold[l.pid][0] += l.qty; sold[l.pid][1] += linePrice(l) * l.qty; }));
  document.getElementById("dropList").innerHTML = drops.length ? [...drops].sort((a, b) => (ms(b.created_at) || 0) - (ms(a.created_at) || 0)).map(d => {
    const p = dropProduct(d), s = sold[p.id] || [0, 0], live = dropIsLive(p);
    return `<div class="drop-row"><div><b>${esc(p.name)}</b> · ${money(p.price)}<br><span class="hint" style="margin:0">${live ? "Live" : "Closed"}${p.closesAt ? " · closes " + esc(shortDate(p.closesAt)) : ""} · ${s[0]} sold · ${money(s[1])}</span></div>
      <div class="acts"><button class="linkish" type="button" data-dtoggle="${esc(d.id)}">${p.live ? "Close" : "Reopen"}</button><button class="linkish" type="button" data-ddel="${esc(d.id)}">Delete</button></div></div>`;
  }).join("") : `<p class="hint">No drops yet. Launch one with the form.</p>`;
}
let delArmed = null;
document.getElementById("dropList").addEventListener("click", async e => {
  const t = e.target.closest("[data-dtoggle]"), x = e.target.closest("[data-ddel]");
  try {
    if (t) { const d = drops.find(z => z.id === t.dataset.dtoggle); if (d) { await must(sb.from("drops").update({ open: d.open === false }).eq("id", d.id)); refresh(); } }
    if (x) {
      if (delArmed !== x.dataset.ddel) { delArmed = x.dataset.ddel; x.textContent = "Tap again to delete"; setTimeout(() => { delArmed = null; renderDropList(); }, 4000); return; }
      delArmed = null; await must(sb.from("drops").delete().eq("id", x.dataset.ddel)); refresh();
    }
  } catch (err) { setStatus("dropStatus", writeErr(err)); }
});
function fillSettingsForm() {
  document.getElementById("setOpen").checked = settings.open !== false;
  document.getElementById("setPickup").value = settings.pickup || "";
  document.getElementById("setPay").value = settings.payLink || "";
}
document.getElementById("setForm").addEventListener("submit", async e => {
  e.preventDefault();
  const pay = document.getElementById("setPay").value.trim();
  if (pay && !/^https:\/\//i.test(pay)) return setStatus("setStatus", "The pay-ahead link has to start with https://");
  const next = { open: document.getElementById("setOpen").checked, pickup: document.getElementById("setPickup").value.trim(), payLink: pay, updatedAt: Date.now() };
  try { await must(sb.from("settings").update({ open: next.open, pickup: next.pickup, pay_link: next.payLink, updated_at: new Date().toISOString() }).eq("id", 1)); refresh(); setStatus("setStatus", "Settings saved. Buyers see them right away."); }
  catch (err) { setStatus("setStatus", writeErr(err)); }
});

function renderManager() {
  if (!isStaff) return;
  renderDash(); renderOrdersTbl(); renderInv(); renderDropList(); fillStockForm();
}

/* ================= loading data ================= */
const mapOrder = o => ({ id: o.user_id, name: o.name, grade: o.grade, note: o.note, items: o.items || [], total: o.total,
  agreedToPay: o.agreed_to_pay, agreedAt: ms(o.agreed_at), createdAt: ms(o.created_at), updatedAt: ms(o.updated_at) });
const mapStatus = s => ({ stage: s.stage, paid: s.paid, method: s.method, paidAmount: s.paid_amount, paidAt: ms(s.paid_at), pickedUpAt: ms(s.picked_up_at), stockDeducted: s.stock_deducted });
const mapInv = i => ({ pid: i.pid, name: i.name, color: i.color, size: i.size, onHand: i.on_hand, keep: i.keep });
async function saveInv(k, v) {
  await must(sb.from("inventory").upsert({ sku: k, pid: v.pid, name: v.name || "", color: v.color, size: v.size,
    on_hand: Math.round(Number(v.onHand) || 0), keep: Math.max(0, Math.round(Number(v.keep) || 0)), updated_at: new Date().toISOString() }));
  inventory[k] = { ...v };
}
async function loadPublic() {
  const [d, s] = await Promise.all([sb.from("drops").select("*"), sb.from("settings").select("*").eq("id", 1).maybeSingle()]);
  if (!d.error) drops = d.data || [];
  if (!s.error && s.data) settings = { open: s.data.open !== false, pickup: s.data.pickup || "", payLink: s.data.pay_link || "" };
  rebuildProducts(); renderTicker(); renderFilters(); renderGrid(); renderCart();
  if (isOwner) fillSettingsForm();
}
async function loadIdeas() {
  if (!isMember) { suggestions = []; voteDocs = {}; renderSugg(); return; }
  const [s, v] = await Promise.all([sb.from("suggestions").select("*").order("created_at", { ascending: false }).limit(300), sb.from("votes").select("*")]);
  if (!s.error) suggestions = (s.data || []).map(x => ({ id: x.id, text: x.text, kind: x.kind, by: x.author, createdAt: ms(x.created_at) }));
  if (!v.error) { voteDocs = {}; (v.data || []).forEach(x => { (voteDocs[x.user_id] = voteDocs[x.user_id] || []).push(x.suggestion_id); }); }
  renderSugg(); renderManager();
}
async function loadMine() {
  if (!me) { savedOrder = null; myStatus = null; renderCart(); return; }
  const [o, s] = await Promise.all([sb.from("preorders").select("*").eq("user_id", me).maybeSingle(), sb.from("order_status").select("*").eq("user_id", me).maybeSingle()]);
  const first = !savedOrder;
  savedOrder = o.data ? mapOrder(o.data) : null;
  myStatus = s.data ? mapStatus(s.data) : null;
  if (savedOrder && first) {
    if (!cart.length) { cart = slim(savedOrder.items); saveLocal(); }
    document.getElementById("buyerName").value ||= savedOrder.name || "";
    const g = document.getElementById("buyerGrade");
    if (savedOrder.grade && !g.value) {
      if (![...g.options].some(x => x.value === savedOrder.grade)) g.add(new Option(savedOrder.grade, savedOrder.grade));
      g.value = savedOrder.grade;
    }
    document.getElementById("buyerNote").value ||= savedOrder.note || "";
    if (savedOrder.agreedToPay && sameItems(savedOrder.items, cartLines())) document.getElementById("agreePay").checked = true;
  }
  document.getElementById("cancelBtn").hidden = !savedOrder;
  renderCart();
}
async function loadStaff() {
  if (!isStaff) return;
  const [p, s, i] = await Promise.all([sb.from("preorders").select("*"), sb.from("order_status").select("*"), sb.from("inventory").select("*")]);
  if (!p.error) preorders = (p.data || []).map(mapOrder);
  if (!s.error) { statuses = {}; (s.data || []).forEach(x => { statuses[x.user_id] = mapStatus(x); }); }
  if (!i.error) { inventory = {}; (i.data || []).forEach(x => { inventory[x.sku] = mapInv(x); }); }
  renderManager();
}
let refreshTimer = null;
function refresh() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => { loadPublic(); loadIdeas(); loadMine(); loadStaff(); }, 250);
}

async function onSession(session) {
  const u = session && session.user;
  me = u ? u.id : null; myEmail = u ? String(u.email || "").toLowerCase() : "";
  role = null;
  if (me) { const r = await sb.from("staff").select("role").eq("email", myEmail).maybeSingle(); role = (r.data && r.data.role) || null; }
  isOwner = role === "owner"; isStaff = !!role; isMember = !!me && (myEmail.endsWith("@chapin.edu") || isStaff);
  if (me && !isMember) {
    await sb.auth.signOut();
    openAuth("Only @chapin.edu emails can use the Chapin Store. You've been signed out.");
    return;
  }
  renderAuthUi();
  document.getElementById("orders").hidden = !isStaff;
  document.getElementById("navOrders").hidden = !isStaff;
  document.querySelector('#mgrTabs [data-tab="drops"]').hidden = !isOwner;
  if (isStaff) {
    let t = "dash"; try { t = localStorage.getItem(TABKEY) || "dash"; } catch (e) {}
    if (t === "drops" && !isOwner) t = "dash";
    showTab(["dash", "ord", "inv", "drops"].includes(t) ? t : "dash");
    if (isOwner) fillSettingsForm();
  }
  if (me && authDlg.open) authDlg.close();
  loadIdeas(); loadMine(); loadStaff();
}

/* ---------- boot ---------- */
rebuildProducts(); renderFilters(); renderGrid(); renderCart(); renderSugg(); renderDropPrev(); renderAuthUi();
if (sb) {
  loadPublic();
  let lastUser;
  sb.auth.onAuthStateChange((event, session) => {
    const id = session && session.user ? session.user.id : null;
    if (id === lastUser && event !== "SIGNED_IN") return;
    lastUser = id;
    setTimeout(() => onSession(session), 0);
  });
  sb.channel("store")
    .on("postgres_changes", { event: "*", schema: "public" }, () => refresh())
    .subscribe();
  setInterval(refresh, 60000);
}
