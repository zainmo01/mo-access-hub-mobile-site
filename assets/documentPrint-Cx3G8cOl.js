import{i as e,r as t}from"./htmlText-sxqRYz8M.js";import{a as n,t as r}from"./format-D2EkBwpn.js";import{i,j as a,m as o,r as s}from"./printOut-DOFhYBUx.js";var c=e=>n(e),l=`
  @page { size: A5; margin: 8mm; }
  * { box-sizing: border-box; }
  body {
    font-family: 'Noto Sans Arabic', 'Tajawal', sans-serif;
    direction: rtl;
    color: #111;
    font-size: 11px;
    margin: 0;
    padding: 0;
  }
  .header {
    text-align: center;
    border-bottom: 2px solid #111;
    padding-bottom: 6px;
    margin-bottom: 10px;
  }
  .header h1 { margin: 0; font-size: 16px; font-weight: 800; }
  .header .sub { font-size: 10px; color: #555; margin-top: 2px; }
  .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 12px; margin-bottom: 8px; font-size: 11px; }
  .meta b { color: #000; }
  table { width: 100%; border-collapse: collapse; margin-top: 4px; }
  th, td { border: 1px solid #888; padding: 4px 6px; text-align: center; font-size: 10.5px; }
  th { background: #f0f0f0; font-weight: 700; }
  tfoot td { font-weight: 700; background: #fafafa; }
  .totals { margin-top: 12px; border-top: 2px solid #111; padding-top: 6px; }
  .totals .row { display: flex; justify-content: space-between; padding: 2px 0; font-size: 12px; }
  .totals .row.big { font-size: 14px; font-weight: 800; border-top: 1px dashed #888; padding-top: 6px; margin-top: 4px; }
  .footer { margin-top: 18px; display: flex; justify-content: space-between; font-size: 10px; color: #555; }
  .sig { margin-top: 30px; display: flex; justify-content: space-around; font-size: 11px; }
  .sig div { border-top: 1px solid #111; padding-top: 4px; min-width: 120px; text-align: center; }
  .badge { display: inline-block; padding: 2px 10px; border-radius: 12px; font-weight: 700; font-size: 11px; }
  .badge.receipt { background: #d1fae5; color: #065f46; }
  .badge.payment { background: #fee2e2; color: #991b1b; }
`,u=(e,t=``)=>`<!doctype html><html dir="rtl"><head><meta charset="utf-8">
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>${l}${t}</style></head><body>${e}</body></html>`;function d(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function f(e){return new Date(e).toLocaleDateString(r())}function p(e){let t=e.openingBalance??0,n=e.partyType===`supplier`?-1:1,i=e=>e>=0==(n===1)?`م`:`د`,a=e.rows.map(e=>{t+=n*(Number(e.debit||0)-Number(e.credit||0));let r=i(t);return`<tr>
      <td>${f(e.entry_date)}</td>
      <td>${d(e.doc_type)}</td>
      <td>${d(e.doc_number||`—`)}</td>
      <td style="text-align:right">${d(e.description||``)}</td>
      <td>${e.debit?c(e.debit):`—`}</td>
      <td>${e.credit?c(e.credit):`—`}</td>
      <td><b>${c(Math.abs(t))} ${r}</b></td>
    </tr>`}).join(``),o=e.rows.reduce((e,t)=>({d:e.d+Number(t.debit||0),c:e.c+Number(t.credit||0)}),{d:0,c:0}),l=o.d-o.c,p=`
    <div class="header">
      <h1>${d(e.storeName||`الصيدلية`)}</h1>
      <div class="sub">كشف حساب ${e.partyType===`customer`?`عميل`:`مورد`}</div>
    </div>
    <div class="meta">
      <div><b>الاسم:</b> ${d(e.partyName)}</div>
      <div><b>التليفون:</b> ${d(e.partyPhone||`—`)}</div>
      <div><b>من تاريخ:</b> ${e.from?f(e.from):`البداية`}</div>
      <div><b>إلى تاريخ:</b> ${e.to?f(e.to):f(new Date)}</div>
    </div>
    <table>
      <thead><tr>
        <th>التاريخ</th><th>المستند</th><th>الرقم</th><th>البيان</th>
        <th>مدين</th><th>دائن</th><th>الرصيد</th>
      </tr></thead>
      <tbody>${e.openingBalance?`<tr><td colspan="6" style="text-align:right">رصيد سابق</td><td><b>${c(Math.abs(e.openingBalance))} ${i(e.openingBalance)}</b></td></tr>`:``}${a||`<tr><td colspan="7" style="padding:14px">لا توجد حركات</td></tr>`}</tbody>
    </table>
    <div class="totals">
      <div class="row"><span>إجمالي مدين</span><b>${c(o.d)}</b></div>
      <div class="row"><span>إجمالي دائن</span><b>${c(o.c)}</b></div>
      <div class="row big"><span>صافي الحركة</span>
        <b>${c(Math.abs(l))} ${l>=0?`مدين`:`دائن`}</b></div>
      ${e.currentBalance===void 0?``:`<div class="row"><span>الرصيد الحالي بالنظام</span><b>${c(e.currentBalance)}</b></div>`}
    </div>
    <div class="sig">
      <div>توقيع المحاسب</div>
      <div>توقيع ${e.partyType===`customer`?`العميل`:`المورد`}</div>
    </div>
    <div class="footer">
      <span>تم الطباعة: ${new Date().toLocaleString(r())}</span>
    </div>
  `;s(u(p))}function m(e){let t=e.voucherType===`receipt`,n=t?`سند قبض`:`سند صرف`,i=t?`استلمت من السيد/`:`صُرف للسيد/`;return`
    <div class="header">
      <h1>${d(e.storeName||`الصيدلية`)}</h1>
      <div class="sub">
        <span class="badge ${t?`receipt`:`payment`}">${n} رقم #${e.voucherNumber}</span>
      </div>
    </div>
    <div class="meta">
      <div><b>التاريخ:</b> ${new Date(e.createdAt).toLocaleString(r())}</div>
      <div><b>طريقة الدفع:</b> ${e.paymentMethod===`drawer`?`درج الكاشير`:`خزينة`}</div>
    </div>
    <table>
      <tr><th style="width:35%">${i}</th><td style="text-align:right"><b>${d(e.partyName)}</b></td></tr>
      <tr><th>المبلغ</th><td style="text-align:right; font-size:14px"><b>${c(e.amount)} ج.م</b></td></tr>
      
      <tr><th>وذلك مقابل</th><td style="text-align:right">${d(e.notes||(t?`سداد دفعة من الحساب`:`دفعة على الحساب`))}</td></tr>
    </table>
    <div class="sig">
      <div>توقيع المحاسب</div>
      <div>توقيع المستلم</div>
    </div>
    <div class="footer">
      <span>تم الطباعة: ${new Date().toLocaleString(r())}</span>
      <span>${n} — ${d(e.storeName)}</span>
    </div>
  `}function h(n,r={}){let c=m(n);if(a()&&o().paper)return void s(u(c));let l=t(r.receipt_width,80);i(u(c,`
    @page { size: ${l}mm auto; margin: 0; }
    body { ${e(l)}; font-size: 12px; overflow-wrap: anywhere; }
    .meta { grid-template-columns: 1fr; }
    .badge, th { background: none !important; color: #000 !important; }
    .badge { border: 1.5px solid #000; }
    .sig div { min-width: 28mm; }
    .footer { display: block; text-align: center; color: #000; }`),r)}export{h as n,p as t};