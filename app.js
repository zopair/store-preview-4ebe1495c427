const C = window.STORE_CONFIG, $ = s => document.querySelector(s);
const WALLETS = (C.WALLETS || []).filter(w => w.address);
let PRODUCTS = [], cur = null, wallet = null, orderNo = null, email = "";
const R = C.REFUND || {};
const L = p => LANG === "ar" ? (p.name_ar || p.name) : p.name;
const D = p => LANG === "ar" ? (p.desc_ar || p.desc) : p.desc;
const ML = m => LANG === "ar" ? (m.label_ar || m.label) : m.label;
const LINKS = () => (C.LINK_METHODS || []).filter(m => cur && ((m.urls && m.urls[cur.id]) || m.url));
const linkUrl = m => (m.urls && m.urls[cur.id]) || m.url;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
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
  $("#foot").innerHTML = `<a href="refund.html">${t.refundLink}</a>${C.SUPPORT_EMAIL ? ` · <a href="mailto:${esc(C.SUPPORT_EMAIL)}">${t.support}</a>` : ""}<br>${t.foot}`;
  if ($("#modal").classList.contains("on")) step();
}
let stage = "net";
function buy(id) { cur = PRODUCTS.find(p => p.id === id); wallet = null; stage = "net"; $("#modal").classList.add("on"); step(); }
function closeM() { $("#modal").classList.remove("on"); }
function step() {
  const t = T(), box = $("#box");
  if (stage === "net") {
    box.innerHTML = `<h3>${esc(L(cur))}</h3><div class="price">${cur.price.toFixed(2)} <small>${C.CURRENCY}</small></div>
      <p class="mut" style="margin-top:14px">${t.email}</p>
      <input id="email" type="email" value="${esc(email)}" placeholder="${t.emailPh}" oninput="email=this.value">
      <p class="mut">${t.pay}</p>
      ${WALLETS.map((w, i) => `<button class="net" onclick="pick(${i})">${w.asset}<span>${w.network}</span></button>`).join("")}
      ${LINKS().map((m, i) => `<button class="net" onclick="pickX('link',${i})">${esc(ML(m))}<span>${LANG==="ar"?"دفع إلكتروني":"Online"}</span></button>`).join("")}
      ${(C.MANUAL_METHODS||[]).map((m, i) => `<button class="net" onclick="pickX('manual',${i})">${esc(ML(m))}<span>${LANG==="ar"?"يدوي":"Manual"}</span></button>`).join("")}
      <div class="row"><button class="sec" onclick="closeM()">${t.cancel}</button></div>`;
  } else if (stage === "addr") {
    const w = wallet, stable = w.asset !== "BTC";
    box.innerHTML = `<h3>${w.asset} · ${w.network}</h3><p class="mut">${t.order} <b>${orderNo}</b></p>
      <p><b>${stable ? t.send(cur.price.toFixed(2) + " " + w.asset, w.network) : t.send("≈ " + cur.price.toFixed(2) + " USDT (BTC)", w.network)}</b></p>
      ${stable ? "" : `<div class="warn">${t.btc}</div>`}
      <p class="mut">${t.addr}</p><div class="addr"><code id="ad">${esc(w.address)}</code><button class="sec" onclick="cp()" id="cpb">${t.copy}</button></div>
      <div class="warn">${t.warn(w.asset, w.network)}</div>
      <p class="mut">${t.txid}</p><input id="tx" placeholder="0x… / hash">
      <div class="row"><button class="cta" onclick="paid()">${t.paid}</button><button class="sec" onclick="stage='net';step()">${t.back}</button></div>`;
  } else if (stage === "x") {
    const m = extra, link = m.kind === "link";
    box.innerHTML = `<h3>${esc(ML(m))}</h3><p class="mut">${t.order} <b>${orderNo}</b> · ${cur.price.toFixed(2)} ${C.CURRENCY}</p>
      ${link ? `<p class="mut">${t.linkNote}</p><p><a class="cta" style="display:block;text-align:center;text-decoration:none;padding:12px;border-radius:10px" href="${esc(linkUrl(m))}" target="_blank" rel="noopener noreferrer">${t.openLink}</a></p>`
             : `<div class="addr"><code style="white-space:pre-wrap;text-align:start">${esc(LANG==="ar"?(m.instructions_ar||m.instructions||""):(m.instructions||""))}</code></div>`}
      <div class="warn">${t.ref}</div>
      <div class="row"><button class="cta" onclick="paid()">${t.paid}</button><button class="sec" onclick="stage='net';step()">${t.back}</button></div>`;
  } else {
    box.innerHTML = `<h3 class="ok">✔ ${t.done}</h3><p>${t.doneS}</p><p class="mut">${t.order} <b>${orderNo}</b></p><div class="row"><button class="cta" onclick="closeM()">${t.cancel}</button></div>`;
  }
}
function pick(i) {
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) { alert(T().badEmail); return; }
  wallet = WALLETS[i]; orderNo = "ORD" + Date.now().toString(36).toUpperCase(); stage = "addr"; step();
}
let extra = null;
function pickX(kind, i) {
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) { alert(T().badEmail); return; }
  extra = Object.assign({ kind }, kind === "link" ? LINKS()[i] : C.MANUAL_METHODS[i]);
  orderNo = "ORD" + Date.now().toString(36).toUpperCase(); stage = "x"; step();
}
function cp() { navigator.clipboard?.writeText(wallet.address); $("#cpb").textContent = T().copied; }
function paid() { stage = "done"; step(); }
fetch("products.json?v=4").then(r => r.json()).then(p => { PRODUCTS = p; applyLang(); render(); });
