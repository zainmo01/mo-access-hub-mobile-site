import{n as e,t}from"./htmlText-CDCBuWfP.js";var n={cash:`كاش`,credit:`آجل`,visa:`فيزا`,card:`فيزا`,instapay:`انستا باي`,wallet:`محفظة`},r={box:`علبة`,strip:`شريط`,piece:`قرص`};function i(e){return e?n[e]||`محفظة`:``}var a=e=>{let t=Math.round(Number(e||0)*100)/100;return t%1==0?String(t):t.toFixed(2).replace(/0$/,``)};function o(n,o,s={}){let c=s.fmt||a,l=t,u=e(o.receipt_width,80),d=e(o.receipt_header_font_size,18),f=e(o.receipt_body_font_size,12),p=e(o.receipt_total_font_size,16),m=Math.max(9,Math.round(f*.85)),h=u<70,g=o.receipt_show_store_info!==!1,_=g&&s.showPharmacyName!==!1?(o.pharmacy_name||``).trim():``,v=g?(o.store_name||``).trim():``,y=g&&s.showStoreAddress!==!1?(o.store_address||``).trim():``,b=g&&s.showStorePhone!==!1?(o.store_phone||``).trim():``,x=_||v,S=_&&v&&v!==_?v:``,C=n.date instanceof Date?n.date:new Date(n.date),w=!Number.isNaN(C.getTime()),T=w?C.toLocaleDateString(s.locale||`ar-EG`,{year:`numeric`,month:`2-digit`,day:`2-digit`}):``,E=w?C.toLocaleTimeString(s.locale||`ar-EG`,{hour:`2-digit`,minute:`2-digit`}):``,D=n.title||`فاتورة بيع`,O=o.receipt_show_payment_method===!1?``:i(n.paymentMethod),k=o.receipt_show_customer!==!1&&n.customer&&(n.customer.name||``).trim()?n.customer:null,A=Number(n.discount||0),j=Number(n.extra||0),M=n.items.reduce((e,t)=>e+(Number(t.quantity)||0),0),N=o.receipt_show_footer===!1?``:(o.footer_text||``).trim(),P=[[`رقم الفاتورة`,n.invoiceNumber],[`التاريخ`,T],[`الوقت`,E]];O&&P.push([`الدفع`,O]),n.cashierName&&P.push([`الكاشير`,n.cashierName]);let F=n.items.map((e,t)=>{let n=e.unit&&r[e.unit]?` ${r[e.unit]}`:``;return`<div class="it">
      <div class="it-name"><span class="it-n">${t+1}</span>${l(e.name)}</div>
      <div class="it-nums"><span class="muted">${l(c(Number(e.quantity)))}${n} × ${l(c(Number(e.unitPrice)))}</span><b>${l(c(Number(e.total)))}</b></div>
    </div>`}).join(``),I=[];return o.receipt_show_subtotal!==!1&&I.push(`<div class="kv"><span>المجموع</span><span>${l(c(Number(n.subtotal)))}</span></div>`),o.receipt_show_discount!==!1&&A>0&&I.push(`<div class="kv"><span>الخصم</span><span>− ${l(n.discountLabel||c(A))}</span></div>`),j>0&&I.push(`<div class="kv"><span>إضافة</span><span>+ ${l(c(j))}</span></div>`),`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${l(D)} ${l(n.invoiceNumber)}</title>
<style>
  @page{size:${u}mm auto;margin:0}
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{background:#fff}
  body{width:${u}mm;max-width:${u}mm;padding:${h?`3mm 2.5mm`:`4mm 4mm`} ;font-family:'Segoe UI',Tahoma,'Noto Sans Arabic',Arial,sans-serif;font-size:${f}px;line-height:1.45;color:#000;-webkit-print-color-adjust:exact;print-color-adjust:exact;font-variant-numeric:tabular-nums}
  b,.b{font-weight:700}
  .muted{color:#222}
  .c{text-align:center}
  .hd{text-align:center;padding-bottom:2.5mm}
  .hd h1{font-size:${d}px;font-weight:800;letter-spacing:.2px;line-height:1.25}
  .hd h2{font-size:${Math.round(d*.72)}px;font-weight:600;margin-top:.5mm}
  .hd p{font-size:${m}px;margin-top:.6mm}
  .rule{border:0;border-top:1px solid #000;margin:2mm 0}
  .rule.dash{border-top:1px dashed #000}
  .rule.thick{border-top:2px solid #000}
  .tag{display:block;margin:0 auto 2mm;width:max-content;padding:.8mm 4mm;border:1.5px solid #000;border-radius:999px;font-weight:700;font-size:${Math.round(f*1.02)}px}
  .meta{display:grid;grid-template-columns:auto 1fr;column-gap:3mm;row-gap:.4mm;font-size:${m+1}px}
  .meta dt{color:#222}
  .meta dd{text-align:left;font-weight:700;direction:ltr;unicode-bidi:plaintext}
  .meta dd.ar{direction:rtl;text-align:left}
  .box{border:1px solid #000;border-radius:1.5mm;padding:1.5mm 2.5mm;margin-top:2mm;font-size:${m+1}px}
  .box .lbl{font-size:${m}px;color:#222}
  .th{display:flex;justify-content:space-between;font-size:${m}px;font-weight:700;padding-bottom:1mm;border-bottom:1px solid #000}
  .it{padding:1.4mm 0;border-bottom:1px dotted #000}
  .it:last-child{border-bottom:0}
  .it-name{font-weight:700;display:flex;gap:1.5mm;align-items:baseline;word-break:break-word}
  .it-n{flex:none;min-width:4mm;font-size:${m}px;font-weight:600;color:#222}
  .it-nums{display:flex;justify-content:space-between;font-size:${m+1}px;padding-inline-start:5.5mm;margin-top:.3mm}
  .kv{display:flex;justify-content:space-between;padding:.4mm 0}
  .grand{display:flex;justify-content:space-between;align-items:center;margin-top:1.5mm;padding:2mm 3mm;border:2px solid #000;border-radius:2mm}
  .grand span{font-weight:700;font-size:${Math.round(f*1.05)}px}
  .grand b{font-size:${p}px;font-weight:800}
  .grand small{font-size:${m}px;font-weight:600;margin-inline-start:1mm}
  .count{font-size:${m}px;text-align:center;margin-top:1.5mm;color:#222}
  .ft{text-align:center;margin-top:3mm;font-size:${m+1}px;font-weight:600}
  .cut{text-align:center;margin-top:3mm;font-size:${Math.max(8,m-1)}px;color:#222;letter-spacing:.5px}
</style></head><body>
${x?`<header class="hd">
  <h1>${l(x)}</h1>
  ${S?`<h2>${l(S)}</h2>`:``}
  ${y?`<p>${l(y)}</p>`:``}
  ${b?`<p>ت: <span dir="ltr">${l(b)}</span></p>`:``}
</header>`:``}
<span class="tag">${l(D)}</span>
<dl class="meta">${P.map(([e,t])=>`<dt>${l(e)}</dt><dd${e===`الدفع`||e===`الكاشير`?` class="ar"`:``}>${l(t)}</dd>`).join(``)}</dl>
${k?`<div class="box"><div class="lbl">العميل</div><div class="b">${l(k.name)}</div>${k.phone?`<div dir="ltr" style="text-align:right">${l(k.phone)}</div>`:``}${k.address?`<div>${l(k.address)}</div>`:``}</div>`:``}
<hr class="rule">
<div class="th"><span>الصنف</span><span>الإجمالي</span></div>
${F}
<hr class="rule">
${I.join(``)}
<div class="grand"><span>الإجمالي المطلوب</span><b>${l(c(Number(n.total)))}<small>ج.م</small></b></div>
<div class="count">عدد الأصناف: ${l(c(n.items.length))} · إجمالي الكمية: ${l(c(M))}</div>
${N?`<div class="ft">${l(N)}</div>`:``}
<hr class="rule dash">
<div class="cut">Trenza</div>
</body></html>`}export{o as t};