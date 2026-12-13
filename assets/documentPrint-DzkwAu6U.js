import{t as e}from"./format-CpFxxNwZ.js";var t=e=>new Intl.NumberFormat(`ar-EG`,{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(e||0)),n=`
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
`;function r(e){let t=document.createElement(`iframe`);t.style.position=`fixed`,t.style.right=`0`,t.style.bottom=`0`,t.style.width=`0`,t.style.height=`0`,t.style.border=`0`,document.body.appendChild(t);let r=t.contentDocument;r.open(),r.write(`<!doctype html><html dir="rtl"><head><meta charset="utf-8">
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>${n}</style></head><body>${e}</body></html>`),r.close(),setTimeout(()=>{try{t.contentWindow?.focus(),t.contentWindow?.print()}finally{setTimeout(()=>document.body.removeChild(t),1500)}},600)}function i(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function a(t){return new Date(t).toLocaleDateString(e())}function o(n){let o=n.openingBalance??0,s=n.rows.map(e=>{o+=Number(e.debit||0)-Number(e.credit||0);let n=o>=0?`م`:`د`;return`<tr>
      <td>${a(e.entry_date)}</td>
      <td>${i(e.doc_type)}</td>
      <td>${i(e.doc_number||`—`)}</td>
      <td style="text-align:right">${i(e.description||``)}</td>
      <td>${e.debit?t(e.debit):`—`}</td>
      <td>${e.credit?t(e.credit):`—`}</td>
      <td><b>${t(Math.abs(o))} ${n}</b></td>
    </tr>`}).join(``),c=n.rows.reduce((e,t)=>({d:e.d+Number(t.debit||0),c:e.c+Number(t.credit||0)}),{d:0,c:0}),l=c.d-c.c;r(`
    <div class="header">
      <h1>${i(n.storeName||`الصيدلية`)}</h1>
      <div class="sub">كشف حساب ${n.partyType===`customer`?`عميل`:`مورد`}</div>
    </div>
    <div class="meta">
      <div><b>الاسم:</b> ${i(n.partyName)}</div>
      <div><b>التليفون:</b> ${i(n.partyPhone||`—`)}</div>
      <div><b>من تاريخ:</b> ${n.from?a(n.from):`البداية`}</div>
      <div><b>إلى تاريخ:</b> ${n.to?a(n.to):a(new Date)}</div>
    </div>
    <table>
      <thead><tr>
        <th>التاريخ</th><th>المستند</th><th>الرقم</th><th>البيان</th>
        <th>مدين</th><th>دائن</th><th>الرصيد</th>
      </tr></thead>
      <tbody>${s||`<tr><td colspan="7" style="padding:14px">لا توجد حركات</td></tr>`}</tbody>
    </table>
    <div class="totals">
      <div class="row"><span>إجمالي مدين</span><b>${t(c.d)}</b></div>
      <div class="row"><span>إجمالي دائن</span><b>${t(c.c)}</b></div>
      <div class="row big"><span>صافي الحركة</span>
        <b>${t(Math.abs(l))} ${l>=0?`مدين`:`دائن`}</b></div>
      ${n.currentBalance===void 0?``:`<div class="row"><span>الرصيد الحالي بالنظام</span><b>${t(n.currentBalance)}</b></div>`}
    </div>
    <div class="sig">
      <div>توقيع المحاسب</div>
      <div>توقيع ${n.partyType===`customer`?`العميل`:`المورد`}</div>
    </div>
    <div class="footer">
      <span>تم الطباعة: ${new Date().toLocaleString(e())}</span>
    </div>
  `)}function s(n){let r=n.voucherType===`receipt`,a=r?`سند قبض`:`سند صرف`,o=r?`استلمت من السيد/`:`صُرف للسيد/`;return`
    <div class="header">
      <h1>${i(n.storeName||`الصيدلية`)}</h1>
      <div class="sub">
        <span class="badge ${r?`receipt`:`payment`}">${a} رقم #${n.voucherNumber}</span>
      </div>
    </div>
    <div class="meta">
      <div><b>التاريخ:</b> ${new Date(n.createdAt).toLocaleString(e())}</div>
      <div><b>طريقة الدفع:</b> ${n.paymentMethod===`drawer`?`درج الكاشير`:`خزينة`}</div>
    </div>
    <table>
      <tr><th style="width:35%">${o}</th><td style="text-align:right"><b>${i(n.partyName)}</b></td></tr>
      <tr><th>المبلغ</th><td style="text-align:right; font-size:14px"><b>${t(n.amount)} ج.م</b></td></tr>
      
      <tr><th>وذلك مقابل</th><td style="text-align:right">${i(n.notes||(r?`سداد دفعة من الحساب`:`دفعة على الحساب`))}</td></tr>
    </table>
    <div class="sig">
      <div>توقيع المحاسب</div>
      <div>توقيع المستلم</div>
    </div>
    <div class="footer">
      <span>تم الطباعة: ${new Date().toLocaleString(e())}</span>
      <span>${a} — ${i(n.storeName)}</span>
    </div>
  `}function c(e){r(s(e))}function l(){return n}export{c as i,l as n,o as r,s as t};