const C = window.STORE_CONFIG;
let PRODUCTS = [];
const WALLETS = (C.WALLETS||[]).filter(w=>w.address);
const walletNote = w => w.asset==="USDT"||w.asset==="USDC" ? "Send exactly "+cur.price.toFixed(2)+" "+w.asset : "Send the equivalent of "+cur.price.toFixed(2)+" USDT at the current rate (confirm the amount with the store first)";
const $ = s => document.querySelector(s);
$("#banner").textContent = C.MODE==="demo"
  ? "DEMO MODE: payments are simulated. Connect a Binance Pay merchant account to go live."
  : "LIVE MODE: payments go through Binance Pay.";
function renderGrid(){$("#grid").innerHTML = PRODUCTS.map(p=>`<div class="card"><div class="thumb" style="background:${p.bg}">${p.icon}</div>
<b>${p.name}</b><p>${p.desc}</p><div class="price">${p.price.toFixed(2)} ${C.CURRENCY}</div>
<button onclick="buy('${p.id}')">Buy with crypto</button></div>`).join("");}
fetch("products.json").then(r=>r.json()).then(p=>{PRODUCTS=p;renderGrid()});
const box = $("#box"), modal = $("#modal");
const close = () => modal.classList.remove("on");
let cur=null, method="binancepay";
function buy(id){
  cur = PRODUCTS.find(p=>p.id===id); method="binancepay";
  modal.classList.add("on"); renderMethods();
}
function refundText(){
  const R=C.REFUND||{}; if(!R.ENABLED) return "";
  const back=100-R.DEDUCTION_PERCENT;
  return `<p class="mut" style="border:1px solid var(--line);border-radius:8px;padding:8px">Instant refund: within ${R.WINDOW_DAYS} days you can request a refund of <b>${back}%</b> of the price (${R.DEDUCTION_PERCENT}% deduction). <a href="refund.html" style="color:var(--gold)">Request a refund</a></p>`;
}
function renderMethods(){
  box.innerHTML = `<h3>${cur.name}</h3><div class="price">${cur.price.toFixed(2)} ${C.CURRENCY}</div>
  <p class="mut">Choose how to pay</p>
  <button class="opt ${method==='binancepay'?'sel':''}" onclick="method='binancepay';renderMethods()"><b>Binance Pay</b><br><span class="mut">Pay from your Binance account (scan QR or Pay ID). No network fee.</span></button>
  ${WALLETS.length?`<button class="opt ${method==='wallet'?'sel':''}" onclick="method='wallet';renderMethods()"><b>Crypto wallet</b><br><span class="mut">Send ${C.CURRENCY} from any wallet.</span></button>`:''}
  ${refundText()}<label class="mut">Email for delivery<br><input id="email" type="email" placeholder="you@example.com" style="width:100%;padding:9px;margin-top:4px;border-radius:8px;border:1px solid var(--line);background:#1e2329;color:#fff"></label>
  <p><button onclick="pay()">Continue to payment</button> <button class="sec" onclick="close()">Cancel</button></p>`;
}
function qrHtml(seed){let h=0;for(const ch of seed)h=(h*31+ch.charCodeAt(0))>>>0;let s="";
  for(let i=0;i<441;i++){h=(h*1103515245+12345)>>>0;s+=`<i class="${(h>>16)&1?'':'w'}"></i>`}return `<div class="qr">${s}</div>`}
async function pay(){
  const email=$("#email").value.trim();
  if(!/^\S+@\S+\.\S+$/.test(email)){alert("Enter a valid email");return}
  const orderNo="ORD"+Date.now();
  if(C.MODE==="live"){
    box.innerHTML="<p>Creating order…</p>";
    try{
      const r=await fetch(C.API_BASE+"/api/create-order",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({productId:cur.id,email,method})});
      const j=await r.json(); if(!j.checkoutUrl) throw new Error(j.error||"no checkout URL");
      location.href=j.checkoutUrl; return;
    }catch(e){box.innerHTML=`<p>Could not create the order: ${e.message}</p><button onclick="close()">Close</button>`;return}
  }
  // demo simulation
  let left=6;
  const draw=()=>{
    box.innerHTML=`<h3>${method==='binancepay'?'Binance Pay':'Send '+C.CURRENCY}</h3>
    <p class="mut">Order <code>${orderNo}</code> · ${cur.price.toFixed(2)} ${C.CURRENCY}</p>
    ${method==='binancepay'?qrHtml(orderNo)+'<p class="mut">Scan with the Binance app (simulated QR).</p>'
      :`${WALLETS.map(w=>`<p class="mut">${walletNote(w)}<br>Asset: ${w.asset} · Network: ${w.network}<br>Address:<br><code>${w.address}</code></p>`).join("")}`}
    <p>Waiting for payment… <b>${left}</b>s <span class="mut">(demo auto-confirms)</span></p>`;
  };
  draw();
  const t=setInterval(()=>{left--;if(left>0){draw();return}clearInterval(t);
    box.innerHTML=`<h3 class="ok">✔ Payment confirmed (simulated)</h3>
    <p>Order <code>${orderNo}</code> paid. A download link for <b>${cur.name}</b> would be sent to ${email}.</p>
    <p><button onclick="close()">Close</button></p>`},1000);
}
