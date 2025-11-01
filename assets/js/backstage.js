const api_path = 'scrooge';
const token = 'qqe9Ex5AkGbGuNiQjK00MgaODUf1';

// 初始化
function init() {
    getOrderList()
}

function renderOrder(data) {
    const list = document.querySelector("#orderList");
    let str = "";
    const totalObj = {};
    const totalCat = {};
    data.forEach(function (item) {
        let status = ""
        const productTitles = item.products.map(p => p.title).join('<br>');
        const createdAt = item.createdAt
        const date = new Date(createdAt * 1000); // 乘 1000 轉毫秒
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const formatted = `${year}/${month}/${day}`;
        if (item.paid === true) {
            status = "已處理"
        } else {
            status = "未處理"
        }
        str += `
        <tr id="${item.id}">
        <td>${item.id}</td>
        <td>
            <p>${item.user.name}</p>
            <p>${item.user.tel}</p>
        </td>
        <td>${item.user.address}</td>
        <td>${item.user.email}</td>
        <td>
            <p>${productTitles}</p>
        </td>
        <td>${formatted}</td>
        <td class="orderStatus">
            <a href="#">${status}</a>
        </td>
        <td>
            <input type="button" class="delSingleOrder-Btn" value="刪除">
        </td>
        </tr>
            `;

        item.products.forEach(p => {
            totalObj[p.title] = (totalObj[p.title] || 0) + 1;
        });
        item.products.forEach(p => {
            totalCat[p.category] = (totalCat[p.category] || 0) + 1;
        });
    });

    list.innerHTML = str;

    let newData = Object.keys(totalObj).map(key => [key, totalObj[key]]);
    newData.sort((a, b) => b[1] - a[1]);
    const topThree = newData.slice(0, 3);
    const others = newData.slice(3);

    if (others.length > 0) {
        const othersTotal = others.reduce((sum, item) => sum + item[1], 0);
        topThree.push(["其他", othersTotal]);
    }

    let newDataCat = Object.keys(totalCat).map(key => [key, totalCat[key]]);
    let chart = c3.generate({
        bindto: '#chart',
        data: {
            type: "pie",
            columns: topThree
        },
        size: {
            width: 555,
        }
    });
    let chart2 = c3.generate({
        bindto: '#chart2',
        data: {
            type: "pie",
            columns: newDataCat
        },
        size: {
            width: 555,
        }
    });
}

// 取得訂單列表
function getOrderList() {
    axios.get(`https://livejs-api.hexschool.io/api/livejs/v1/admin/${api_path}/orders`,
        {
            headers: {
                'Authorization': token
            }
        })
        .then(function (response) {
            let data = response.data.orders;
            console.log(data);
            renderOrder(data)
        })
}

// 修改訂單狀態
function editOrderList(orderId) {
    axios.put(`https://livejs-api.hexschool.io/api/livejs/v1/admin/${api_path}/orders`,
        {
            "data": {
                "id": orderId,
                "paid": true
            }
        },
        {
            headers: {
                'Authorization': token
            }
        })
        .then(function (response) {
            console.log(response.data);
            getOrderList()
        })
}

// 刪除全部訂單
function deleteAllOrder() {
    axios.delete(`https://livejs-api.hexschool.io/api/livejs/v1/admin/${api_path}/orders`,
        {
            headers: {
                'Authorization': token
            }
        })
        .then(function (response) {
            console.log(response.data);
            getOrderList()
        })
}

// 刪除特定訂單
function deleteOrderItem(orderId) {
    axios.delete(`https://livejs-api.hexschool.io/api/livejs/v1/admin/${api_path}/orders/${orderId}`,
        {
            headers: {
                'Authorization': token
            }
        })
        .then(function (response) {
            console.log(response.data);
            getOrderList()
        })
}

init()

// 刪除特定訂單或修改訂單狀態
const orderTable = document.querySelector('.orderPage-table');
orderTable.addEventListener('click', function (e) {
    // 刪除單筆
    if (e.target.closest('.delSingleOrder-Btn')) {
        e.preventDefault();
        const tr = e.target.closest('tr');
        const orderId = tr.id;
        deleteOrderItem(orderId)
    }

    // 修改狀態
    if (e.target.closest('.orderStatus')) {
        e.preventDefault();
        const tr = e.target.closest('tr');
        const orderId = tr.id;
        editOrderList(orderId)
    }
});

// 刪除全部訂單
const discardAll = document.querySelector('.discardAllBtn');
discardAll.addEventListener('click', function (e) {
    e.preventDefault();
    deleteAllOrder()
});