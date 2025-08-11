// ========== Data (demo catalog) ==========
const CATALOG = [
  {
    id: 1,
    title: "Classic White Tee",
    price: 24.0,
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1520975916450-2d5157f3d4c3?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=6a6c8b4f9a7c",
  },
  {
    id: 2,
    title: "Charcoal Crew",
    price: 26.0,
    tag: "Popular",
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3e3c2b2a7e5f",
  },
  {
    id: 3,
    title: "Heather Grey Tee",
    price: 22.0,
    tag: "Classic",
    img: "https://images.unsplash.com/photo-1544161515-4ab3c1f9a2d3?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=d4e5b9c3c5f1",
  },
  {
    id: 4,
    title: "Navy Pocket Tee",
    price: 28.0,
    tag: "New",
    img: "https://images.unsplash.com/photo-1543168256-4188115762d0?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=8b7a1e0a2b6e",
  },
  {
    id: 5,
    title: "Olive Relaxed Tee",
    price: 27.0,
    tag: "Eco",
    img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=7c9f1a8e3d5b",
  },
  {
    id: 6,
    title: "Black Slim Fit",
    price: 29.0,
    tag: "Premium",
    img: "https://images.unsplash.com/photo-1520975602330-8d0f5a1c3a1a?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=4c9b6a6a1b2c",
  },
];

// ========== Utilities ==========
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

// Theme toggle + persist
const themeToggle = document.getElementById("themeToggle");
function setTheme(t) {
  document.body.setAttribute("data-theme", t);
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("ms_theme", t);
  themeToggle.textContent = t === "dark" ? "☀️" : "🌙";
}
themeToggle.addEventListener("click", () =>
  setTheme(
    document.body.getAttribute("data-theme") === "dark" ? "light" : "dark"
  )
);
(function initTheme() {
  const saved = localStorage.getItem("ms_theme");
  if (saved) setTheme(saved);
  else if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  )
    setTheme("dark");
  else setTheme("light");
})();

// Smooth reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("in-view");
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// ========== Render products ========
const productsGrid = document.getElementById("productsGrid");
const latestList = document.getElementById("latestList");
const reviewsGrid = document.getElementById("reviewsGrid");

function money(n) {
  return "$" + n.toFixed(2);
}

function renderProducts() {
  productsGrid.innerHTML = "";
  CATALOG.forEach((p) => {
    const el = document.createElement("article");
    el.className = "product fade-in";
    el.innerHTML = `
          <img src="${p.img}" alt="${p.title}">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div style="font-weight:700">${p.title}</div>
            <div class="tag">${p.tag}</div>
          </div>
          <div class="muted">Classic cut — 100% combed cotton</div>
          <div class="meta">
            <div class="price">${money(p.price)}</div>
            <div style="display:flex;gap:8px">
              <button class="btn" onclick="addToCart(${p.id})">Add</button>
              <button class="btn icon-btn" onclick="openQuickView(${
                p.id
              })">👁️</button>
            </div>
          </div>
        `;
    productsGrid.appendChild(el);
    observer.observe(el);
  });
}

function renderLatest() {
  latestList.innerHTML = "";
  CATALOG.slice(0, 4).forEach((p) => {
    const el = document.createElement("div");
    el.className = "latest-card product fade-in";
    el.innerHTML = `<img src="${p.img}" alt="${
      p.title
    }"><div style="display:flex;justify-content:space-between;align-items:center"><div>${
      p.title
    }</div><div class="price">${money(p.price)}</div></div>`;
    latestList.appendChild(el);
    observer.observe(el);
  });
}

function renderReviews() {
  const REVIEWS = [
    { name: "Aisha", text: "The fit is perfect and fabric feels premium." },
    { name: "Omar", text: "Fast shipping and great customer service." },
    { name: "Sam", text: "I bought 3 — they never lose shape." },
  ];
  reviewsGrid.innerHTML = "";
  REVIEWS.forEach((r) => {
    const el = document.createElement("div");
    el.className = "review fade-in";
    el.innerHTML = `<strong>${r.name}</strong><p class="muted" style="margin-top:6px">${r.text}</p>`;
    reviewsGrid.appendChild(el);
    observer.observe(el);
  });
}

