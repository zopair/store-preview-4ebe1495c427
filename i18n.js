const I18N = {
 en:{dir:"ltr",lang:"العربية",
  banner:(b,d)=>`🛡️ Money-back guarantee: get ${b}% back within ${d} days, no questions asked.`,bannerLink:"Refund policy",
  tag:"Digital products, paid in crypto",heroT:"Software you can use today.",heroS:"Pay with USDT, USDC or BTC on the network you prefer. Delivery by email after the payment is confirmed on the blockchain.",
  t1:"Instant delivery",t1s:"Sent to your email after confirmation",t2:"Pay on your network",t2s:"ERC20, TRC20 or Bitcoin",t3:"Refund guarantee",t3s:"90% back within 7 days",t4:"Your data stays yours",t4s:"Tools run in your browser",
  prods:"Products",buy:"Buy now",pay:"Choose a payment network",email:"Email for delivery",emailPh:"you@example.com",
  btc:"Bitcoin amount is quoted at the current rate. Contact the store to confirm the BTC amount before you send.",
  send:(a,n)=>`Send exactly ${a} on ${n}`,addr:"Wallet address",copy:"Copy",copied:"Copied",
  warn:(a,n)=>`Send only ${a} on the ${n} network. Anything else can be lost for good.`,
  openLink:"Open secure payment page",linkNote:"You will pay on the payment provider's page. Come back and press \"I have paid\" afterwards.",ref:"Use your order number as the payment reference.",
  paid:"I have paid",txid:"Transaction ID (optional)",back:"Back",cancel:"Close",
  done:"Payment submitted",doneS:"We will confirm it on the blockchain and email your download link. Keep your order number.",order:"Order",
  badEmail:"Enter a valid email address.",
  refundT:"Refund request",refundP:(b,d,p)=>`Request a refund within ${d} days of purchase. ${p}% is deducted and you receive ${b}% back in the same coin.`,
  rOrder:"Order number",rEmail:"Email used at purchase",rPaid:"Price paid (USDT)",rWallet:"Your wallet address and network for the refund",rBtn:"Request refund",
  rOk:(a)=>`Request received. Refund amount: ${a} USDT equivalent. The store will send it to your wallet after checking your order.`,rFill:"Fill in all fields.",
  home:"Back to store",foot:"Demo storefront. Payments are confirmed manually until a payment gateway is connected.",refundLink:"Refund policy and request",support:"Support"},
 ar:{dir:"rtl",lang:"English",
  banner:(b,d)=>`🛡️ ضمان استرجاع الأموال: استرد ${b}% خلال ${d} أيام بدون أسئلة.`,bannerLink:"سياسة الاسترجاع",
  tag:"منتجات رقمية بالدفع بالعملات الرقمية",heroT:"برامج تستخدمها من اليوم.",heroS:"ادفع بعملة USDT أو USDC أو BTC على الشبكة التي تفضلها. يصلك المنتج على بريدك بعد تأكيد الدفع على البلوكتشين.",
  t1:"تسليم فوري",t1s:"يصل لبريدك بعد التأكيد",t2:"ادفع على شبكتك",t2s:"ERC20 أو TRC20 أو بيتكوين",t3:"ضمان الاسترجاع",t3s:"استرد 90% خلال 7 أيام",t4:"بياناتك ملكك",t4s:"الأدوات تعمل داخل متصفحك",
  prods:"المنتجات",buy:"اشترِ الآن",pay:"اختر شبكة الدفع",email:"البريد الإلكتروني لاستلام المنتج",emailPh:"you@example.com",
  btc:"مبلغ البيتكوين يُحسب بالسعر الحالي. تواصل مع المتجر لتأكيد المبلغ قبل الإرسال.",
  send:(a,n)=>`أرسل بالضبط ${a} على شبكة ${n}`,addr:"عنوان المحفظة",copy:"نسخ",copied:"تم النسخ",
  warn:(a,n)=>`أرسل ${a} فقط على شبكة ${n}. أي عملة أو شبكة أخرى قد تضيع نهائياً.`,
  openLink:"افتح صفحة الدفع الآمنة",linkNote:"ستدفع على صفحة مزود الدفع. عد بعدها واضغط \"لقد دفعت\".",ref:"اكتب رقم طلبك كمرجع للدفع.",
  paid:"لقد دفعت",txid:"رقم المعاملة (اختياري)",back:"رجوع",cancel:"إغلاق",
  done:"تم إرسال الدفع",doneS:"سنؤكده على البلوكتشين ونرسل رابط التحميل لبريدك. احتفظ برقم الطلب.",order:"الطلب",
  badEmail:"أدخل بريداً إلكترونياً صحيحاً.",
  refundT:"طلب استرجاع",refundP:(b,d,p)=>`اطلب الاسترجاع خلال ${d} أيام من الشراء. يُخصم ${p}% وتسترد ${b}% بنفس العملة.`,
  rOrder:"رقم الطلب",rEmail:"البريد المستخدم في الشراء",rPaid:"السعر المدفوع (USDT)",rWallet:"عنوان محفظتك والشبكة لاستلام الاسترجاع",rBtn:"اطلب الاسترجاع",
  rOk:(a)=>`تم استلام الطلب. مبلغ الاسترجاع: ما يعادل ${a} USDT. سيرسله المتجر إلى محفظتك بعد مراجعة طلبك.`,rFill:"املأ كل الحقول.",
  home:"العودة للمتجر",foot:"متجر تجريبي. يتم تأكيد المدفوعات يدوياً إلى حين ربط بوابة دفع.",refundLink:"سياسة الاسترجاع وطلبه",support:"الدعم"}
};
let LANG = localStorage.getItem("lang") || (window.STORE_CONFIG||{}).DEFAULT_LANG || "en";
const T = () => I18N[LANG];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=T().dir}
function toggleLang(){LANG=LANG==="en"?"ar":"en";localStorage.setItem("lang",LANG);applyLang();window.render&&window.render()}
