/* ================= DATA ================= */
const foods = [
  {id:1,name:"Margherita Pizza",price:299,cat:"Pizza",img:"https://images.unsplash.com/photo-1513104890138-7c749659a591"},
  {id:2,name:"Chicken Pizza",price:349,cat:"Pizza",img:"https://www.allrecipes.com/thmb/ee0daLeNNIUcrKbm5nxwFXheMDM=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/AR-24878-bbq-chicken-pizza-beauty-4x3-39cd80585ad04941914dca4bd82eae3d.jpg"},
  {id:3,name:"Veg Burger",price:149,cat:"Burger",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd"},
  {id:4,name:"Chicken Burger",price:199,cat:"Burger",img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add"},
  {id:5,name:"Veg Biryani",price:219,cat:"Biryani",img:"https://www.cookingcarnival.com/wp-content/uploads/2025/09/Vegetable-Dum-Biryani-5.jpg"},
  {id:6,name:"Chicken Biryani",price:299,cat:"Biryani",img:"https://ministryofcurry.com/wp-content/uploads/2024/06/chicken-biryani-5.jpg"},
  {id:7,name:"Chocolate Cake",price:179,cat:"Dessert",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAaLkZ372UCHUQzqoFOlYr-fBajbFCKG1iHw&s"},
  {id:8,name:"Mango Juice",price:129,cat:"Drinks",img:"https://images.unsplash.com/photo-1525385133512-2f3bdd039054"},
  {id:9,name:"ButterMilk",price:99,cat:"Drinks",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSucw6REVCvM3tV28aerY2ZMIQ4ov3mA9kQw&s"}
];

const categoriesList = ["All","Pizza","Burger","Biryani","Dessert","Drinks"];
let cart = [];
let currentCategory = "All";

/* ================= DOM ================= */
const menu = document.getElementById("menu");
const categories = document.getElementById("categories");
const cartDiv = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const totalEl = document.getElementById("total");
const cartCount = document.getElementById("cartCount");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const checkout = document.getElementById("checkout");
const search = document.getElementById("search");

/* ================= OBSERVER ================= */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
});

/* ================= INIT ================= */
renderCategories();
renderMenu();

/* ================= FUNCTIONS ================= */
function renderCategories() {
  categories.innerHTML = "";
  categoriesList.forEach(cat => {
    const div = document.createElement("div");
    div.className = "category" + (cat === "All" ? " active" : "");
    div.textContent = cat;
    div.onclick = () => {
      currentCategory = cat;
      document.querySelectorAll(".category").forEach(c => c.classList.remove("active"));
      div.classList.add("active");
      renderMenu();
    };
    categories.appendChild(div);
  });
}

function renderMenu() {
  menu.innerHTML = "";
  const term = search.value.toLowerCase();

  foods
    .filter(f =>
      (currentCategory === "All" || f.cat === currentCategory) &&
      f.name.toLowerCase().includes(term)
    )
    .forEach(food => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${food.img}" loading="lazy">
        <div class="card-body">
          <h4>${food.name}</h4>
          <div class="price">₹${food.price}</div>
          <button class="add">Add to Cart</button>
        </div>
      `;
      card.querySelector(".add").onclick = () => addToCart(food);
      menu.appendChild(card);
      observer.observe(card);
    });
}

function addToCart(food) {
  const item = cart.find(i => i.id === food.id);
  item ? item.qty++ : cart.push({...food, qty: 1});
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0, count = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}">
        <div>
          <strong>${item.name}</strong>
          <div>₹${item.price}</div>
          <div class="qty">
            <button onclick="changeQty(${item.id},-1)">−</button>
            ${item.qty}
            <button onclick="changeQty(${item.id},1)">+</button>
          </div>
        </div>
      </div>
    `;
  });

  totalEl.textContent = total;
  cartCount.textContent = count;
}

window.changeQty = function(id, diff) {
  const item = cart.find(i => i.id === id);
  item.qty += diff;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
};

/* ================= EVENTS ================= */
openCart.onclick = () => {
  cartDiv.classList.add("open");
  overlay.classList.add("show");
};

closeCart.onclick = overlay.onclick = () => {
  cartDiv.classList.remove("open");
  overlay.classList.remove("show");
};

checkout.onclick = () => {
  if (!cart.length) return;
  alert("Order placed successfully!");
  cart = [];
  updateCart();
  cartDiv.classList.remove("open");
  overlay.classList.remove("show");
};

let debounce;
search.oninput = () => {
  clearTimeout(debounce);
  debounce = setTimeout(renderMenu, 300);
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    cartDiv.classList.remove("open");
    overlay.classList.remove("show");
  }
});
