import"./main-4YE6TxjW.js";const s="scrooge";function p(){m(),n(),document.querySelector(".productSelect").addEventListener("change",function(){const o=this.value;h(o)})}function u(t){const o=document.querySelector(".productWrap");let e="";t.forEach(function(c){let r=Number(c.price).toLocaleString(),a=Number(c.origin_price).toLocaleString();e+=`
        <li id="${c.id}" class="productCard">
        <h4 class="productType">新品</h4>
        <img
          src="${c.images}"
          alt="">
        <a href="#" class="addCardBtn">加入購物車</a>
        <h3>${c.title}</h3>
        <del class="originPrice">NT$${a}</del>
        <p class="nowPrice">NT$${r}</p>
      </li>
        `}),o.innerHTML=e}function f(t){const o=document.querySelector("#cartBody");let e="",c=0;t.forEach(function(r){let a=Number(r.product.price).toLocaleString(),i=r.quantity,l=Number(r.product.price*i).toLocaleString();c+=r.product.price*i,e+=`
        <tr id="${r.id}">
        <td>
          <div class="cardItem-title">
            <img src="${r.product.images}" alt="">
            <p>${r.product.title}</p>
          </div>
        </td>
        <td>NT$${a}</td>
        <td>${i}</td>
        <td>NT$${l}</td>
        <td class="discardBtn">
          <a href="#" class="material-icons">
            clear
          </a>
        </td>
      </tr>
        `}),c=Number(c).toLocaleString(),e+=`
    <tr>
    <td>
      <a href="#" class="discardAllBtn">刪除所有品項</a>
    </td>
    <td></td>
    <td></td>
    <td>
      <p>總金額</p>
    </td>
    <td>NT$${c}</td>
    </tr>
    `,o.innerHTML=e}function h(t){axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${s}/products`).then(function(o){let e=o.data.products,c=[];t==="全部"?c=e:c=e.filter(function(r){return r.category===t}),console.log(c),u(c)}).catch(function(o){console.error("取得資料失敗",o)})}function m(){axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${s}/products`).then(function(t){let o=t.data.products;u(o)}).catch(function(t){console.error("取得資料失敗",t)})}function v(t,o){axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${s}/carts`).then(function(e){let r=e.data.carts.find(i=>i.product.id===t),a=o;return r&&(a+=r.quantity),axios.post(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${s}/carts`,{data:{productId:t,quantity:a}})}).then(function(e){console.log("加入購物車成功",e.data),n()}).catch(function(e){console.error("加入購物車失敗",e)})}function n(){axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${s}/carts`).then(function(t){let o=t.data.carts;f(o)}).catch(function(t){console.error("取得購物車失敗：",t)})}function g(){axios.delete(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${s}/carts`).then(function(t){console.log(t.data),n()})}function $(t){axios.delete(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${s}/carts/${t}`).then(function(o){console.log(o.data),n()})}function j(t,o,e,c,r){axios.post(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${s}/orders`,{data:{user:{name:t,tel:o,email:e,address:c,payment:r}}}).then(function(a){console.log(a.data),alert("送出訂單成功！"),n()}).catch(function(a){console.log(a.response.data)})}p();const x=document.querySelector(".productWrap");x.addEventListener("click",function(t){t.preventDefault();const e=t.target.closest(".productCard").id;v(e,1),n()});const y=document.querySelector(".shoppingCart-table");y.addEventListener("click",function(t){if(t.target.closest(".discardBtn")){t.preventDefault();const e=t.target.closest("tr").id;$(e)}t.target.closest(".discardAllBtn")&&(t.preventDefault(),g())});const d=document.querySelector(".orderInfo-form");d.addEventListener("submit",function(t){t.preventDefault();const o=new FormData(d),e=Object.fromEntries(o.entries());let c=e.customerName,r=e.customerPhone,a=e.customerEmail,i=e.customerAddress,l=e.tradeWay;j(c,r,a,i,l),d.reset()});
