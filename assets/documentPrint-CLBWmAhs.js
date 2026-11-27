var e=e=>new Intl.NumberFormat(`ar-EG`,{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(e||0)),t=`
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
`;function n(e){let n=document.createElement(`iframe`);n.style.position=`fixed`,n.style.right=`0`,n.style.bottom=`0`,n.style.width=`0`,n.style.height=`0`,n.style.border=`0`,document.body.appendChild(n);let r=n.contentDocument;r.open(),r.write(`<!doctype html><html dir="rtl"><head><meta charset="utf-8">
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>${t}</style></head><body>${e}</body></html>`),r.close(),setTimeout(()=>{try{n.contentWindow?.focus(),n.contentWindow?.print()}finally{setTimeout(()=>document.body.removeChild(n),1500)}},600)}function r(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function i(e){return new Date(e).toLocaleDateString(`ar-EG`)}function a(t){let a=t.openingBalance??0,o=t.rows.map(t=>{a+=Number(t.debit||0)-Number(t.credit||0);let n=a>=0?`م`:`د`;return`<tr>
      <td>${i(t.entry_date)}</td>
      <td>${r(t.doc_type)}</td>
      <td>${r(t.doc_number||`—`)}</td>
      <td style="text-align:right">${r(t.description||``)}</td>
      <td>${t.debit?e(t.debit):`—`}</td>
      <td>${t.credit?e(t.credit):`—`}</td>
      <td><b>${e(Math.abs(a))} ${n}</b></td>
    </tr>`}).join(``),s=t.rows.reduce((e,t)=>({d:e.d+Number(t.debit||0),c:e.c+Number(t.credit||0)}),{d:0,c:0}),c=s.d-s.c;n(`
    <div class="header">
      <h1>${r(t.storeName||`الصيدلية`)}</h1>
      <div class="sub">كشف حساب ${t.partyType===`customer`?`عميل`:`مورد`}</div>
    </div>
    <div class="meta">
      <div><b>الاسم:</b> ${r(t.partyName)}</div>
      <div><b>التليفون:</b> ${r(t.partyPhone||`—`)}</div>
      <div><b>من تاريخ:</b> ${t.from?i(t.from):`البداية`}</div>
      <div><b>إلى تاريخ:</b> ${t.to?i(t.to):i(new Date)}</div>
    </div>
    <table>
      <thead><tr>
        <th>التاريخ</th><th>المستند</th><th>الرقم</th><th>البيان</th>
        <th>مدين</th><th>دائن</th><th>الرصيد</th>
      </tr></thead>
      <tbody>${o||`<tr><td colspan="7" style="padding:14px">لا توجد حركات</td></tr>`}</tbody>
    </table>
    <div class="totals">
      <div class="row"><span>إجمالي مدين</span><b>${e(s.d)}</b></div>
      <div class="row"><span>إجمالي دائن</span><b>${e(s.c)}</b></div>
      <div class="row big"><span>صافي الحركة</span>
        <b>${e(Math.abs(c))} ${c>=0?`مدين`:`دائن`}</b></div>
      ${t.currentBalance===void 0?``:`<div class="row"><span>الرصيد الحالي بالنظام</span><b>${e(t.currentBalance)}</b></div>`}
    </div>
    <div class="sig">
      <div>توقيع المحاسب</div>
      <div>توقيع ${t.partyType===`customer`?`العميل`:`المورد`}</div>
    </div>
    <div class="footer">
      <span>تم الطباعة: ${new Date().toLocaleString(`ar-EG`)}</span>
    </div>
  `)}function o(t){let n=t.voucherType===`receipt`,i=n?`سند قبض`:`سند صرف`,a=n?`استلمت من السيد/`:`صُرف للسيد/`;return`
    <div class="header">
      <h1>${r(t.storeName||`الصيدلية`)}</h1>
      <div class="sub">
        <span class="badge ${n?`receipt`:`payment`}">${i} رقم #${t.voucherNumber}</span>
      </div>
    </div>
    <div class="meta">
      <div><b>التاريخ:</b> ${new Date(t.createdAt).toLocaleString(`ar-EG`)}</div>
      <div><b>طريقة الدفع:</b> ${t.paymentMethod===`drawer`?`درج الكاشير`:`خزينة`}</div>
    </div>
    <table>
      <tr><th style="width:35%">${a}</th><td style="text-align:right"><b>${r(t.partyName)}</b></td></tr>
      <tr><th>المبلغ</th><td style="text-align:right; font-size:14px"><b>${e(t.amount)} ج.م</b></td></tr>
      
      <tr><th>وذلك مقابل</th><td style="text-align:right">${r(t.notes||(n?`سداد دفعة من الحساب`:`دفعة على الحساب`))}</td></tr>
    </table>
    <div class="sig">
      <div>توقيع المحاسب</div>
      <div>توقيع المستلم</div>
    </div>
    <div class="footer">
      <span>تم الطباعة: ${new Date().toLocaleString(`ar-EG`)}</span>
      <span>${i} — ${r(t.storeName)}</span>
    </div>
  `}function s(e){n(o(e))}function c(){return t}export{s as i,c as n,a as r,o as t};