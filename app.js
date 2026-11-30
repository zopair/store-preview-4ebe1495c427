const C = window.STORE_CONFIG, $ = s => document.querySelector(s);
const WALLETS = (C.WALLETS || []).filter(w => w.address);
const API = C.API_BASE || "";
let PRODUCTS = [], cur = null, email = "", SRV = null, sel = "", ord = null, extra = null, wallet = null, stage = "pick", busy = false;
const R = C.REFUND || {};
const L = p => LANG === "ar" ? (p.name_ar || p.name) : p.name;
const D = p => LANG === "ar" ? (p.desc_ar || p.desc) : p.desc;
const ML = m => LANG === "ar" ? (m.label_ar || m.label) : m.label;
const LINKS = () => (C.LINK_METHODS || []).filter(m => cur && ((m.urls && m.urls[cur.id]) || m.url));
const linkUrl = m => (m.urls && m.urls[cur.id]) || m.url;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const localNo = () => "ORD" + Date.now().toString(36).toUpperCase();

// DEMO MODE (no server): every method is listed, provider methods are simulated, nothing is sent anywhere.
const DT = {
  en: { tag: "ready, activates when keys are linked", banner: "DEMO MODE: simulated. No real payment, no real provider call.", sim: "Simulated checkout", simNote: "On the live store this button sends the buyer to the provider's secure payment page. Here it is only a simulation.", simBtn: "Simulate successful payment", doneDemo: "Demo only: no payment was made. On the live store the order is confirmed automatically and the download link is delivered.", instr: "Demo: the owner's account details appear here, and the order is confirmed by the owner in the admin page.", prov: { stripe: "Stripe", paypal: "PayPal", binance: "Binance Pay" } },
  ar: { tag: "جاهز، يعمل عند ربط المفاتيح", banner: "وضع تجريبي: محاكاة فقط. لا دفع حقيقي ولا اتصال بأي مزود.", sim: "دفع تجريبي (محاكاة)", simNote: "في المتجر الفعلي هذا الزر ينقل المشتري إلى صفحة الدفع الآمنة لدى المزود. هنا مجرد محاكاة.", simBtn: "محاكاة دفع ناجح", doneDemo: "تجربة فقط: لم يتم أي دفع. في المتجر الفعلي يتأكد الطلب تلقائياً ويصل رابط التحميل.", instr: "تجريبي: تظهر هنا بيانات حساب صاحب المتجر، ويؤكد الطلب من لوحة الأدمن.", prov: { stripe: "Stripe", paypal: "PayPal", binance: "Binance Pay" } }
};
const DM = [["stripe","o","mCard"],["paypal","o","mPaypal"],["binance","o","mBinance"]];
const DEMO_MANUAL = [["Payment link (card checkout page)","رابط دفع (صفحة بطاقة)","o"],["Bank transfer","تحويل بنكي","m"],["Wise / Payoneer","Wise / Payoneer","m"],["Cash App / Zelle / Venmo","Cash App / Zelle / Venmo","m"],["InstaPay / mobile wallets","إنستاباي / محافظ الموبايل","m"]];
// Payment methods shown in the dropdown. Server methods appear only when the store server reports its keys are set.
function methods() {
  const t = T(), out = [];
  if (SRV) {
    if (SRV.stripe) out.push({ key: "stripe", g: "o", label: t.mCard, auto: true });
    if (SRV.paypal) out.push({ key: "paypal", g: "o", label: t.mPaypal, auto: true });
    if (SRV.binance) out.push({ key: "binance", g: "o", label: t.mBinance, auto: true });
  }
  if (!SRV) { const d = DT[LANG]; DM.forEach(x => out.push({ key: x[0], g: x[1], label: t[x[2]] + " · " + d.tag, demo: true })); }
  LINKS().forEach((m, i) => out.push({ key: "link:" + i, g: "o", label: ML(m), kind: "link", i }));
  WALLETS.forEach((w, i) => out.push({ key: "wallet:" + i, g: "c", label: `${w.asset} · ${w.network}`, kind: "wallet", i }));
  (C.MANUAL_METHODS || []).forEach((m, i) => out.push({ key: "manual:" + i, g: "m", label: ML(m), kind: "manual", i }));
  if (!SRV && !(C.MANUAL_METHODS || []).length && !LINKS().length) DEMO_MANUAL.forEach((x, i) => out.push({ key: "dm:" + i, g: x[2], label: (LANG === "ar" ? x[1] : x[0]) + " · " + DT[LANG].tag, demo: true, kind: "manual", dm: i }));
  return out;
}
function render() {
  const t = T();
  $("#sn").textContent = C.STORE_NAME; $("#lang").textContent = t.lang;
  $("#guar").innerHTML = R.ENABLED ? `${t.banner(100 - R.DEDUCTION_PERCENT, R.WINDOW_DAYS)}<a href="refund.html">${t.bannerLink}</a>` : "";
  $("#guar").style.display = R.ENABLED ? "" : "none";
  $("#tag").textContent = t.tag; $("#heroT").textContent = t.heroT; $("#heroS").textContent = t.heroS;
  const refundSub = R.ENABLED ? (LANG === "ar" ? `استرد ${100 - R.DEDUCTION_PERCENT}% خلال ${R.WINDOW_DAYS} أيام` : `${100 - R.DEDUCTION_PERCENT}% back within ${R.WINDOW_DAYS} days`) : "";
  $("#trust").innerHTML = [["⚡", t.t1, t.t1s], ["🔗", t.t2, t.t2s], ["🛡️", t.t3, refundSub], ["🔒", t.t4, t.t4s]]
    .map(x => `<div><span style="font-size:22px">${x[0]}</span><b>${x[1]}</b><small>${x[2]}</small></div>`).join("");
  $("#prodsT").textContent = t.prods;
  $("#grid").innerHTML = PRODUCTS.map(p => `<div class="card"><div class="thumb" style="background:${p.bg}">${p.image ? `<img src="${esc(p.image)}?v=1" alt="${esc(L(p))}" loading="lazy" onerror="this.replaceWith(document.createTextNode('${p.icon}'))">` : p.icon}</div>
    <div class="cb"><b>${esc(L(p))}</b><p>${esc(D(p))}</p><div class="price">${p.price.toFixed(2)} <small>${C.CURRENCY}</small></div>
    <button class="cta" onclick="buy('${p.id}')">${t.buy}</button></div></div>`).join("");
  $("#foot").innerHTML = `<a href="refund.html">${t.refundLink}</a>${C.SUPPORT_EMAIL ? ` · <a href="mailto:${esc(C.SUPPORT_EMAIL)}">${t.support}</a>` : ""}<br>${SRV ? "" : t.foot}`;
  if ($("#modal").classList.contains("on")) step();
}
function buy(id) { cur = PRODUCTS.find(p => p.id === id); stage = "pick"; ord = null; $("#modal").classList.add("on"); step(); }
function closeM() { $("#modal").classList.remove("on"); }
const dots = n => `<div class="steps">${[1, 2, 3].map(i => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</div>`;
function step() {
  const t = T(), box = $("#box");
  if (stage === "pick") {
    const ms = methods(), grp = { o: t.gOnline, c: t.gCrypto, m: t.gOther };
    box.innerHTML = `${SRV ? "" : `<div class="warn">${DT[LANG].banner}</div>`}${dots(1)}<h3>${esc(L(cur))}</h3><div class="price">${cur.price.toFixed(2)} <small>${C.CURRENCY}</small></div>
      <label class="lb" style="margin-top:14px">${t.email}</label>
      <input id="email" type="email" value="${esc(email)}" placeholder="${t.emailPh}" oninput="email=this.value" autocomplete="email">
      <label class="lb">${t.pmLabel}</label>
      <select id="pm" onchange="sel=this.value"><option value="">${t.pmPh}</option>
        ${["o", "c", "m"].map(g => ms.some(m => m.g === g) ? `<optgroup label="${grp[g]}">${ms.filter(m => m.g === g).map(m => `<option value="${m.key}" ${m.key === sel ? "selected" : ""}>${esc(m.label)}</option>`).join("")}</optgroup>` : "").join("")}
      </select>
      <p class="warn" id="perr" style="display:none"></p>
      <div class="row"><button class="cta" style="flex:1" onclick="goPay()" ${busy ? "disabled" : ""}>${busy ? t.creating : t.cont}</button><button class="sec" onclick="closeM()">${t.cancel}</button></div>`;
  } else if (stage === "addr") {
    const w = wallet, stable = w.asset !== "BTC";
    box.innerHTML = `${dots(2)}<h3>${w.asset} · ${w.network}</h3><p class="mut">${t.order} <b>${ord.id}</b></p>
      <p><b>${stable ? t.send(cur.price.toFixed(2) + " " + w.asset, w.network) : t.send("≈ " + cur.price.toFixed(2) + " USDT (BTC)", w.network)}</b></p>
      ${stable ? "" : `<div class="warn">${t.btc}</div>`}
      <p class="mut">${t.addr}</p><div class="addr"><code id="ad">${esc(w.address)}</code><button class="sec" onclick="cp()" id="cpb">${t.copy}</button></div>
      <div class="warn">${t.warn(w.asset, w.network)}</div>
      <p class="mut">${t.txid}</p><input id="tx" placeholder="0x… / hash">
      <div class="row"><button class="cta" onclick="paid()">${t.paid}</button><button class="sec" onclick="stage='pick';step()">${t.back}</button></div>`;
  } else if (stage === "demo") {
    const d = DT[LANG];
    box.innerHTML = `<div class="warn">${d.banner}</div>${dots(2)}<h3>${esc(ML(extra))}</h3><p class="mut">${t.order} <b>${ord.id}</b> · ${cur.price.toFixed(2)} ${C.CURRENCY}</p><div class="panel"><b>${d.sim}</b><p class="mut">${d.simNote}</p></div>
      <div class="row"><button class="cta" onclick="paid()">${d.simBtn}</button><button class="sec" onclick="stage='pick';step()">${t.back}</button></div>`;
  } else if (stage === "x") {
    const m = extra, link = m.kind === "link";
    box.innerHTML = `${dots(2)}<h3>${esc(ML(m))}</h3><p class="mut">${t.order} <b>${ord.id}</b> · ${cur.price.toFixed(2)} ${C.CURRENCY}</p>
      ${link ? `<p class="mut">${t.linkNote}</p><a class="cta" href="${esc(linkUrl(m))}" target="_blank" rel="noopener noreferrer">${t.openLink}</a>`
             : `<div class="addr"><code style="white-space:pre-wrap;text-align:start">${esc(m.demo ? DT[LANG].instr : LANG === "ar" ? (m.instructions_ar || m.instructions || "") : (m.instructions || ""))}</code></div>`}
      <div class="warn">${t.ref}</div>
      <div class="row"><button class="cta" onclick="paid()">${t.paid}</button><button class="sec" onclick="stage='pick';step()">${t.back}</button></div>`;
  } else {
    box.innerHTML = `${dots(3)}<h3 class="ok">✔ ${t.done}</h3><p>${SRV ? t.doneSrv : (ord.demo ? DT[LANG].doneDemo : t.doneS)}</p><p class="mut">${t.order} <b>${ord.id}</b></p>
      <div class="row">${SRV && ord.token ? `<a class="cta" style="flex:1" href="order.html?id=${ord.id}&t=${ord.token}">${t.track}</a>` : ""}<button class="sec" onclick="closeM()">${t.cancel}</button></div>`;
  }
}
async function api(path, body) {
  const r = await fetch(API + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || "error"); return j;
}
function perr(msg) { const e = $("#perr"); if (e) { e.style.display = ""; e.textContent = msg; } }
async function goPay() {
  const t = T();
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) { perr(t.badEmail); return; }
  const m = methods().find(x => x.key === sel); if (!m) { perr(t.pickPm); return; }
  if (SRV && m.auto) {
    busy = true; step();
    try { const o = await api("/api/orders", { productId: cur.id, email: email.trim(), method: m.key, lang: LANG }); location.href = o.redirectUrl; }
    catch (e) { busy = false; step(); perr(t.err); }
    return;
  }
  ord = { id: localNo() };
  if (m.demo) {
    ord.demo = true;
    if (m.dm !== undefined) { extra = { kind: "manual", demo: true, label: DEMO_MANUAL[m.dm][0], label_ar: DEMO_MANUAL[m.dm][1] }; stage = "x"; }
    else { extra = { label: t[DM.find(x => x[0] === m.key)[2]], label_ar: t[DM.find(x => x[0] === m.key)[2]] }; stage = "demo"; }
    step(); return;
  }
  if (SRV) {
    busy = true; step();
    try {
      const detail = m.kind === "wallet" ? { asset: WALLETS[m.i].asset, network: WALLETS[m.i].network } : { methodId: (m.kind === "link" ? LINKS()[m.i] : C.MANUAL_METHODS[m.i]).id };
      const o = await api("/api/orders", { productId: cur.id, email: email.trim(), method: m.kind, lang: LANG, detail }); ord = { id: o.orderId, token: o.token };
    } catch (e) { busy = false; step(); perr(t.err); return; }
    busy = false;
  }
  if (m.kind === "wallet") { wallet = WALLETS[m.i]; stage = "addr"; }
  else { extra = Object.assign({ kind: m.kind }, m.kind === "link" ? LINKS()[m.i] : C.MANUAL_METHODS[m.i]); stage = "x"; }
  step();
}
function cp() { navigator.clipboard?.writeText(wallet.address); $("#cpb").textContent = T().copied; }
async function paid() {
  if (SRV && ord.token) { try { await api(`/api/orders/${ord.id}/claim`, { token: ord.token, txid: $("#tx")?.value || "" }); } catch (e) { alert(T().err); return; } }
  stage = "done"; step();
}
async function detect() { try { const r = await fetch(API + "/api/methods", { cache: "no-store" }); if (r.ok && (r.headers.get("content-type") || "").includes("json")) SRV = await r.json(); } catch {} }
Promise.all([fetch("products.json?v=6").then(r => r.json()), detect()]).then(([p]) => { PRODUCTS = p; applyLang(); render(); });
