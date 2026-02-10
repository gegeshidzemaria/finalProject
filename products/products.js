const API = "https://fakestoreapi.com/products";

const productsContainer = document.getElementById("products");
const spinner = document.getElementById("spinner");
const categoryNav = document.getElementById("categoryNav");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const sortSelect = document.getElementById("sortSelect");
const drawer = document.getElementById("drawer");


document.getElementById("openDrawer").onclick = () => drawer.classList.add("open");
document.getElementById("closeDrawer").onclick = () => drawer.classList.remove("open");


let cart = JSON.parse(localStorage.getItem("cart")) || {};
let products = [];
let currentFilter = "all";


async function load() {
  spinner.classList.remove("hidden");
  try {
    const res = await fetch(API);
    products = await res.json();
    setupCategories();
    render(products);
  } catch (err) {
    console.error("Error fetching products:", err);
  } finally {
    spinner.classList.add("hidden");
  }
}
load();


function render(list) {
  productsContainer.innerHTML = "";

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product";

    const img = document.createElement("img");
    img.src = product.image;
    card.appendChild(img);

    const title = document.createElement("div");
    title.className = "title";
    title.textContent = product.title;
    card.appendChild(title);

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = "$" + product.price.toFixed(2);
    card.appendChild(price);

    const addArea = document.createElement("div");
    addArea.className = "add-area";
    renderButton(addArea, product);
    card.appendChild(addArea);

    productsContainer.appendChild(card);
  });
}

function renderButton(container, product) {
  const qty = cart[product.id]?.qty || 0;
  container.innerHTML = "";

  if (qty === 0) {
    const addBtn = document.createElement("button");
    addBtn.className = "add-btn";
    addBtn.textContent = "ADD TO CART";
    addBtn.onclick = () => {
      cart[product.id] = { ...product, qty: 1 };
      saveCart();
      renderButton(container, product);
      updateCartCount();
    };
    container.appendChild(addBtn);
    return;
  }

  const qtyControls = document.createElement("div");
  qtyControls.className = "qty";

  const minus = document.createElement("button");
  minus.textContent = "−";
  minus.onclick = () => {
    if(cart[product.id].qty > 1) cart[product.id].qty--;
    else delete cart[product.id];
    saveCart();
    renderButton(container, product);
    updateCartCount();
  };

  const label = document.createElement("span");
  label.textContent = cart[product.id].qty;

  const plus = document.createElement("button");
  plus.textContent = "+";
  plus.onclick = () => {
    cart[product.id].qty++;
    saveCart();
    renderButton(container, product);
    updateCartCount();
  };

  qtyControls.append(minus, label, plus);

  const removeBtn = document.createElement("button");
  removeBtn.className = "remove-btn";
  removeBtn.textContent = "REMOVE";
  removeBtn.onclick = () => {
    delete cart[product.id];
    saveCart();
    renderButton(container, product);
    updateCartCount();
  };

  container.append(qtyControls, removeBtn);
}


function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}


function updateCartCount() {
  const totalQty = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalQty;
}


function setupCategories() {
  const cats = ["all", ...new Set(products.map(p => p.category))];

  cats.forEach(c => {
    const li = document.createElement("li");
    li.textContent = c.toUpperCase();
    li.onclick = () => {
      currentFilter = c;
      filterSelect.value = c;
      render(applyAll());
    };
    categoryNav.appendChild(li);

    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    filterSelect.appendChild(opt);
  });
}


filterSelect.onchange = () => {
  currentFilter = filterSelect.value;
  render(applyAll());
};
sortSelect.onchange = () => render(applyAll());
searchInput.oninput = () => render(applyAll());

function applyAll() {
  let list = [...products];
  if (currentFilter !== "all") list = list.filter(p => p.category === currentFilter);

  const q = searchInput.value.toLowerCase();
  if (q) list = list.filter(p => p.category.toLowerCase().includes(q));

  if (sortSelect.value === "low") list.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high") list.sort((a, b) => b.price - a.price);

  return list;
}


document.getElementById("cartIcon").onclick = () => {
  window.location.href = "/cart/cart.html";
};

updateCartCount();


const funnySales = document.getElementById("funnySales");
if (funnySales) {
  funnySales.onclick = () => {
    window.open("https://www.youtube.com/watch?v=qrm8w-pV120&list=RDqrm8w-pV120&start_radio=1", "_blank");
  };
}


const chatIcon = document.getElementById("chatIcon");
const chatWindow = document.getElementById("chatWindow");
const closeChat = document.getElementById("closeChat");

if (chatIcon && chatWindow) {
  chatIcon.onclick = () => chatWindow.classList.toggle("hidden");
  closeChat.onclick = () => chatWindow.classList.add("hidden");
}


const logo = document.querySelector(".logo img");
logo.onclick = () => {
  window.location.href = "../products/products.html"; 
};