// ========== Quick view modal (simple) =========
function openQuickView(id) {
  const p = CATALOG.find((x) => x.id === id);
  const modal = document.createElement("div");
  modal.style.position = "fixed";
  modal.style.inset = 0;
  modal.style.display = "grid";
  modal.style.placeItems = "center";
  modal.style.background = "rgba(2,6,23,0.6)";
  modal.style.zIndex = 9999;
  modal.innerHTML = `
        <div style="background:var(--card);padding:18px;border-radius:12px;max-width:820px;width:96%;display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <img src="${
            p.img
          }" style="width:100%;height:320px;object-fit:cover;border-radius:8px">
          <div>
            <h3 style="margin:0 0 8px">${p.title}</h3>
            <div class="muted">${p.tag} • 100% cotton • Machine wash</div>
            <p style="margin-top:12px">A comfortable everyday T‑shirt with a modern silhouette. Perfect for layering or wearing alone.</p>
            <div style="display:flex;gap:8px;margin-top:18px"><div style="font-weight:800">${money(
              p.price
            )}</div><button class="btn" onclick="addToCart(${
    p.id
  });document.body.removeChild(this.closest('div').parentNode.parentNode.parentNode)">Add to cart</button><button class="btn" onclick="this.closest('div').parentNode.parentNode.parentNode.remove()">Close</button></div>
          </div>
        </div>
      `;
  document.body.appendChild(modal);
}

// ========== Simple cart logic ===========
let CART = JSON.parse(localStorage.getItem("ms_cart") || "{}");
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const summaryItems = document.getElementById("summaryItems");
const summaryTotal = document.getElementById("summaryTotal");
const summaryShipping = document.getElementById("summaryShipping");

function saveCart() {
  localStorage.setItem("ms_cart", JSON.stringify(CART));
  updateCartUI();
}
function addToCart(id, qty = 1) {
  CART[id] = (CART[id] || 0) + qty;
  saveCart();
  // small animation feedback
  themeToggle.classList.add("pulse");
  setTimeout(() => themeToggle.classList.remove("pulse"), 600);
}
function removeFromCart(id) {
  delete CART[id];
  saveCart();
}
function updateCartUI() {
  const entries = Object.entries(CART).map(([id, qty]) => ({
    ...CATALOG.find((p) => p.id == id),
    qty: +qty,
  }));
  cartCount.textContent = entries.reduce((s, e) => s + e.qty, 0);
  cartItemsEl.innerHTML = "";
  if (entries.length === 0)
    cartItemsEl.innerHTML =
      '<div class="muted">Your cart is empty. Add items to proceed to checkout.</div>';
  else {
    entries.forEach((it) => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `<img src="${
        it.img
      }"><div style="flex:1"><div style="font-weight:700">${
        it.title
      }</div><div class="muted">Qty: ${
        it.qty
      }</div></div><div style="text-align:right"><div>${money(
        it.price * it.qty
      )}</div><button class="btn" style="margin-top:8px" onclick="removeFromCart(${
        it.id
      })">Remove</button></div>`;
      cartItemsEl.appendChild(div);
    });
  }
  const items = entries.reduce((s, e) => s + e.qty, 0);
  const subtotal = entries.reduce((s, e) => s + e.price * e.qty, 0);
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.0;
  summaryItems.textContent = items;
  summaryShipping.textContent = shipping === 0 ? "Free" : money(shipping);
  summaryTotal.textContent = money(subtotal + shipping);
}

// expose remove to window for inline onclick
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.openQuickView = openQuickView;

// checkout handler
function submitCheckout(e) {
  e.preventDefault();
  const entries = Object.entries(CART);
  if (entries.length === 0) {
    alert("Your cart is empty. Add a product before placing an order.");
    return false;
  }
  // mock processing
  alert("Order placed — thank you! (This is a demo checkout)");
  CART = {};
  saveCart();
  e.target.reset();
  return false;
}

// cart button quick open
document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
});

// init
renderProducts();
renderLatest();
renderReviews();
updateCartUI();
document.getElementById("year").textContent = new Date().getFullYear();

// small accessibility: keyboard focus styles
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
    e.preventDefault();
    document.querySelector('input[name="first"]').focus();
  }
});

// Add this JS to the end of your <script> block (after your other code)

const part1 = "Wear CONFIDENCE.";
const part2 = " Wear MAN STUDIO.";
const speed = 100; // typing speed
const delayBetween = 2500; // pause before deleting

let index = 0;
let isDeleting = false;
let fullText = part1 + part2;
let element = document.getElementById("typing-text");

function typeLoop() {
  if (!isDeleting) {
    index++;
    renderText(fullText.substring(0, index));

    if (index === fullText.length) {
      isDeleting = true;
      setTimeout(typeLoop, delayBetween);
      return;
    }
  } else {
    index--;
    renderText(fullText.substring(0, index));

    if (index === 0) {
      isDeleting = false;
    }
  }
  setTimeout(typeLoop, speed);
}

function renderText(current) {
  let colored = "";
  if (current.length <= part1.length) {
    // still typing first part
    colored = `<span class="white">${current}</span>`;
  } else {
    // typing into second part
    let first = current.substring(0, part1.length);
    let second = current.substring(part1.length);
    colored = `<span class="white">${first}</span><span class="skin">${second}</span>`;
  }
  element.innerHTML = colored;
}

typeLoop();
