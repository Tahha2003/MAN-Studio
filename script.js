// ========== Payment Account Details (Hidden from customers) ==========
const PAYMENT_ACCOUNTS = {
  jazzcash: {
    number: "03001234567", // Replace with your JazzCash number
    name: "MAN Studio",
    deepLink: "jazzcash://send?number=03001234567", // JazzCash deep link
    fallback: "https://jazzcash.com.pk/"
  },
  bank: {
    accountNumber: "1234567890123", // Replace with your bank account number
    accountTitle: "MAN Studio",
    bankName: "Bank Name", // Replace with your bank name
    iban: "PK00XXXX1234567890123456", // Replace with your IBAN if applicable
    deepLink: null, // Bank apps vary, using generic approach
    fallback: "https://yourbank.com/transfer" // Replace with your bank's transfer URL
  },
  other: {
    easypaisa: "03123456789", // Replace if you use EasyPaisa
    upaisa: "03212345678", // Replace if you use UPAisa
    deepLink: "easypaisa://send?number=03123456789", // EasyPaisa deep link
    fallback: "https://easypaisa.com.pk/"
  }
};

// ========== Data (demo catalog) ==========
const CATALOG = [
  // Shirts - Simple
  {
    id: 1,
    title: "Classic White Tee",
    price: 24.0,
    tag: "Bestseller",
    category: "Shirts",
    subcategory: "simple",
    gender: "male",
    img: "https://images.unsplash.com/photo-1520975916450-2d5157f3d4c3?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=6a6c8b4f9a7c",
  },
  {
    id: 2,
    title: "Charcoal Crew",
    price: 26.0,
    tag: "Popular",
    category: "Shirts",
    subcategory: "simple",
    gender: "male",
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3e3c2b2a7e5f",
  },
  {
    id: 3,
    title: "Heather Grey Tee",
    price: 22.0,
    tag: "Classic",
    category: "Shirts",
    subcategory: "simple",
    gender: "female",
    img: "https://images.unsplash.com/photo-1544161515-4ab3c1f9a2d3?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=d4e5b9c3c5f1",
  },
  // Shirts - Sweatshirt
  {
    id: 4,
    title: "Navy Sweatshirt",
    price: 35.0,
    tag: "New",
    category: "Shirts",
    subcategory: "sweatshirt",
    gender: "male",
    img: "https://images.unsplash.com/photo-1543168256-4188115762d0?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=8b7a1e0a2b6e",
  },
  {
    id: 5,
    title: "Olive Sweatshirt",
    price: 33.0,
    tag: "Eco",
    category: "Shirts",
    subcategory: "sweatshirt",
    gender: "female",
    img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=7c9f1a8e3d5b",
  },
  // Shirts - Polo
  {
    id: 6,
    title: "Black Polo Shirt",
    price: 32.0,
    tag: "Premium",
    category: "Shirts",
    subcategory: "polo",
    gender: "male",
    img: "https://images.unsplash.com/photo-1520975602330-8d0f5a1c3a1a?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=4c9b6a6a1b2c",
  },
  {
    id: 7,
    title: "White Polo Classic",
    price: 30.0,
    tag: "Bestseller",
    category: "Shirts",
    subcategory: "polo",
    gender: "male",
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  // Shirts - Full Sleeves
  {
    id: 8,
    title: "Long Sleeve Tee",
    price: 28.0,
    tag: "Popular",
    category: "Shirts",
    subcategory: "fullsleeves",
    gender: "male",
    img: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  // Shirts - Tank
  {
    id: 9,
    title: "Tank Top Black",
    price: 20.0,
    tag: "New",
    category: "Shirts",
    subcategory: "tank",
    gender: "male",
    img: "https://images.unsplash.com/photo-1618354691372-d3a8e0d128b6?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  // Hoodies - Zippers
  {
    id: 10,
    title: "Zip Hoodie Grey",
    price: 45.0,
    tag: "Bestseller",
    category: "Hoodies",
    subcategory: "zippers",
    gender: "male",
    img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    id: 11,
    title: "Zip Hoodie Navy",
    price: 47.0,
    tag: "Popular",
    category: "Hoodies",
    subcategory: "zippers",
    gender: "female",
    img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  // Hoodies - Kangaroo
  {
    id: 12,
    title: "Kangaroo Hoodie Black",
    price: 42.0,
    tag: "Classic",
    category: "Hoodies",
    subcategory: "kangaroo",
    gender: "male",
    img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    id: 13,
    title: "Kangaroo Hoodie Pink",
    price: 44.0,
    tag: "New",
    category: "Hoodies",
    subcategory: "kangaroo",
    gender: "female",
    img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    id: 14,
    title: "Kids Kangaroo Hoodie",
    price: 35.0,
    tag: "Eco",
    category: "Hoodies",
    subcategory: "kangaroo",
    gender: "children",
    img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  // Pants
  {
    id: 15,
    title: "Classic Jeans",
    price: 55.0,
    tag: "Bestseller",
    category: "Pants",
    subcategory: "jeans",
    gender: "male",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    id: 16,
    title: "Slim Fit Pants",
    price: 50.0,
    tag: "Popular",
    category: "Pants",
    subcategory: "slim",
    gender: "male",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  // Jackets
  {
    id: 17,
    title: "Denim Jacket",
    price: 65.0,
    tag: "Premium",
    category: "Jackets",
    subcategory: "denim",
    gender: "male",
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    id: 18,
    title: "Leather Jacket",
    price: 120.0,
    tag: "Premium",
    category: "Jackets",
    subcategory: "leather",
    gender: "male",
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  // Tracksuit
  {
    id: 19,
    title: "Sport Tracksuit",
    price: 75.0,
    tag: "New",
    category: "Tracksuit",
    subcategory: "full",
    gender: "male",
    img: "https://images.unsplash.com/photo-1618354691372-d3a8e0d128b6?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    id: 20,
    title: "Kids Tracksuit",
    price: 60.0,
    tag: "Popular",
    category: "Tracksuit",
    subcategory: "full",
    gender: "children",
    img: "https://images.unsplash.com/photo-1618354691372-d3a8e0d128b6?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3",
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

// ========== Mobile Menu Toggle ==========
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mainNav = document.getElementById("mainNav");

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("mobile-active");
  });
  
  // Close menu when clicking on a link
  document.querySelectorAll("#mainNav a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("mobile-active");
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!mainNav.contains(e.target) && mainNav.classList.contains("mobile-active")) {
      mainNav.classList.remove("mobile-active");
    }
  });
}

// ========== Filter State ==========
let filterState = {
  sort: "default",
  priceRange: "all",
  gender: "all",
  category: "all",
  subcategory: "all"
};

// Subcategory mapping
const SUBCATEGORIES = {
  Hoodies: ["zippers", "kangaroo"],
  Shirts: ["simple", "sweatshirt", "dropsholder", "polo", "fullsleeves", "tank"],
  Pants: ["jeans", "slim", "cargo", "chinos"],
  Jackets: ["denim", "leather", "bomber", "windbreaker"],
  Tracksuit: ["full", "top", "bottom"]
};

// Fix subcategory name for fullsleeves (catalog uses "fullsleeves")
const SUBCATEGORY_MAP = {
  "fullsleeves": "fullsleeves"
};

// ========== Render products ========
const productsGrid = document.getElementById("productsGrid");
const latestList = document.getElementById("latestList");
const reviewsGrid = document.getElementById("reviewsGrid");

function money(n) {
  return "$" + n.toFixed(2);
}

function getFilteredProducts() {
  let filtered = [...CATALOG];
  
  // Filter by gender
  if (filterState.gender !== "all") {
    filtered = filtered.filter(p => p.gender === filterState.gender);
  }
  
  // Filter by category
  if (filterState.category !== "all") {
    filtered = filtered.filter(p => p.category === filterState.category);
  }
  
  // Filter by subcategory
  if (filterState.subcategory !== "all" && filterState.category !== "all") {
    filtered = filtered.filter(p => p.subcategory === filterState.subcategory);
  }
  
  // Filter by price range
  if (filterState.priceRange !== "all") {
    const [min, max] = filterState.priceRange.split("-").map(Number);
    filtered = filtered.filter(p => {
      if (max === undefined || max === 999) {
        return p.price >= min;
      }
      return p.price >= min && p.price <= max;
    });
  }
  
  // Sort
  if (filterState.sort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filterState.sort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (filterState.sort === "name") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }
  
  return filtered;
}

// Update subcategory filter based on selected category
function updateSubcategoryFilter() {
  const subcategoryGroup = document.getElementById("subcategoryGroup");
  const subcategoryFilters = document.getElementById("subcategoryFilters");
  
  if (filterState.category === "all") {
    subcategoryGroup.style.display = "none";
    filterState.subcategory = "all";
  } else {
    subcategoryGroup.style.display = "block";
    const subcats = SUBCATEGORIES[filterState.category] || [];
    
    subcategoryFilters.innerHTML = `
      <button class="filter-btn active" data-subcategory="all">All</button>
      ${subcats.map(sub => `
        <button class="filter-btn" data-subcategory="${sub}">${sub.charAt(0).toUpperCase() + sub.slice(1)}</button>
      `).join("")}
    `;
    
    // Add event listeners to new buttons
    subcategoryFilters.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        subcategoryFilters.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        filterState.subcategory = e.target.dataset.subcategory;
        renderProducts();
      });
    });
    
    // Reset to "all" when category changes
    filterState.subcategory = "all";
  }
  
  // Render products after updating subcategory filter
  renderProducts();
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productsGrid.innerHTML = "";
  
  if (filtered.length === 0) {
    productsGrid.innerHTML = '<div class="muted" style="grid-column: 1/-1; text-align: center; padding: 40px;">No products match your filters. Try adjusting your selection.</div>';
    return;
  }
  
  filtered.forEach((p) => {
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

// ========== Filter Event Handlers ==========
const sortFilter = document.getElementById("sortFilter");
const priceFilter = document.getElementById("priceFilter");
const genderFilters = document.getElementById("genderFilters");
const categoryFilters = document.getElementById("categoryFilters");
const clearFilters = document.getElementById("clearFilters");

// Sort filter
if (sortFilter) {
  sortFilter.addEventListener("change", (e) => {
    filterState.sort = e.target.value;
    renderProducts();
  });
}

// Price filter
if (priceFilter) {
  priceFilter.addEventListener("change", (e) => {
    filterState.priceRange = e.target.value;
    renderProducts();
  });
}

// Gender filter
if (genderFilters) {
  genderFilters.addEventListener("click", (e) => {
    if (e.target.classList.contains("filter-btn")) {
      genderFilters.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
      });
      e.target.classList.add("active");
      filterState.gender = e.target.dataset.gender;
      renderProducts();
    }
  });
}

// Category filter
if (categoryFilters) {
  categoryFilters.addEventListener("click", (e) => {
    if (e.target.classList.contains("filter-btn")) {
      categoryFilters.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
      });
      e.target.classList.add("active");
      filterState.category = e.target.dataset.category;
      updateSubcategoryFilter(); // This will call renderProducts() internally
    }
  });
}

