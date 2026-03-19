import{u as A,j as e,T as P}from"./index-MMZWAhnU.js";import{r as m}from"./react-vendor-XDQ9AZ0C.js";import{a as C}from"./api-CaqPT6E4.js";import{L as F}from"./Layout-CwsvQ3_n.js";import{z as k,h as T,l as W,p as L,q as $}from"./ui-vendor-Big9XcuE.js";import{S as M}from"./SearchInput-RORA7OWh.js";import{P as q}from"./Pagination-D9awaoG4.js";import{u as G}from"./useDebounce-DO4upAjL.js";import{E}from"./EmptyState-B5OPXaYr.js";import{f as w,s as I}from"./utils-vendor-CPIOVaaz.js";import"./pdf-vendor-Dci70P17.js";import"./chart-vendor-u9AeTLX1.js";function O(t){const l=window.open("","_blank");if(!l){alert("Please allow popups to print");return}const u=`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Folio Receipt - ${t.guestName}</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          body {
            font-family: Arial, sans-serif;
            padding: 2rem;
            color: #333;
          }
          .header {
            text-align: center;
            margin-bottom: 2rem;
            border-bottom: 2px solid #333;
            padding-bottom: 1rem;
          }
          .header h1 {
            font-size: 24px;
            margin-bottom: 0.5rem;
          }
          .header p {
            font-size: 14px;
            color: #666;
          }
          .info-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            margin-bottom: 2rem;
          }
          .info-group h3 {
            font-size: 14px;
            color: #666;
            margin-bottom: 0.5rem;
            text-transform: uppercase;
          }
          .info-group p {
            font-size: 16px;
            font-weight: 500;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 1.5rem;
          }
          table th {
            background: #f5f5f5;
            padding: 0.75rem;
            text-align: left;
            border-bottom: 2px solid #333;
            font-size: 12px;
            text-transform: uppercase;
          }
          table td {
            padding: 0.75rem;
            border-bottom: 1px solid #ddd;
            font-size: 14px;
          }
          .totals {
            margin-top: 1rem;
            text-align: right;
          }
          .totals-row {
            display: flex;
            justify-content: flex-end;
            margin-bottom: 0.5rem;
          }
          .totals-label {
            width: 150px;
            text-align: right;
            font-weight: 500;
          }
          .totals-value {
            width: 120px;
            text-align: right;
            font-weight: 600;
          }
          .grand-total {
            font-size: 18px;
            border-top: 2px solid #333;
            padding-top: 0.5rem;
            margin-top: 0.5rem;
          }
          .footer {
            margin-top: 3rem;
            text-align: center;
            font-size: 12px;
            color: #666;
            border-top: 1px solid #ddd;
            padding-top: 1rem;
          }
          @media print {
            body {
              padding: 1rem;
            }
            .no-print {
              display: none;
            }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>InnSight PMS</h1>
          <p>Folio Receipt</p>
        </div>

        <div class="info-section">
          <div class="info-group">
            <h3>Guest Information</h3>
            <p>${t.guestName}</p>
            ${t.room?`<p>Room: ${t.room.roomNumber}</p>`:""}
          </div>
          <div class="info-group">
            <h3>Folio Details</h3>
            <p>Folio #: ${t.folioNumber||t.id.substring(0,8)}</p>
            <p>Status: ${t.status.toUpperCase()}</p>
            <p>Date: ${new Date(t.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <h3 style="margin-bottom: 1rem;">Charges</h3>
        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Amount</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${t.charges&&t.charges.length>0?t.charges.map(s=>`
              <tr>
                <td>${s.description}</td>
                <td>${s.category.replace("_"," ")}</td>
                <td>${s.quantity}</td>
                <td>₦${Number(s.amount).toLocaleString()}</td>
                <td>₦${Number(s.total).toLocaleString()}</td>
              </tr>
            `).join(""):'<tr><td colspan="5" style="text-align: center; padding: 2rem;">No charges</td></tr>'}
          </tbody>
        </table>

        <h3 style="margin-bottom: 1rem;">Payments</h3>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Method</th>
              <th>Reference</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            ${t.payments&&t.payments.length>0?t.payments.map(s=>`
              <tr>
                <td>${new Date(s.createdAt).toLocaleDateString()}</td>
                <td>${s.method.replace("_"," ").toUpperCase()}</td>
                <td>${s.reference||"-"}</td>
                <td>₦${Number(s.amount).toLocaleString()}</td>
              </tr>
            `).join(""):'<tr><td colspan="4" style="text-align: center; padding: 2rem;">No payments</td></tr>'}
          </tbody>
        </table>

        <div class="totals">
          <div class="totals-row">
            <span class="totals-label">Total Charges:</span>
            <span class="totals-value">₦${Number(t.totalCharges||0).toLocaleString()}</span>
          </div>
          <div class="totals-row">
            <span class="totals-label">Total Payments:</span>
            <span class="totals-value">₦${Number(t.totalPayments||0).toLocaleString()}</span>
          </div>
          <div class="totals-row grand-total">
            <span class="totals-label">Balance:</span>
            <span class="totals-value">₦${Number(t.balance||0).toLocaleString()}</span>
          </div>
        </div>

        <div class="footer">
          <p>Thank you for your stay!</p>
          <p>Generated on ${new Date().toLocaleString()}</p>
        </div>

        <script>
          window.onload = function() {
            window.print();
            window.onafterprint = function() {
              window.close();
            };
          };
        <\/script>
      </body>
    </html>
  `;l.document.write(u),l.document.close()}function ne(){const{user:t}=A(),[l,u]=m.useState([]),[s,r]=m.useState(!0),[d,c]=m.useState(null),[p,b]=m.useState(""),o=G(p,500),[x,S]=m.useState(!1),[a,j]=m.useState({status:"",startDate:"",endDate:""}),[i,y]=m.useState({page:1,limit:20,total:0,totalPages:0}),D=m.useCallback(async(n=i.page)=>{var h,f,v;if(t!=null&&t.tenantId){r(!0);try{const g={page:n,limit:i.limit};a.status&&(g.status=a.status),a.startDate&&(g.startDate=a.startDate),a.endDate&&(g.endDate=a.endDate);const z=await C.get(`/tenants/${t.tenantId}/folios`,{params:g});u(z.data.data||[]),z.data.pagination&&y(z.data.pagination)}catch(g){console.error("Failed to fetch folios:",g),k.error(((v=(f=(h=g.response)==null?void 0:h.data)==null?void 0:f.error)==null?void 0:v.message)||"Failed to fetch folios"),u([])}finally{r(!1)}}},[t==null?void 0:t.tenantId,a,i.limit]);m.useEffect(()=>{D(i.page)},[D,i.page]);const B=async n=>{var h,f,v;try{const g=await C.get(`/tenants/${t==null?void 0:t.tenantId}/folios/${n}`);c(g.data.data)}catch(g){console.error("Failed to fetch folio details:",g),k.error(((v=(f=(h=g.response)==null?void 0:h.data)==null?void 0:f.error)==null?void 0:v.message)||"Failed to fetch folio details")}},N=async()=>{d&&await B(d.id)},R=m.useMemo(()=>l.filter(n=>{var f;if(!o)return!0;const h=o.toLowerCase();return n.guestName.toLowerCase().includes(h)||((f=n.room)==null?void 0:f.roomNumber.toLowerCase().includes(h))||n.status.toLowerCase().includes(h)}),[l,o]);return s?e.jsx(F,{children:e.jsxs("div",{children:[e.jsx("h1",{style:{marginBottom:"1.5rem",color:"#1e293b"},children:"Folios"}),e.jsx(P,{rows:8,columns:7})]})}):e.jsx(F,{children:e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem"},children:[e.jsxs("div",{children:[e.jsx("h1",{style:{margin:0,color:"#1e293b"},children:"Folios"}),i.total>0&&e.jsxs("p",{style:{margin:"0.25rem 0 0 0",color:"#64748b",fontSize:"0.875rem"},children:[i.total," total folio",i.total!==1?"s":""]})]}),e.jsxs("button",{onClick:()=>S(!x),style:{display:"flex",alignItems:"center",gap:"0.5rem",padding:"0.75rem 1.5rem",background:x?"#3b82f6":"#f1f5f9",color:x?"white":"#475569",border:"none",borderRadius:"6px",cursor:"pointer",fontWeight:"500"},children:[e.jsx(T,{size:20}),"Filters"]})]}),x&&e.jsxs("div",{style:{background:"white",padding:"1.5rem",borderRadius:"8px",marginBottom:"1.5rem",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1rem"},children:[e.jsx("h3",{style:{color:"#1e293b",fontSize:"1rem",fontWeight:"600"},children:"Filter Folios"}),e.jsxs("button",{onClick:()=>{j({status:"",startDate:"",endDate:""}),y({...i,page:1})},style:{display:"flex",alignItems:"center",gap:"0.5rem",padding:"0.5rem 1rem",background:"#f1f5f9",color:"#475569",border:"none",borderRadius:"4px",cursor:"pointer",fontSize:"0.875rem"},children:[e.jsx(W,{size:16}),"Clear All"]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"1rem"},children:[e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#64748b",fontSize:"0.875rem"},children:"Status"}),e.jsxs("select",{value:a.status,onChange:n=>{j({...a,status:n.target.value}),y({...i,page:1})},style:{width:"100%",padding:"0.5rem",border:"1px solid #cbd5e1",borderRadius:"4px",fontSize:"0.875rem"},children:[e.jsx("option",{value:"",children:"All Statuses"}),e.jsx("option",{value:"open",children:"Open"}),e.jsx("option",{value:"closed",children:"Closed"}),e.jsx("option",{value:"voided",children:"Voided"})]})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#64748b",fontSize:"0.875rem"},children:"Date From"}),e.jsx("input",{type:"date",value:a.startDate,onChange:n=>{j({...a,startDate:n.target.value}),y({...i,page:1})},style:{width:"100%",padding:"0.5rem",border:"1px solid #cbd5e1",borderRadius:"4px",fontSize:"0.875rem"}})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#64748b",fontSize:"0.875rem"},children:"Date To"}),e.jsx("input",{type:"date",value:a.endDate,onChange:n=>{j({...a,endDate:n.target.value}),y({...i,page:1})},style:{width:"100%",padding:"0.5rem",border:"1px solid #cbd5e1",borderRadius:"4px",fontSize:"0.875rem"}})]})]}),e.jsxs("div",{style:{marginTop:"1rem",display:"flex",gap:"0.5rem"},children:[e.jsx("button",{onClick:()=>{j({status:"",startDate:w(I(new Date,7),"yyyy-MM-dd"),endDate:w(new Date,"yyyy-MM-dd")}),y({...i,page:1})},style:{padding:"0.5rem 1rem",background:"#f1f5f9",color:"#475569",border:"none",borderRadius:"4px",cursor:"pointer",fontSize:"0.875rem"},children:"Last 7 Days"}),e.jsx("button",{onClick:()=>{j({status:"",startDate:w(I(new Date,30),"yyyy-MM-dd"),endDate:w(new Date,"yyyy-MM-dd")}),y({...i,page:1})},style:{padding:"0.5rem 1rem",background:"#f1f5f9",color:"#475569",border:"none",borderRadius:"4px",cursor:"pointer",fontSize:"0.875rem"},children:"Last 30 Days"})]})]}),e.jsx("div",{style:{marginBottom:"1.5rem",display:"flex",gap:"1rem",alignItems:"center"},children:e.jsx("div",{style:{flex:1},children:e.jsx(M,{value:p,onChange:b,placeholder:"Search by guest name, room number, or status..."})})}),e.jsxs("div",{style:{background:"white",borderRadius:"8px",boxShadow:"0 1px 3px rgba(0,0,0,0.1)",overflow:"hidden"},children:[e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"#f8fafc",borderBottom:"1px solid #e2e8f0"},children:[e.jsx("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",color:"#475569"},children:"Guest"}),e.jsx("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",color:"#475569"},children:"Room"}),e.jsx("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",color:"#475569"},children:"Charges"}),e.jsx("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",color:"#475569"},children:"Payments"}),e.jsx("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",color:"#475569"},children:"Balance"}),e.jsx("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",color:"#475569"},children:"Status"}),e.jsx("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",color:"#475569"},children:"Actions"})]})}),e.jsx("tbody",{children:R.length===0&&!s?e.jsx("tr",{children:e.jsx("td",{colSpan:7,style:{padding:"3rem",textAlign:"center"},children:e.jsx(E,{icon:L,title:p||a.status||a.startDate||a.endDate?"No folios match your filters":"No folios yet",description:p||a.status||a.startDate||a.endDate?"Try adjusting your search or filter criteria":"Folios will appear here when guests make reservations"})})}):R.length>0?R.map(n=>{var h;return e.jsxs("tr",{style:{borderBottom:"1px solid #e2e8f0"},children:[e.jsx("td",{style:{padding:"1rem",color:"#1e293b"},children:n.guestName}),e.jsx("td",{style:{padding:"1rem",color:"#1e293b"},children:(h=n.room)==null?void 0:h.roomNumber}),e.jsxs("td",{style:{padding:"1rem",color:"#1e293b",fontWeight:"500"},children:["₦",Number(n.totalCharges).toLocaleString()]}),e.jsxs("td",{style:{padding:"1rem",color:"#10b981",fontWeight:"500"},children:["₦",Number(n.totalPayments).toLocaleString()]}),e.jsxs("td",{style:{padding:"1rem",color:Number(n.balance)>0?"#ef4444":"#10b981",fontWeight:"500"},children:["₦",Number(n.balance).toLocaleString()]}),e.jsx("td",{style:{padding:"1rem"},children:e.jsx("span",{style:{padding:"0.25rem 0.75rem",borderRadius:"12px",fontSize:"0.75rem",fontWeight:"500",background:n.status==="open"?"#dbeafe":n.status==="closed"?"#d1fae5":"#fee2e2",color:n.status==="open"?"#1e40af":n.status==="closed"?"#065f46":"#991b1b"},children:n.status.toUpperCase()})}),e.jsx("td",{style:{padding:"1rem"},children:e.jsx("button",{onClick:()=>B(n.id),style:{padding:"0.5rem 1rem",background:"#3b82f6",color:"white",border:"none",borderRadius:"4px",cursor:"pointer",fontSize:"0.875rem"},children:"View Details"})})]},n.id)}):null})]}),i.totalPages>1&&e.jsx(q,{page:i.page,totalPages:i.totalPages,total:i.total,limit:i.limit,onPageChange:n=>{y({...i,page:n}),D(n)}})]}),d&&e.jsx(_,{folio:d,onClose:()=>c(null),onRefresh:N})]})})}function _({folio:t,onClose:l,onRefresh:u}){var p,b,o,x,S;const[s,r]=m.useState(!1),[d,c]=m.useState(!1);return e.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:"1rem"},onClick:l,children:e.jsxs("div",{style:{background:"white",borderRadius:"8px",padding:"2rem",width:"100%",maxWidth:"800px",maxHeight:"90vh",overflow:"auto"},onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem"},children:[e.jsx("h2",{style:{color:"#1e293b"},children:"Folio Details"}),e.jsxs("div",{style:{display:"flex",gap:"0.5rem",alignItems:"center"},children:[e.jsxs("button",{onClick:()=>O(t),style:{display:"flex",alignItems:"center",gap:"0.5rem",padding:"0.5rem 1rem",background:"#64748b",color:"white",border:"none",borderRadius:"6px",cursor:"pointer",fontSize:"0.875rem"},children:[e.jsx($,{size:18}),"Print"]}),e.jsx("button",{onClick:l,style:{background:"none",border:"none",fontSize:"1.5rem",cursor:"pointer",color:"#94a3b8"},children:"×"})]})]}),e.jsxs("div",{style:{marginBottom:"2rem"},children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{color:"#64748b",fontSize:"0.875rem"},children:"Guest"}),e.jsx("div",{style:{fontWeight:"500",color:"#1e293b"},children:t.guestName})]}),e.jsxs("div",{children:[e.jsx("div",{style:{color:"#64748b",fontSize:"0.875rem"},children:"Room"}),e.jsx("div",{style:{fontWeight:"500",color:"#1e293b"},children:(p=t.room)==null?void 0:p.roomNumber})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"1rem",padding:"1rem",background:"#f8fafc",borderRadius:"6px"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{color:"#64748b",fontSize:"0.875rem",marginBottom:"0.25rem"},children:"Total Charges"}),e.jsxs("div",{style:{fontSize:"1.25rem",fontWeight:"bold",color:"#1e293b"},children:["₦",Number(t.totalCharges).toLocaleString()]})]}),e.jsxs("div",{children:[e.jsx("div",{style:{color:"#64748b",fontSize:"0.875rem",marginBottom:"0.25rem"},children:"Total Payments"}),e.jsxs("div",{style:{fontSize:"1.25rem",fontWeight:"bold",color:"#10b981"},children:["₦",Number(t.totalPayments).toLocaleString()]})]}),e.jsxs("div",{children:[e.jsx("div",{style:{color:"#64748b",fontSize:"0.875rem",marginBottom:"0.25rem"},children:"Balance"}),e.jsxs("div",{style:{fontSize:"1.25rem",fontWeight:"bold",color:Number(t.balance)>0?"#ef4444":"#10b981"},children:["₦",Number(t.balance).toLocaleString()]})]})]})]}),e.jsxs("div",{style:{display:"flex",gap:"1rem",marginBottom:"1.5rem"},children:[e.jsx("button",{onClick:()=>r(!0),style:{padding:"0.75rem 1.5rem",background:"#3b82f6",color:"white",border:"none",borderRadius:"6px",cursor:"pointer"},children:"Add Charge"}),e.jsx("button",{onClick:()=>c(!0),style:{padding:"0.75rem 1.5rem",background:"#10b981",color:"white",border:"none",borderRadius:"6px",cursor:"pointer"},children:"Add Payment"})]}),e.jsxs("div",{style:{marginBottom:"2rem"},children:[e.jsx("h3",{style:{marginBottom:"1rem",color:"#1e293b"},children:"Charges"}),e.jsx("div",{style:{background:"#f8fafc",borderRadius:"6px",padding:"1rem"},children:((b=t.charges)==null?void 0:b.length)===0?e.jsx("div",{style:{color:"#94a3b8",textAlign:"center",padding:"1rem"},children:"No charges"}):e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{padding:"0.5rem",textAlign:"left",color:"#64748b",fontSize:"0.875rem"},children:"Description"}),e.jsx("th",{style:{padding:"0.5rem",textAlign:"left",color:"#64748b",fontSize:"0.875rem"},children:"Category"}),e.jsx("th",{style:{padding:"0.5rem",textAlign:"right",color:"#64748b",fontSize:"0.875rem"},children:"Amount"})]})}),e.jsx("tbody",{children:(o=t.charges)==null?void 0:o.map(a=>e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"0.5rem",color:"#1e293b"},children:a.description}),e.jsx("td",{style:{padding:"0.5rem",color:"#64748b"},children:a.category}),e.jsxs("td",{style:{padding:"0.5rem",textAlign:"right",fontWeight:"500",color:"#1e293b"},children:["₦",Number(a.total).toLocaleString()]})]},a.id))})]})})]}),e.jsxs("div",{children:[e.jsx("h3",{style:{marginBottom:"1rem",color:"#1e293b"},children:"Payments"}),e.jsx("div",{style:{background:"#f8fafc",borderRadius:"6px",padding:"1rem"},children:((x=t.payments)==null?void 0:x.length)===0?e.jsx("div",{style:{color:"#94a3b8",textAlign:"center",padding:"1rem"},children:"No payments"}):e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{padding:"0.5rem",textAlign:"left",color:"#64748b",fontSize:"0.875rem"},children:"Date"}),e.jsx("th",{style:{padding:"0.5rem",textAlign:"left",color:"#64748b",fontSize:"0.875rem"},children:"Method"}),e.jsx("th",{style:{padding:"0.5rem",textAlign:"right",color:"#64748b",fontSize:"0.875rem"},children:"Amount"}),e.jsx("th",{style:{padding:"0.5rem",textAlign:"left",color:"#64748b",fontSize:"0.875rem"},children:"Status"})]})}),e.jsx("tbody",{children:(S=t.payments)==null?void 0:S.map(a=>e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"0.5rem",color:"#1e293b"},children:w(new Date(a.createdAt),"MMM dd, yyyy HH:mm")}),e.jsx("td",{style:{padding:"0.5rem",color:"#64748b"},children:a.method}),e.jsxs("td",{style:{padding:"0.5rem",textAlign:"right",fontWeight:"500",color:"#10b981"},children:["₦",Number(a.amount).toLocaleString()]}),e.jsx("td",{style:{padding:"0.5rem"},children:e.jsx("span",{style:{padding:"0.25rem 0.5rem",borderRadius:"4px",fontSize:"0.75rem",background:a.status==="completed"?"#d1fae5":"#fee2e2",color:a.status==="completed"?"#065f46":"#991b1b"},children:a.status})})]},a.id))})]})})]}),s&&e.jsx(H,{folioId:t.id,onClose:()=>r(!1),onSuccess:()=>{r(!1),u()}}),d&&e.jsx(U,{folioId:t.id,onClose:()=>c(!1),onSuccess:()=>{c(!1),u()}})]})})}function H({folioId:t,onClose:l,onSuccess:u}){const{user:s}=A(),[r,d]=m.useState({description:"",category:"other",amount:"",quantity:"1",taxRate:""}),[c,p]=m.useState(!1),b=async o=>{o.preventDefault(),p(!0);try{await C.post(`/tenants/${s==null?void 0:s.tenantId}/folios/${t}/charges`,{description:r.description,category:r.category,amount:parseFloat(r.amount),quantity:parseInt(r.quantity),taxRate:r.taxRate?parseFloat(r.taxRate):void 0}),k.success("Charge added successfully"),u()}catch{}finally{p(!1)}};return e.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:2e3,padding:"1rem"},onClick:l,children:e.jsxs("div",{style:{background:"white",borderRadius:"8px",padding:"2rem",width:"100%",maxWidth:"500px"},onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem"},children:[e.jsx("h2",{style:{color:"#1e293b"},children:"Add Charge"}),e.jsx("button",{onClick:l,style:{background:"none",border:"none",fontSize:"1.5rem",cursor:"pointer",color:"#94a3b8"},children:e.jsx(W,{size:24})})]}),e.jsx("form",{onSubmit:b,children:e.jsxs("div",{style:{display:"grid",gap:"1rem"},children:[e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Description *"}),e.jsx("input",{type:"text",value:r.description,onChange:o=>d({...r,description:o.target.value}),required:!0,style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"},placeholder:"e.g., Room service, Mini bar, etc."})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Category *"}),e.jsxs("select",{value:r.category,onChange:o=>d({...r,category:o.target.value}),required:!0,style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"},children:[e.jsx("option",{value:"room_rate",children:"Room Rate"}),e.jsx("option",{value:"extra",children:"Extra"}),e.jsx("option",{value:"tax",children:"Tax"}),e.jsx("option",{value:"discount",children:"Discount"}),e.jsx("option",{value:"other",children:"Other"})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"2fr 1fr",gap:"1rem"},children:[e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Amount (₦) *"}),e.jsx("input",{type:"number",step:"0.01",min:"0",value:r.amount,onChange:o=>d({...r,amount:o.target.value}),required:!0,style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"},placeholder:"0.00"})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Quantity *"}),e.jsx("input",{type:"number",min:"1",value:r.quantity,onChange:o=>d({...r,quantity:o.target.value}),required:!0,style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"}})]})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Tax Rate (%)"}),e.jsx("input",{type:"number",step:"0.01",min:"0",max:"100",value:r.taxRate,onChange:o=>d({...r,taxRate:o.target.value}),style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"},placeholder:"Optional"})]}),e.jsxs("div",{style:{display:"flex",gap:"1rem",marginTop:"1rem"},children:[e.jsx("button",{type:"button",onClick:l,style:{flex:1,padding:"0.75rem",background:"#f1f5f9",color:"#475569",border:"none",borderRadius:"6px",cursor:"pointer",fontWeight:"500"},children:"Cancel"}),e.jsx("button",{type:"submit",disabled:c,style:{flex:1,padding:"0.75rem",background:c?"#94a3b8":"#3b82f6",color:"white",border:"none",borderRadius:"6px",cursor:c?"not-allowed":"pointer",fontWeight:"500"},children:c?"Adding...":"Add Charge"})]})]})})]})})}function U({folioId:t,onClose:l,onSuccess:u}){const{user:s}=A(),[r,d]=m.useState({amount:"",method:"cash",reference:"",paymentGateway:"manual",gatewayTransactionId:"",notes:""}),[c,p]=m.useState(!1),b=async o=>{o.preventDefault(),p(!0);try{await C.post(`/tenants/${s==null?void 0:s.tenantId}/payments`,{folioId:t,amount:parseFloat(r.amount),method:r.method,reference:r.reference||void 0,paymentGateway:r.paymentGateway!=="manual"?r.paymentGateway:void 0,gatewayTransactionId:r.gatewayTransactionId||void 0,notes:r.notes||void 0}),k.success("Payment added successfully"),u()}catch{}finally{p(!1)}};return e.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:2e3,padding:"1rem"},onClick:l,children:e.jsxs("div",{style:{background:"white",borderRadius:"8px",padding:"2rem",width:"100%",maxWidth:"500px"},onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem"},children:[e.jsx("h2",{style:{color:"#1e293b"},children:"Add Payment"}),e.jsx("button",{onClick:l,style:{background:"none",border:"none",fontSize:"1.5rem",cursor:"pointer",color:"#94a3b8"},children:e.jsx(W,{size:24})})]}),e.jsx("form",{onSubmit:b,children:e.jsxs("div",{style:{display:"grid",gap:"1rem"},children:[e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Amount (₦) *"}),e.jsx("input",{type:"number",step:"0.01",min:"0.01",value:r.amount,onChange:o=>d({...r,amount:o.target.value}),required:!0,style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"},placeholder:"0.00"})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Payment Method *"}),e.jsxs("select",{value:r.method,onChange:o=>d({...r,method:o.target.value}),required:!0,style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"},children:[e.jsx("option",{value:"cash",children:"Cash"}),e.jsx("option",{value:"card",children:"Card"}),e.jsx("option",{value:"bank_transfer",children:"Bank Transfer"}),e.jsx("option",{value:"other",children:"Other"})]})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Payment Gateway"}),e.jsxs("select",{value:r.paymentGateway,onChange:o=>d({...r,paymentGateway:o.target.value}),style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"},children:[e.jsx("option",{value:"manual",children:"Manual Entry"}),e.jsx("option",{value:"paystack",children:"Paystack"}),e.jsx("option",{value:"flutterwave",children:"Flutterwave"}),e.jsx("option",{value:"stripe",children:"Stripe"})]})]}),r.paymentGateway!=="manual"&&e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Gateway Transaction ID"}),e.jsx("input",{type:"text",value:r.gatewayTransactionId,onChange:o=>d({...r,gatewayTransactionId:o.target.value}),style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"},placeholder:"Transaction ID from gateway"})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Reference Number"}),e.jsx("input",{type:"text",value:r.reference,onChange:o=>d({...r,reference:o.target.value}),style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px"},placeholder:"Optional reference number"})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"0.5rem",color:"#475569",fontWeight:"500"},children:"Notes"}),e.jsx("textarea",{value:r.notes,onChange:o=>d({...r,notes:o.target.value}),rows:3,style:{width:"100%",padding:"0.75rem",border:"1px solid #cbd5e1",borderRadius:"6px",resize:"vertical"},placeholder:"Optional notes"})]}),e.jsxs("div",{style:{display:"flex",gap:"1rem",marginTop:"1rem"},children:[e.jsx("button",{type:"button",onClick:l,style:{flex:1,padding:"0.75rem",background:"#f1f5f9",color:"#475569",border:"none",borderRadius:"6px",cursor:"pointer",fontWeight:"500"},children:"Cancel"}),e.jsx("button",{type:"submit",disabled:c,style:{flex:1,padding:"0.75rem",background:c?"#94a3b8":"#10b981",color:"white",border:"none",borderRadius:"6px",cursor:c?"not-allowed":"pointer",fontWeight:"500"},children:c?"Adding...":"Add Payment"})]})]})})]})})}export{ne as default};
