// MENU DATA
const menuItems = [
  { name: "Masala Dosa", price: 80, category: "breakfast", img: "https://tse3.mm.bing.net/th/id/OIP.XSCo5S6kP3o-7-jVqH4vGgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Poha", price: 50, category: "breakfast", img: "https://th.bing.com/th/id/OIP.ihzgnMqRMLgOIEUoVPZXLwHaHa?w=310&h=198&c=7&rs=1&bgcl=fffffe&r=0&o=6&dpr=1.3&pid=23.1" },
  { name: "Veg Thali", price: 150, category: "lunch", img: "https://i.redd.it/f69km2tizqx11.jpg" },
  { name: "Paneer Butter Masala", price: 180, category: "lunch", img: "https://img.freepik.com/premium-photo/delicious-paneer-butter-masala-photography_928503-851.jpg?w=2000" },
  { name: "Dal Makhani", price: 160, category: "dinner", img: "https://www.kuchpakrahahai.in/wp-content/uploads/2016/08/dal-makhani-720x720.jpg" },
  { name: "Tandoori Roti", price: 20, category: "dinner", img: "https://tse2.mm.bing.net/th/id/OIP.FDwIw_jUWoMIWuuWBpxp2gHaFX?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Samosa", price: 30, category: "snacks", img: "https://spoton-prod-websites-user-assets.s3.amazonaws.com/static/uploads/HQnnEh7uQ72oytkq2Rwu_mathura-indian-restaurant-b3.jpg" },
  { name: "Pav Bhaji", price: 120, category: "snacks", img: "https://static.india.com/wp-content/uploads/2024/08/PAV-BHAJI-1.jpg?impolicy=Medium_Widthonly&w=920" },
  { name: "Chole Bhature", price: 140, category: "breakfast", img: "https://www.tastekatadka.com/wp-content/uploads/2015/02/PUNJABI-CHOLE-BHATURE-RECIPE.jpg" },
  { name: "Idli Sambar", price: 60, category: "breakfast", img: "https://img.freepik.com/premium-photo/delicious-indian-dish-idli-idly-with-sambar-coconut-chutney-green-chutney_136354-18332.jpg" },
  { name: "Chicken Biryani", price: 220, category: "lunch", img: "https://img.freepik.com/premium-photo/chicken-biryani_948735-14376.jpg" },
  { name: "Fish Curry", price: 200, category: "dinner", img: "https://i.ytimg.com/vi/qstxR_Jh4aY/maxresdefault.jpg" },
  { name: "Gulab Jamun", price: 50, category: "dessert", img: "https://cdn3.foodviva.com/static-content/food-images/diwali-recipes/gulab-jamun-milk-powder/gulab-jamun-milk-powder-1.jpg" },
  { name: "Rasgulla", price: 50, category: "dessert", img: "https://img.freepik.com/premium-photo/spongy-rasgulla_57665-24115.jpg" }
];



let orders = {};
let tables = Array(5).fill(false); // table occupancy
let selectedTable = null;
let orderType = null;

const menuGrid = document.getElementById("menuGrid");
const orderList = document.getElementById("orderList");
const totalAmount = document.getElementById("totalAmount");
const tableGrid = document.getElementById("tableGrid");
const proceedOrderBtn = document.getElementById("proceedOrderBtn");
const tableSection = document.getElementById("tableSection");
const cartToggleBtn = document.getElementById("cartToggleBtn");
const orderSectionEl = document.getElementById("orderSection");
const cartCountEl = document.getElementById("cartCount");

// RENDER MENU
function renderMenu(category="all") {
  menuGrid.innerHTML = "";
  const filtered = category === "all" ? menuItems : menuItems.filter(item => item.category === category);
  filtered.forEach(item => {
    const originalIdx = menuItems.indexOf(item);
    const div = document.createElement("div");
    div.className = "col-6 col-md-4";
    div.innerHTML = `
      <div class="menu-card">
        <img src="${item.img}" />
        <div class="p-2 d-flex flex-column justify-content-between" style="height: 120px;">
          <div>
            <h6>${item.name}</h6>
            <p>₹${item.price}</p>
          </div>
          <button class="btn btn-sm btn-primary w-100" onclick="addToOrder(${originalIdx})">
            <i class="bi bi-cart-plus"></i> Add
          </button>
        </div>
      </div>`;
    menuGrid.appendChild(div);
  });
}

