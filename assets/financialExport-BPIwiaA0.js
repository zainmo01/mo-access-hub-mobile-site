import{t as e}from"./createLucideIcon-rHn2EdoM.js";import{_t as t}from"./index-Bq7Tz7ob.js";import{n,r}from"./xlsx-Cni49RF8.js";import{a as i,t as a}from"./format-D2EkBwpn.js";import{t as o}from"./htmlText-sxqRYz8M.js";var s=e(`file-down`,[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M12 18v-6`,key:`17g6i2`}],[`path`,{d:`m9 15 3 3 3-3`,key:`1npd3o`}]]),c=e=>i(e),l=()=>new Date().toISOString().split(`T`)[0];function u(e){let i=n.book_new();e.sections.forEach(t=>{let r=[[e.title],e.subtitle?[e.subtitle]:[``],[],t.columns,...t.rows];t.totalsRow&&r.push(t.totalsRow);let a=n.aoa_to_sheet(r);a[`!cols`]=t.columns.map(()=>({wch:22})),n.book_append_sheet(i,a,t.name.slice(0,31))}),r(i,`${e.fileName}-${l()}.xlsx`),t.success(`تم تصدير الملف`)}function d(e){let t=`<!doctype html><html dir="rtl"><head><meta charset="utf-8">
    <title>${o(e.title)}</title>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
      @page { size: A4; margin: 12mm; }
      * { box-sizing: border-box; }
      body { font-family: 'Noto Sans Arabic', sans-serif; direction: rtl; color: #111; margin: 0; padding: 0; font-size: 12px; }
      .header { text-align: center; border-bottom: 3px solid #111; padding-bottom: 8px; margin-bottom: 14px; }
      .header h1 { margin: 0; font-size: 18px; }
      .header .sub { font-size: 11px; color: #555; margin-top: 4px; }
      h2 { font-size: 14px; margin: 18px 0 6px; border-right: 4px solid #2563eb; padding-right: 8px; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #999; padding: 5px 7px; text-align: center; font-size: 11px; }
      th { background: #f1f5f9; font-weight: 700; }
      tfoot td { background: #fef3c7; font-weight: 700; }
      .footer { margin-top: 22px; text-align: center; font-size: 10px; color: #666; border-top: 1px dashed #999; padding-top: 6px; }
      @media print { section { page-break-inside: avoid; } }
    </style></head><body>
    <div class="header">
      <h1>${o(e.storeName||``)}</h1>
      <div class="sub"><b>${o(e.title)}</b>${e.subtitle?` — ${o(e.subtitle)}`:``}</div>
    </div>
    ${e.sections.map(e=>{let t=new Set(e.formatNumberCols||[]),n=e.rows.map(e=>`<tr>${e.map((e,n)=>`<td style="${t.has(n)?`text-align:left;font-variant-numeric:tabular-nums`:``}">${o(t.has(n)&&typeof e==`number`?c(e):String(e??`—`))}</td>`).join(``)}</tr>`).join(``),r=e.totalsRow?`<tfoot><tr>${e.totalsRow.map((e,n)=>`<td style="${t.has(n)?`text-align:left;font-variant-numeric:tabular-nums`:``}">${o(t.has(n)&&typeof e==`number`?c(e):String(e??``))}</td>`).join(``)}</tr></tfoot>`:``;return`<section><h2>${o(e.name)}</h2>
      <table>
        <thead><tr>${e.columns.map(e=>`<th>${o(e)}</th>`).join(``)}</tr></thead>
        <tbody>${n||`<tr><td colspan="${e.columns.length}" style="padding:14px;text-align:center;color:#777">لا توجد بيانات</td></tr>`}</tbody>
        ${r}
      </table></section>`}).join(``)}
    <div class="footer">تم الإنشاء: ${new Date().toLocaleString(a())}</div>
  </body></html>`,n=document.createElement(`iframe`);n.style.position=`fixed`,n.style.right=`0`,n.style.bottom=`0`,n.style.width=`0`,n.style.height=`0`,n.style.border=`0`,document.body.appendChild(n);let r=n.contentDocument;r.open(),r.write(t),r.close(),setTimeout(()=>{try{n.contentWindow?.focus(),n.contentWindow?.print()}finally{setTimeout(()=>document.body.removeChild(n),1500)}},600)}export{d as n,s as r,u as t};