// Clear all filters
if (clearFilters) {
  clearFilters.addEventListener("click", () => {
    filterState = {
      sort: "default",
      priceRange: "all",
      gender: "all",
      category: "all",
      subcategory: "all"
    };
    
    if (sortFilter) sortFilter.value = "default";
    if (priceFilter) priceFilter.value = "all";
    
    // Reset gender buttons
    if (genderFilters) {
      genderFilters.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.gender === "all") btn.classList.add("active");
      });
    }
    
    // Reset category buttons
    if (categoryFilters) {
      categoryFilters.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.category === "all") btn.classList.add("active");
      });
    }
    
    // Hide and reset subcategory
    const subcategoryGroup = document.getElementById("subcategoryGroup");
    if (subcategoryGroup) {
      subcategoryGroup.style.display = "none";
    }
    
    renderProducts();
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
  modal.style.padding = "20px";
  modal.style.overflowY = "auto";
  modal.className = "quick-view-modal";
  
  // Check if mobile
  const isMobile = window.innerWidth <= 768;
  const gridCols = isMobile ? "1fr" : "1fr 1fr";
  const imgHeight = isMobile ? "250px" : "320px";
  
  modal.innerHTML = `
        <div style="background:var(--card);padding:${isMobile ? '16px' : '18px'};border-radius:12px;max-width:820px;width:100%;display:grid;grid-template-columns:${gridCols};gap:${isMobile ? '16px' : '12px'};margin:auto">
          <img src="${
            p.img
          }" style="width:100%;height:${imgHeight};object-fit:cover;border-radius:8px">
          <div style="display:flex;flex-direction:column;gap:12px">
            <div>
              <h3 style="margin:0 0 8px;font-size:${isMobile ? '18px' : '20px'}">${p.title}</h3>
              <div class="muted" style="font-size:${isMobile ? '12px' : '14px'}">${p.tag} • 100% cotton • Machine wash</div>
              <p style="margin-top:12px;font-size:${isMobile ? '13px' : '14px'};line-height:1.6">A comfortable everyday T‑shirt with a modern silhouette. Perfect for layering or wearing alone.</p>
            </div>
            <div style="display:flex;flex-direction:${isMobile ? 'column' : 'row'};gap:${isMobile ? '10px' : '8px'};margin-top:auto;align-items:${isMobile ? 'stretch' : 'center'}">
              <div style="font-weight:800;font-size:${isMobile ? '20px' : '24px'};${isMobile ? '' : 'flex:1'}">${money(
              p.price
            )}</div>
              <button class="btn" onclick="addToCart(${
    p.id
  });document.body.removeChild(this.closest('.quick-view-modal'))" style="flex:${isMobile ? '1' : '0'};min-height:44px">Add to cart</button>
              <button class="btn" onclick="this.closest('.quick-view-modal').remove()" style="flex:${isMobile ? '1' : '0'};min-height:44px;background:transparent;color:var(--muted);border:1px solid var(--muted)">Close</button>
            </div>
          </div>
        </div>
      `;
  document.body.appendChild(modal);
  
  // Close on background click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
  
  // Close on Escape key
  const escHandler = (e) => {
    if (e.key === "Escape") {
      modal.remove();
      document.removeEventListener("keydown", escHandler);
    }
  };
  document.addEventListener("keydown", escHandler);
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