// TOGGLE ORDER PANEL ON MOBILE
cartToggleBtn.addEventListener("click", () => {
  orderSectionEl.classList.add("active");
});

// CLOSE BUTTON
document.getElementById("closeOrderBtn").addEventListener("click", () => {
  orderSectionEl.classList.remove("active");
});

// CLOSE WHEN CLICK OUTSIDE
document.addEventListener("click", (e) => {
  if(window.innerWidth < 992){ // only for mobile
    if(orderSectionEl.classList.contains("active") && !orderSectionEl.contains(e.target) && e.target !== cartToggleBtn){
      orderSectionEl.classList.remove("active");
    }
  }
});

// UPDATE ORDER LIST
function updateOrderList() {
  orderList.innerHTML = "";
  let total = 0;
  let itemCount = 0;

  Object.keys(orders).forEach(idx => {
    const item = orders[idx];
    total += item.price * item.qty;
    itemCount += item.qty;
    const div = document.createElement("div");
    div.className = "order-item";
    div.innerHTML = `
      <span>${item.name}</span>
      <div class="d-flex align-items-center">
        <button onclick="decreaseQty(${idx})">-</button>
        <span class="qty">${item.qty}</span>
        <button onclick="increaseQty(${idx})">+</button>
        <span class="ms-2">₹${item.price * item.qty}</span>
      </div>`;
    orderList.appendChild(div);
  });

  totalAmount.textContent = total;
  cartCountEl.textContent = itemCount;

  proceedOrderBtn.style.display = (Object.keys(orders).length>0 && (orderType=="takeaway" || (orderType=="dinein" && selectedTable))) ? "block" : "none";
}

// ADD TO ORDER
function addToOrder(idx) {
  if (!orders[idx]) orders[idx] = { ...menuItems[idx], qty: 1 };
  else orders[idx].qty += 1;
  updateOrderList();
}

// INCREASE/DECREASE QTY
function increaseQty(idx){ orders[idx].qty += 1; updateOrderList(); }
function decreaseQty(idx){ 
  orders[idx].qty -= 1; 
  if(orders[idx].qty<=0) delete orders[idx];
  updateOrderList();
}

// CATEGORY FILTER
document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", ()=>{ 
    document.querySelectorAll(".category-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.category);
  });
});

// ORDER TYPE BUTTONS
document.getElementById("dineInBtn").onclick = ()=>{
  orderType="dinein"; 
  tableSection.style.display = "block"; 
  renderTables();
  updateOrderList();
};
document.getElementById("takeawayBtn").onclick = ()=>{
  orderType="takeaway"; 
  tableSection.style.display = "none"; 
  selectedTable = null; 
  updateOrderList();
};

// TABLE SELECTION
function renderTables() {
  tableGrid.innerHTML = "";
  tables.forEach((occupied, idx)=>{
    const btn = document.createElement("button");
    btn.className = "table-btn " + (occupied ? "occupied" : "available");
    btn.textContent = idx+1;
    if(!occupied) btn.onclick = ()=>{
      selectedTable = idx+1;
      tableGrid.querySelectorAll(".table-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      updateOrderList();
    };
    tableGrid.appendChild(btn);
  });
}

// PROCEED ORDER BUTTON
proceedOrderBtn.addEventListener("click", () => {
  if (orderType === "dinein" && !selectedTable) {
    alert("Please select a table before proceeding.");
    return;
  }
  if (Object.keys(orders).length === 0) {
    alert("Your cart is empty.");
    return;
  }
  let summary = "Your order:\n";
  Object.values(orders).forEach(item => {
    summary += `${item.name} x${item.qty} = ₹${item.qty * item.price}\n`;
  });
  summary += `Total: ₹${totalAmount.textContent}\n`;
  if (orderType === "dinein") summary += `Table: ${selectedTable}\n`;
  summary += `Order Type: ${orderType === "dinein" ? "Dine-in" : "Takeaway"}`;
  alert(summary);
});

// INITIAL RENDER
renderMenu();
updateOrderList();