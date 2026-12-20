import{i as e,n as t,r as n,t as r}from"./htmlText-BfwFhty7.js";var i={cash:`كاش`,credit:`آجل`,visa:`فيزا`,card:`فيزا`,instapay:`انستا باي`,wallet:`محفظة`},a={box:`علبة`,strip:`شريط`,piece:`قرص`};function o(e){return e?i[e]||`محفظة`:``}var s=e=>{let t=Math.round(Number(e||0)*100)/100;return t%1==0?String(t):t.toFixed(2).replace(/0$/,``)};function c(t,i,c={}){let l=c.fmt||s,u=r,d=n(i.receipt_width,80),f=n(i.receipt_header_font_size,18),p=n(i.receipt_body_font_size,12),m=n(i.receipt_total_font_size,16),h=Math.max(9,Math.round(p*.85)),g=e(d),_=d<70,v=i.receipt_show_store_info!==!1,y=v&&c.showPharmacyName!==!1?(i.pharmacy_name||``).trim():``,b=v?(i.store_name||``).trim():``,x=v&&c.showStoreAddress!==!1?(i.store_address||``).trim():``,S=v&&c.showStorePhone!==!1?(i.store_phone||``).trim():``,C=y||b,w=y&&b&&b!==y?b:``,T=t.date instanceof Date?t.date:new Date(t.date),E=!Number.isNaN(T.getTime()),D=E?T.toLocaleDateString(c.locale||`ar-EG`,{year:`numeric`,month:`2-digit`,day:`2-digit`}):``,O=E?T.toLocaleTimeString(c.locale||`ar-EG`,{hour:`2-digit`,minute:`2-digit`}):``,k=t.title||`فاتورة بيع`,A=i.receipt_show_payment_method===!1?``:o(t.paymentMethod),j=i.receipt_show_customer!==!1&&t.customer&&(t.customer.name||``).trim()?t.customer:null,M=Number(t.discount||0),N=Number(t.extra||0),P=t.items.reduce((e,t)=>e+(Number(t.quantity)||0),0),F=i.receipt_show_footer===!1?``:(i.footer_text||``).trim(),I=[[`رقم الفاتورة`,t.invoiceNumber],[`التاريخ`,D],[`الوقت`,O]];A&&I.push([`الدفع`,A]),t.cashierName&&I.push([`الكاشير`,t.cashierName]);let L=t.items.map((e,t)=>{let n=e.unit&&a[e.unit]?` ${a[e.unit]}`:``;return`<div class="it">
      <div class="it-name"><span class="it-n">${t+1}</span>${u(e.name)}</div>
      <div class="it-nums"><span class="muted">${u(l(Number(e.quantity)))}${n} × ${u(l(Number(e.unitPrice)))}</span><b>${u(l(Number(e.total)))}</b></div>
    </div>`}).join(``),R=[];return i.receipt_show_subtotal!==!1&&R.push(`<div class="kv"><span>المجموع</span><span>${u(l(Number(t.subtotal)))}</span></div>`),i.receipt_show_discount!==!1&&M>0&&R.push(`<div class="kv"><span>الخصم</span><span>− ${u(t.discountLabel||l(M))}</span></div>`),N>0&&R.push(`<div class="kv"><span>إضافة</span><span>+ ${u(l(N))}</span></div>`),`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${u(k)} ${u(t.invoiceNumber)}</title>
<style>
  @page{size:${d}mm auto;margin:0}
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{background:#fff}
  body{width:${g}mm;max-width:${g}mm;margin:0 0 0 auto;padding:${_?`3mm 1.5mm`:`4mm 2mm`};overflow-wrap:anywhere;font-family:'Segoe UI',Tahoma,'Noto Sans Arabic',Arial,sans-serif;font-size:${p}px;line-height:1.45;color:#000;-webkit-print-color-adjust:exact;print-color-adjust:exact;font-variant-numeric:tabular-nums}
  b,.b{font-weight:700}
  .muted{color:#222}
  .c{text-align:center}
  .hd{text-align:center;padding-bottom:2.5mm}
  .hd h1{font-size:${f}px;font-weight:800;letter-spacing:.2px;line-height:1.25}
  .hd h2{font-size:${Math.round(f*.72)}px;font-weight:600;margin-top:.5mm}
  .hd p{font-size:${h}px;margin-top:.6mm}
  .rule{border:0;border-top:1px solid #000;margin:2mm 0}
  .rule.dash{border-top:1px dashed #000}
  .rule.thick{border-top:2px solid #000}
  .tag{display:block;margin:0 auto 2mm;width:max-content;padding:.8mm 4mm;border:1.5px solid #000;border-radius:999px;font-weight:700;font-size:${Math.round(p*1.02)}px}
  .meta{display:grid;grid-template-columns:auto 1fr;column-gap:3mm;row-gap:.4mm;font-size:${h+1}px}
  .meta dt{color:#222}
  .meta dd{text-align:left;font-weight:700;direction:ltr;unicode-bidi:plaintext}
  .meta dd.ar{direction:rtl;text-align:left}
  .box{border:1px solid #000;border-radius:1.5mm;padding:1.5mm 2.5mm;margin-top:2mm;font-size:${h+1}px}
  .box .lbl{font-size:${h}px;color:#222}
  .th{display:flex;justify-content:space-between;font-size:${h}px;font-weight:700;padding-bottom:1mm;border-bottom:1px solid #000}
  .it{padding:1.4mm 0;border-bottom:1px dotted #000}
  .it:last-child{border-bottom:0}
  .it-name{font-weight:700;display:flex;gap:1.5mm;align-items:baseline;word-break:break-word}
  .it-n{flex:none;min-width:4mm;font-size:${h}px;font-weight:600;color:#222}
  .it-nums{display:flex;justify-content:space-between;font-size:${h+1}px;padding-inline-start:5.5mm;margin-top:.3mm}
  .kv{display:flex;justify-content:space-between;padding:.4mm 0}
  .grand{display:flex;justify-content:space-between;align-items:center;margin-top:1.5mm;padding:2mm 3mm;border:2px solid #000;border-radius:2mm}
  .grand span{font-weight:700;font-size:${Math.round(p*1.05)}px}
  .grand b{font-size:${m}px;font-weight:800}
  .grand small{font-size:${h}px;font-weight:600;margin-inline-start:1mm}
  .count{font-size:${h}px;text-align:center;margin-top:1.5mm;color:#222}
  .ft{text-align:center;margin-top:3mm;font-size:${h+1}px;font-weight:600}
  .cut{text-align:center;margin-top:3mm;font-size:${Math.max(8,h-1)}px;color:#222;letter-spacing:.5px}
</style></head><body>
${C?`<header class="hd">
  <h1>${u(C)}</h1>
  ${w?`<h2>${u(w)}</h2>`:``}
  ${x?`<p>${u(x)}</p>`:``}
  ${S?`<p>ت: <span dir="ltr">${u(S)}</span></p>`:``}
</header>`:``}
<span class="tag">${u(k)}</span>
<dl class="meta">${I.map(([e,t])=>`<dt>${u(e)}</dt><dd${e===`الدفع`||e===`الكاشير`?` class="ar"`:``}>${u(t)}</dd>`).join(``)}</dl>
${j?`<div class="box"><div class="lbl">العميل</div><div class="b">${u(j.name)}</div>${j.phone?`<div dir="ltr" style="text-align:right">${u(j.phone)}</div>`:``}${j.address?`<div>${u(j.address)}</div>`:``}</div>`:``}
<hr class="rule">
<div class="th"><span>الصنف</span><span>الإجمالي</span></div>
${L}
<hr class="rule">
${R.join(``)}
<div class="grand"><span>الإجمالي المطلوب</span><b>${u(l(Number(t.total)))}<small>ج.م</small></b></div>
<div class="count">عدد الأصناف: ${u(l(t.items.length))} · إجمالي الكمية: ${u(l(P))}</div>
${F?`<div class="ft">${u(F)}</div>`:``}
<hr class="rule dash">
<div class="cut">Trenza</div>
</body></html>`}function l(e,n,r={}){return t(c(e,n,r))}export{l as t};