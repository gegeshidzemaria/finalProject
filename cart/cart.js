let cart = JSON.parse(localStorage.getItem("cart")) || {};

const cartItemsContainer = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");
const emptyCartMsg = document.getElementById("empty-cart-msg");
const checkoutBtn = document.getElementById("checkout-btn");


const backBtn = document.querySelector(".header-right a"); 
backBtn.onclick = (e) => {
  e.preventDefault();
  window.location.href = "../products/products.html";
};


function renderCart() {
  cartItemsContainer.innerHTML = "";

  const cartIds = Object.keys(cart);
  if(cartIds.length === 0){
    emptyCartMsg.style.display = "block";
    document.getElementById("total-price-container").style.display = "none";
    return;
  } else {
    emptyCartMsg.style.display = "none";
    document.getElementById("total-price-container").style.display = "flex";
  }

  let total = 0;

  cartIds.forEach(id => {
    const item = cart[id];
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    const div = document.createElement("div");
    div.className = "cart-item";


    const img = document.createElement("img");
    img.src = item.image;
    div.appendChild(img);


    const title = document.createElement("div");
    title.className = "title";
    title.textContent = item.title;
    div.appendChild(title);


    const price = document.createElement("div");
    price.className = "price";
    price.textContent = "$" + item.price.toFixed(2);
    div.appendChild(price);


    const qtyControls = document.createElement("div");
    qtyControls.className = "qty-controls";

    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.onclick = () => {
      if(item.qty > 1) item.qty--;
      else delete cart[id];
      saveAndRender();
    };

    const qtyLabel = document.createElement("span");
    qtyLabel.textContent = item.qty;

    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.onclick = () => {
      item.qty++;
      saveAndRender();
    };

    qtyControls.append(minus, qtyLabel, plus);
    div.appendChild(qtyControls);


    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "REMOVE";
    removeBtn.onclick = () => {
      delete cart[id];
      saveAndRender();
    };
    div.appendChild(removeBtn);

    cartItemsContainer.appendChild(div);
  });

  totalPriceEl.textContent = total.toFixed(2);
}


function saveAndRender(){
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}


checkoutBtn.onclick = () => {
  if(Object.keys(cart).length === 0) return;


  const donation = 100;
  alert(`🎉 CONGRATULATIONS! 🎉\n\n${donation} USD will be magically deducted from your card as a donation. Thank you for your unexpected generosity!\n\nYour order is confirmed! \n\nP.S.: Do not text us, we never answer our customers `);

  cart = {};
  saveAndRender();
  window.location.href = "../products/products.html"; 
}


renderCart();