// ========== Payment Method Handler ==========
function openPaymentMethod(method, event) {
  const entries = Object.entries(CART);
  if (entries.length === 0) {
    alert("Your cart is empty. Add a product before proceeding to payment.");
    return;
  }
  
  // Mark this payment method as selected
  document.querySelectorAll(".payment-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  if (event && event.target) {
    event.target.closest(".payment-btn")?.classList.add("active");
  }
  
  const subtotal = Object.entries(CART).reduce((sum, [id, qty]) => {
    const product = CATALOG.find(p => p.id == id);
    return sum + (product ? product.price * qty : 0);
  }, 0);
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.0;
  const total = subtotal + shipping;
  
  const account = PAYMENT_ACCOUNTS[method];
  if (!account) return;
  
  // Create payment details modal
  showPaymentModal(method, account, total);
}

// ========== Payment Modal ==========
function showPaymentModal(method, account, total) {
  // Remove existing modal if any
  const existingModal = document.getElementById("paymentModal");
  if (existingModal) {
    existingModal.remove();
  }
  
  const modal = document.createElement("div");
  modal.id = "paymentModal";
  modal.style.cssText = `
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    background: rgba(2, 6, 23, 0.7);
    backdrop-filter: blur(4px);
    z-index: 10000;
    padding: 20px;
  `;
  
  let paymentDetails = "";
  let paymentTitle = "";
  let paymentIcon = "";
  
  if (method === "jazzcash") {
    paymentTitle = "JazzCash Payment";
    paymentIcon = "💳";
    paymentDetails = `
      <div class="payment-detail-row">
        <span class="payment-label">JazzCash Number:</span>
        <span class="payment-value">${account.number}</span>
      </div>
      <div class="payment-detail-row">
        <span class="payment-label">Account Name:</span>
        <span class="payment-value">${account.name}</span>
      </div>
    `;
  } else if (method === "bank") {
    paymentTitle = "Bank Transfer";
    paymentIcon = "🏦";
    paymentDetails = `
      <div class="payment-detail-row">
        <span class="payment-label">Bank Name:</span>
        <span class="payment-value">${account.bankName}</span>
      </div>
      <div class="payment-detail-row">
        <span class="payment-label">Account Number:</span>
        <span class="payment-value">${account.accountNumber}</span>
      </div>
      <div class="payment-detail-row">
        <span class="payment-label">Account Title:</span>
        <span class="payment-value">${account.accountTitle}</span>
      </div>
      ${account.iban ? `
      <div class="payment-detail-row">
        <span class="payment-label">IBAN:</span>
        <span class="payment-value">${account.iban}</span>
      </div>
      ` : ''}
    `;
  } else if (method === "other") {
    paymentTitle = "Other Payment Methods";
    paymentIcon = "💰";
    paymentDetails = `
      ${account.easypaisa ? `
      <div class="payment-detail-row">
        <span class="payment-label">EasyPaisa Number:</span>
        <span class="payment-value">${account.easypaisa}</span>
      </div>
      ` : ''}
      ${account.upaisa ? `
      <div class="payment-detail-row">
        <span class="payment-label">UPAisa Number:</span>
        <span class="payment-value">${account.upaisa}</span>
      </div>
      ` : ''}
    `;
  }
  
  modal.innerHTML = `
    <div class="payment-modal-content">
      <div class="payment-modal-header">
        <h3>${paymentIcon} ${paymentTitle}</h3>
        <button class="payment-modal-close" onclick="closePaymentModal()">×</button>
      </div>
      <div class="payment-modal-body">
        <div class="payment-amount">
          <span class="payment-amount-label">Total Amount:</span>
          <span class="payment-amount-value">$${total.toFixed(2)}</span>
        </div>
        <div class="payment-details">
          <h4>Payment Details:</h4>
          ${paymentDetails}
        </div>
        <div class="payment-instructions">
          <p>Please send the exact amount to the account details shown above. After payment, you can proceed with checkout.</p>
        </div>
      </div>
      <div class="payment-modal-footer">
        <button class="btn payment-copy-btn" onclick="copyPaymentDetails('${method}')">📋 Copy Details</button>
        <button class="btn payment-open-app-btn" onclick="openPaymentApp('${method}')">Open ${method === 'jazzcash' ? 'JazzCash' : method === 'bank' ? 'Bank App' : 'Payment App'}</button>
        <button class="btn" onclick="closePaymentModal()" style="background: transparent; color: var(--muted);">Cancel</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Close on background click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closePaymentModal();
    }
  });
  
  // Close on Escape key
  document.addEventListener("keydown", function escHandler(e) {
    if (e.key === "Escape") {
      closePaymentModal();
      document.removeEventListener("keydown", escHandler);
    }
  });
}

function closePaymentModal() {
  const modal = document.getElementById("paymentModal");
  if (modal) {
    modal.remove();
  }
}

function copyPaymentDetails(method) {
  const account = PAYMENT_ACCOUNTS[method];
  if (!account) return;
  
  let textToCopy = "";
  
  if (method === "jazzcash") {
    textToCopy = `JazzCash Number: ${account.number}\nAccount Name: ${account.name}`;
  } else if (method === "bank") {
    textToCopy = `Bank: ${account.bankName}\nAccount Number: ${account.accountNumber}\nAccount Title: ${account.accountTitle}`;
    if (account.iban) {
      textToCopy += `\nIBAN: ${account.iban}`;
    }
  } else if (method === "other") {
    if (account.easypaisa) textToCopy += `EasyPaisa: ${account.easypaisa}\n`;
    if (account.upaisa) textToCopy += `UPAisa: ${account.upaisa}`;
  }
  
  navigator.clipboard.writeText(textToCopy).then(() => {
    const btn = document.querySelector(".payment-copy-btn");
    const originalText = btn.textContent;
    btn.textContent = "✓ Copied!";
    btn.style.background = "var(--accent)";
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = "";
    }, 2000);
  }).catch(() => {
    alert("Failed to copy. Please copy manually:\n\n" + textToCopy);
  });
}

function openPaymentApp(method) {
  const account = PAYMENT_ACCOUNTS[method];
  if (!account) return;
  
  // Close modal first
  closePaymentModal();
  
  // Try to open the app
  if (method === "jazzcash") {
    // Try deep link
    try {
      window.location.href = account.deepLink;
    } catch (e) {
      window.open(account.deepLink, "_blank");
    }
    // Fallback to web
    setTimeout(() => {
      window.open(account.fallback, "_blank");
    }, 1500);
  } else if (method === "bank") {
    if (account.deepLink) {
      try {
        window.location.href = account.deepLink;
      } catch (e) {
        window.open(account.deepLink, "_blank");
      }
    }
    if (account.fallback) {
      setTimeout(() => {
        window.open(account.fallback, "_blank");
      }, 1000);
    }
  } else if (method === "other") {
    if (account.deepLink) {
      try {
        window.location.href = account.deepLink;
      } catch (e) {
        window.open(account.deepLink, "_blank");
      }
    }
    setTimeout(() => {
      window.open(account.fallback, "_blank");
    }, 1500);
  }
}

// Expose functions to window
window.closePaymentModal = closePaymentModal;
window.copyPaymentDetails = copyPaymentDetails;
window.openPaymentApp = openPaymentApp;

// Expose to window for onclick handlers
window.openPaymentMethod = openPaymentMethod;

// checkout handler
function submitCheckout(e) {
  e.preventDefault();
  const entries = Object.entries(CART);
  if (entries.length === 0) {
    alert("Your cart is empty. Add a product before placing an order.");
    return false;
  }
  
  // Optional: Check if payment method was selected
  // Uncomment below if you want to require payment method selection
  /*
  const paymentSelected = document.querySelector(".payment-btn.active");
  if (!paymentSelected) {
    alert("Please select a payment method before placing your order.");
    return false;
  }
  */
  
  // mock processing
  alert("Order placed — thank you! (This is a demo checkout)\n\nPlease complete payment using the selected payment method.");
  CART = {};
  saveCart();
  e.target.reset();
  
  // Reset payment button states
  document.querySelectorAll(".payment-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  
  return false;
}

// cart button quick open
document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
});

// Payment button active state is handled in openPaymentMethod function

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

// ========== Scroll to Top Button ==========
const scrollToTopBtn = document.getElementById("scrollToTop");

// Show/hide button based on scroll position
function toggleScrollToTop() {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.classList.add("visible");
  } else {
    scrollToTopBtn.classList.remove("visible");
  }
}

// Scroll to top function
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Event listeners
window.addEventListener("scroll", toggleScrollToTop);
scrollToTopBtn.addEventListener("click", scrollToTop);
