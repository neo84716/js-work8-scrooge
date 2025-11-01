import"./main-4YE6TxjW.js";const i="scrooge",c="qqe9Ex5AkGbGuNiQjK00MgaODUf1";function y(){l()}function A(e){const o=document.querySelector("#orderList");let s="";const n={},d={};e.forEach(function(t){let r="";const p=t.products.map(a=>a.title).join("<br>"),$=t.createdAt,h=new Date($*1e3),j=h.getFullYear(),O=String(h.getMonth()+1).padStart(2,"0"),S=String(h.getDate()).padStart(2,"0"),b=`${j}/${O}/${S}`;t.paid===!0?r="已處理":r="未處理",s+=`
        <tr id="${t.id}">
        <td>${t.id}</td>
        <td>
            <p>${t.user.name}</p>
            <p>${t.user.tel}</p>
        </td>
        <td>${t.user.address}</td>
        <td>${t.user.email}</td>
        <td>
            <p>${p}</p>
        </td>
        <td>${b}</td>
        <td class="orderStatus">
            <a href="#">${r}</a>
        </td>
        <td>
            <input type="button" class="delSingleOrder-Btn" value="刪除">
        </td>
        </tr>
            `,t.products.forEach(a=>{n[a.title]=(n[a.title]||0)+1}),t.products.forEach(a=>{d[a.category]=(d[a.category]||0)+1})}),o.innerHTML=s;let u=Object.keys(n).map(t=>[t,n[t]]);u.sort((t,r)=>r[1]-t[1]);const f=u.slice(0,3),g=u.slice(3);if(g.length>0){const t=g.reduce((r,p)=>r+p[1],0);f.push(["其他",t])}let v=Object.keys(d).map(t=>[t,d[t]]);c3.generate({bindto:"#chart",data:{type:"pie",columns:f},size:{width:555}}),c3.generate({bindto:"#chart2",data:{type:"pie",columns:v},size:{width:555}})}function l(){axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/admin/${i}/orders`,{headers:{Authorization:c}}).then(function(e){let o=e.data.orders;console.log(o),A(o)})}function x(e){axios.put(`https://livejs-api.hexschool.io/api/livejs/v1/admin/${i}/orders`,{data:{id:e,paid:!0}},{headers:{Authorization:c}}).then(function(o){console.log(o.data),l()})}function m(){axios.delete(`https://livejs-api.hexschool.io/api/livejs/v1/admin/${i}/orders`,{headers:{Authorization:c}}).then(function(e){console.log(e.data),l()})}function D(e){axios.delete(`https://livejs-api.hexschool.io/api/livejs/v1/admin/${i}/orders/${e}`,{headers:{Authorization:c}}).then(function(o){console.log(o.data),l()})}y();const z=document.querySelector(".orderPage-table");z.addEventListener("click",function(e){if(e.target.closest(".delSingleOrder-Btn")){e.preventDefault();const s=e.target.closest("tr").id;D(s)}if(e.target.closest(".orderStatus")){e.preventDefault();const s=e.target.closest("tr").id;x(s)}});const E=document.querySelector(".discardAllBtn");E.addEventListener("click",function(e){e.preventDefault(),m()});
