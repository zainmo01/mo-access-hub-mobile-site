import{i as e,n as t,r as n,t as r}from"./htmlText-sxqRYz8M.js";var i={cash:`كاش`,credit:`آجل`,visa:`فيزا`,card:`فيزا`,instapay:`انستا باي`,wallet:`محفظة`},a=new Set([`الدفع`,`البائع`,`شيفت`]),o={box:`علبة`,strip:`شريط`,piece:`قرص`};function s(e){return e?i[e]||`محفظة`:``}var c=e=>{let t=Math.round(Number(e||0)*100)/100;return t%1==0?String(t):t.toFixed(2).replace(/0$/,``)};function l(t,i,l={}){let u=l.fmt||c,d=r,f=n(i.receipt_width,80),p=n(i.receipt_header_font_size,18),m=n(i.receipt_body_font_size,12),h=n(i.receipt_total_font_size,16),g=Math.max(9,Math.round(m*.85)),_=i.receipt_show_store_info!==!1,v=_&&l.showPharmacyName!==!1?(i.pharmacy_name||``).trim():``,y=_?(i.store_name||``).trim():``,b=_&&l.showStoreAddress!==!1?(i.store_address||``).trim():``,x=_&&l.showStorePhone!==!1?(i.store_phone||``).trim():``,S=v||y,C=v&&y&&y!==v?y:``,w=t.date instanceof Date?t.date:new Date(t.date),T=!Number.isNaN(w.getTime()),E=T?w.toLocaleDateString(l.locale||`ar-EG`,{year:`numeric`,month:`2-digit`,day:`2-digit`}):``,D=T?w.toLocaleTimeString(l.locale||`ar-EG`,{hour:`2-digit`,minute:`2-digit`}):``,O=t.title||`فاتورة بيع`,k=i.receipt_show_payment_method===!1?``:s(t.paymentMethod),A=i.receipt_show_customer!==!1&&t.customer&&(t.customer.name||``).trim()?t.customer:null,j=A?[A.phone,A.phone2].map(e=>(e||``).trim()).filter(Boolean).join(` - `):``,M=Number(t.discount||0),N=Number(t.extra||0),P=t.items.reduce((e,t)=>e+(Number(t.quantity)||0),0),F=i.receipt_show_footer===!1?``:(i.footer_text||``).trim(),I=[[`رقم الفاتورة`,t.invoiceNumber],[`التاريخ`,E],[`الوقت`,D]];k&&I.push([`الدفع`,k]),t.cashierName&&I.push([`البائع`,t.cashierName]),t.shiftName&&I.push([`شيفت`,t.shiftName]);let L=t.items.map((e,t)=>{let n=e.unit&&o[e.unit]?` ${o[e.unit]}`:``;return`<div class="it">
      <div class="it-name"><span class="it-n">${t+1}</span>${d(e.name)}</div>
      <div class="it-nums"><span class="muted">${d(u(Number(e.quantity)))}${n} × ${d(u(Number(e.unitPrice)))}</span><b>${d(u(Number(e.total)))}</b></div>
    </div>`}).join(``),R=[];return i.receipt_show_subtotal!==!1&&R.push(`<div class="kv"><span>المجموع</span><span>${d(u(Number(t.subtotal)))}</span></div>`),i.receipt_show_discount!==!1&&M>0&&R.push(`<div class="kv"><span>الخصم</span><span>− ${d(t.discountLabel||u(M))}</span></div>`),N>0&&R.push(`<div class="kv"><span>إضافة</span><span>+ ${d(u(N))}</span></div>`),`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${d(O)} ${d(t.invoiceNumber)}</title>
<style>
  @page{size:${f}mm auto;margin:0}
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{background:#fff}
  body{${e(f)};overflow-wrap:anywhere;font-family:'Segoe UI',Tahoma,'Noto Sans Arabic',Arial,sans-serif;font-size:${m}px;line-height:1.45;color:#000;-webkit-print-color-adjust:exact;print-color-adjust:exact;font-variant-numeric:tabular-nums}
  b,.b{font-weight:700}
  .muted{color:#222}
  .c{text-align:center}
  .hd{text-align:center;padding-bottom:2.5mm}
  .hd h1{font-size:${p}px;font-weight:800;letter-spacing:.2px;line-height:1.25}
  .hd h2{font-size:${Math.round(p*.72)}px;font-weight:600;margin-top:.5mm}
  .hd p{font-size:${g}px;margin-top:.6mm}
  .rule{border:0;border-top:1px solid #000;margin:2mm 0}
  .rule.dash{border-top:1px dashed #000}
  .rule.thick{border-top:2px solid #000}
  .tag{display:block;margin:0 auto 2mm;width:max-content;padding:.8mm 4mm;border:1.5px solid #000;border-radius:999px;font-weight:700;font-size:${Math.round(m*1.02)}px}
  .meta{display:grid;grid-template-columns:auto 1fr;column-gap:3mm;row-gap:.4mm;font-size:${g+1}px}
  .meta dt{color:#222}
  .meta dd{text-align:left;font-weight:700;direction:ltr;unicode-bidi:plaintext}
  .meta dd.ar{direction:rtl;text-align:left}
  .box{border:1px solid #000;border-radius:1.5mm;padding:1.5mm 2.5mm;margin-top:2mm;font-size:${g+1}px}
  .box .lbl{font-size:${g}px;color:#222}
  .th{display:flex;justify-content:space-between;font-size:${g}px;font-weight:700;padding-bottom:1mm;border-bottom:1px solid #000}
  .it{padding:1.4mm 0;border-bottom:1px dotted #000}
  .it:last-child{border-bottom:0}
  .it-name{font-weight:700;display:flex;gap:1.5mm;align-items:baseline;word-break:break-word}
  .it-n{flex:none;min-width:4mm;font-size:${g}px;font-weight:600;color:#222}
  .it-nums{display:flex;justify-content:space-between;font-size:${g+1}px;padding-inline-start:5.5mm;margin-top:.3mm}
  .kv{display:flex;justify-content:space-between;padding:.4mm 0}
  .grand{display:flex;justify-content:space-between;align-items:center;margin-top:1.5mm;padding:2mm 3mm;border:2px solid #000;border-radius:2mm}
  .grand span{font-weight:700;font-size:${Math.round(m*1.05)}px}
  .grand b{font-size:${h}px;font-weight:800}
  .grand small{font-size:${g}px;font-weight:600;margin-inline-start:1mm}
  .count{font-size:${g}px;text-align:center;margin-top:1.5mm;color:#222}
  .ft{text-align:center;margin-top:3mm;font-size:${g+1}px;font-weight:600}
  .cut{text-align:center;margin-top:3mm;font-size:${Math.max(8,g-1)}px;color:#222;letter-spacing:.5px}
</style></head><body>
${S?`<header class="hd">
  <h1>${d(S)}</h1>
  ${C?`<h2>${d(C)}</h2>`:``}
  ${b?`<p>${d(b)}</p>`:``}
  ${x?`<p>ت: <span dir="ltr">${d(x)}</span></p>`:``}
</header>`:``}
<span class="tag">${d(O)}</span>
<dl class="meta">${I.map(([e,t])=>`<dt>${d(e)}</dt><dd${a.has(e)?` class="ar"`:``}>${d(t)}</dd>`).join(``)}</dl>
${A?`<div class="box"><div class="lbl">العميل</div><div class="b">${d(A.name)}</div>${j?`<div>ت: <b dir="ltr">${d(j)}</b></div>`:``}${(A.address||``).trim()?`<div>العنوان: <b>${d(A.address)}</b></div>`:``}</div>`:``}
<hr class="rule">
<div class="th"><span>الصنف</span><span>الإجمالي</span></div>
${L}
<hr class="rule">
${R.join(``)}
<div class="grand"><span>الإجمالي المطلوب</span><b>${d(u(Number(t.total)))}<small>ج.م</small></b></div>
<div class="count">عدد الأصناف: ${d(u(t.items.length))} · إجمالي الكمية: ${d(u(P))}</div>
${F?`<div class="ft">${d(F)}</div>`:``}
<hr class="rule dash">
<div class="cut">Trenza</div>
</body></html>`}function u(e,n,r={}){return t(l(e,n,r))}export{u as t};