const api_path = 'scrooge';
const token = 'qqe9Ex5AkGbGuNiQjK00MgaODUf1';

// 初始化
function init() {
    getProductsList();
    getCartList();

    const productSelect = document.querySelector('.productSelect');
    productSelect.addEventListener('change', function () {
        const selected = this.value;
        filterProductList(selected);
    });
}

// 渲染 Product
function renderProduct(data) {
    const list = document.querySelector(".productWrap");
    let str = "";


    data.forEach(function (item) {
        let price = Number(item.price).toLocaleString();
        let origin_price = Number(item.origin_price).toLocaleString();
        str += `
        <li id="${item.id}" class="productCard">
        <h4 class="productType">新品</h4>
        <img
          src="${item.images}"
          alt="">
        <a href="#" class="addCardBtn">加入購物車</a>
        <h3>${item.title}</h3>
        <del class="originPrice">NT$${origin_price}</del>
        <p class="nowPrice">NT$${price}</p>
      </li>
        `;
    });

    list.innerHTML = str;
}

// 渲染 Cart
function renderCart(data) {
    const list = document.querySelector("#cartBody");
    let str = "";
    let cartTotal = 0;

    data.forEach(function (item) {
        let price = Number(item.product['price']).toLocaleString();
        let qty = item.quantity;
        let totalPrice = Number(item.product['price'] * qty).toLocaleString();
        cartTotal += (item.product['price'] * qty);
        str += `
        <tr id="${item.id}">
        <td>
          <div class="cardItem-title">
            <img src="${item.product['images']}" alt="">
            <p>${item.product['title']}</p>
          </div>
        </td>
        <td>NT$${price}</td>
        <td>${qty}</td>
        <td>NT$${totalPrice}</td>
        <td class="discardBtn">
          <a href="#" class="material-icons">
            clear
          </a>
        </td>
      </tr>
        `;
    });
    cartTotal = Number(cartTotal).toLocaleString();
    str += `
    <tr>
    <td>
      <a href="#" class="discardAllBtn">刪除所有品項</a>
    </td>
    <td></td>
    <td></td>
    <td>
      <p>總金額</p>
    </td>
    <td>NT$${cartTotal}</td>
    </tr>
    `
    list.innerHTML = str;
}

// 篩選產品列表
function filterProductList(selected) {
    axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${api_path}/products`)
        .then(function (response) {
            let data = response.data['products'];
            let filteredData = []
            if (selected === '全部') {
                filteredData = data;
            } else {
                filteredData = data.filter(function (item) {
                    return item.category === selected;
                });
            }
            console.log(filteredData);
            renderProduct(filteredData);
        })
        .catch(function (err) {
            console.error("取得資料失敗", err);
        });
}

// 取得產品列表
function getProductsList() {
    axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${api_path}/products`)
        .then(function (response) {
            let data = response.data['products'];
            // console.log(data);
            renderProduct(data);
        })
        .catch(function (err) {
            console.error("取得資料失敗", err);
        });
}

// 加入購物車
function addCartItem(productId, addQty) {
    axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${api_path}/carts`)
        .then(function (response) {
            let carts = response.data.carts;

            let existingItem = carts.find(item => item.product.id === productId);

            let quantity = addQty;
            if (existingItem) {
                quantity += existingItem.quantity; // 如果已存在，加上現有數量
            }

            return axios.post(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${api_path}/carts`, {
                data: {
                    productId,
                    quantity
                }
            });
        })
        .then(function (response) {
            console.log('加入購物車成功', response.data);
            getCartList(); // 更新畫面
        })
        .catch(function (error) {
            console.error('加入購物車失敗', error);
        });
}

// 取得購物車列表
function getCartList() {
    axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${api_path}/carts`).
        then(function (response) {
            let data = response.data['carts']
            renderCart(data)
            // console.log(data);
        })
        .catch(function (error) {
            console.error('取得購物車失敗：', error);
        });
}

// 清除購物車內全部產品
function deleteAllCartList() {
    axios.delete(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${api_path}/carts`).
        then(function (response) {
            console.log(response.data);
            getCartList();
        })
}

// 刪除購物車內特定產品
function deleteCartItem(cartId) {
    axios.delete(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${api_path}/carts/${cartId}`)
        .then(function (response) {
            console.log(response.data);
            getCartList();
        })
}

// 送出購買訂單
function createOrder(name,tel,email,address,payment) {
    axios.post(`https://livejs-api.hexschool.io/api/livejs/v1/customer/${api_path}/orders`,
        {
            "data": {
                "user": {
                    "name": name,
                    "tel": tel,
                    "email": email,
                    "address": address,
                    "payment": payment
                }
            }
        }
    ).
        then(function (response) {
            console.log(response.data);
            alert("送出訂單成功！")
            getCartList();
        })
        .catch(function (error) {
            console.log(error.response.data);
        })
}

init()

// 點擊加入購物車
const productWrap = document.querySelector('.productWrap');
productWrap.addEventListener('click', function (e) {
    e.preventDefault();
    const card = e.target.closest('.productCard');
    const productId = card.id;
    // console.log('點擊商品 id:', productId);
    addCartItem(productId, 1);
    getCartList();
})

// 刪除全部產品或特定產品
const cartTable = document.querySelector('.shoppingCart-table');
cartTable.addEventListener('click', function(e) {
  // 刪除單筆
  if (e.target.closest('.discardBtn')) {
    e.preventDefault();
    const tr = e.target.closest('tr');
    const cartId = tr.id;
    deleteCartItem(cartId);
  }

  // 刪除所有
  if (e.target.closest('.discardAllBtn')) {
    e.preventDefault();
    deleteAllCartList();
  }
});

//送出訂單
const form = document.querySelector(".orderInfo-form")
form.addEventListener('submit',function(e){
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries())
    let name = data.customerName
    let tel = data.customerPhone
    let email = data.customerEmail
    let address = data.customerAddress
    let payment = data.tradeWay
    createOrder(name, tel, email, address, payment)
    form.reset();
})