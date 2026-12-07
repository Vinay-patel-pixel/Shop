/*
  Maa Ambe Furniture — simple static catalogue.
  Update WHATSAPP_NUMBER and the products array below to personalise the site.
  WhatsApp number must include country code, digits only (example: 919876543210).
*/
const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // Replace with the owner's WhatsApp number.

const products = [
  {
    id: 1, name: "The Everyday Sofa", category: "Living Room", price: 18999,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
    description: "A welcoming sofa for slow mornings, long conversations, and everyday comfort.",
    badge: "Bestseller", featured: true, available: true
  },
  {
    id: 2, name: "Solid Wood Dining Set", category: "Dining", price: 24999,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    description: "A warm dining centrepiece for family meals and get-togethers.",
    badge: "Timeless", featured: true, available: true
  },
  {
    id: 3, name: "Calmwood Bed Frame", category: "Bedroom", price: 21999,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    description: "A clean, understated bed frame to make your bedroom feel restful.",
    badge: "", featured: true, available: true
  },
  {
    id: 4, name: "Accent Lounge Chair", category: "Living Room", price: 7499,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80",
    description: "A cosy corner chair for reading, relaxing, or adding a little character.",
    badge: "New arrival", featured: true, available: true
  },
  {
    id: 5, name: "Minimal Side Table", category: "Living Room", price: 2499,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=80",
    description: "A handy surface for your favourite book, cup of chai, or table lamp.",
    badge: "", featured: false, available: true
  },
  {
    id: 6, name: "Everyday Plastic Chair", category: "Plastic & Fibre", price: 699,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80",
    description: "A lightweight, versatile seating option for home or extra guests.",
    badge: "Practical pick", featured: true, available: true
  },
  {
    id: 7, name: "Home Storage Cabinet", category: "Storage", price: 5999,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80",
    description: "Keep everyday essentials tidy with simple, useful storage.",
    badge: "", featured: false, available: true
  },
  {
    id: 8, name: "Fibre Utility Stool", category: "Plastic & Fibre", price: 499,
    image: "https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=900&q=80",
    description: "A compact utility piece for those small jobs around the house.",
    badge: "", featured: false, available: true
  }
];

const rupees = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(value);

function whatsappUrl(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  if (!number || number.includes("XXXXXXXXXX")) {
    return `https://wa.me/?text=${text}`;
  }
  return `https://wa.me/${number}?text=${text}`;
}

function productCard(product) {
  const stock = product.available ? "Available to enquire" : "Currently unavailable";
  const action = product.available
    ? `<a class="enquire-button" href="${whatsappUrl(`Hello Maa Ambe Furniture, I'm interested in ${product.name} (${rupees(product.price)}). Is it available?`)}" target="_blank" rel="noopener">Enquire on WhatsApp <span>↗</span></a>`
    : `<span class="enquire-button disabled" aria-disabled="true">Currently unavailable</span>`;
  return `<article class="product-card">
    <a class="product-image-wrap" href="${whatsappUrl(`Hello Maa Ambe Furniture, please share more details about ${product.name}.`)}" target="_blank" rel="noopener" aria-label="Ask about ${product.name}">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
      <span class="image-arrow">↗</span>
    </a>
    <div class="product-info">
      <div class="product-meta"><span>${product.category}</span><span class="${product.available ? "stock-ok" : "stock-out"}"><i></i>${stock}</span></div>
      <h3>${product.name}</h3><p class="product-description">${product.description}</p>
      <div class="product-bottom"><strong class="product-price">${rupees(product.price)}</strong>${action}</div>
    </div>
  </article>`;
}

function renderFeatured() {
  const target = document.querySelector("#featured-products");
  if (target) target.innerHTML = products.filter(p => p.featured).slice(0, 4).map(productCard).join("");
}

function renderCatalog() {
  const target = document.querySelector("#all-products");
  if (!target) return;
  const search = document.querySelector("#product-search").value.trim().toLowerCase();
  const category = document.querySelector(".filter-chip.active")?.dataset.category || "All";
  const sort = document.querySelector("#sort-products").value;
  let list = products.filter(p => {
    const matchesSearch = [p.name, p.category, p.description].join(" ").toLowerCase().includes(search);
    return matchesSearch && (category === "All" || p.category === category);
  });
  if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  target.innerHTML = list.map(productCard).join("");
  document.querySelector("#catalog-count").textContent = `${list.length} ${list.length === 1 ? "product" : "products"} to explore`;
  document.querySelector("#empty-state").hidden = list.length !== 0;
}

function setupCatalog() {
  const filters = document.querySelector("#category-filters");
  if (!filters) return;
  const categories = ["All", ...new Set(products.map(p => p.category))];
  filters.innerHTML = categories.map((category, index) => `<button class="filter-chip ${index === 0 ? "active" : ""}" data-category="${category}" type="button">${category}</button>`).join("");
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("category");
  if (requested && categories.includes(requested)) {
    filters.querySelectorAll(".filter-chip").forEach(btn => btn.classList.toggle("active", btn.dataset.category === requested));
  }
  filters.addEventListener("click", event => {
    const btn = event.target.closest(".filter-chip");
    if (!btn) return;
    filters.querySelectorAll(".filter-chip").forEach(item => item.classList.toggle("active", item === btn));
    renderCatalog();
  });
  document.querySelector("#product-search").addEventListener("input", renderCatalog);
  document.querySelector("#sort-products").addEventListener("change", renderCatalog);
  document.querySelector("#clear-filters").addEventListener("click", () => {
    document.querySelector("#product-search").value = "";
    document.querySelector("#sort-products").value = "featured";
    filters.querySelectorAll(".filter-chip").forEach(btn => btn.classList.toggle("active", btn.dataset.category === "All"));
    renderCatalog();
  });
  renderCatalog();
}

function setupSharedUI() {
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  document.querySelectorAll("[data-whatsapp-link]").forEach(link => {
    link.href = whatsappUrl("Hello Maa Ambe Furniture, I'd like to know more about your products.");
  });
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupSharedUI();
  renderFeatured();
  setupCatalog();
});
