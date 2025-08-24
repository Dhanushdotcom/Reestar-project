// Common: year + mobile nav
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const toggleBtn = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggleBtn && nav) {
  toggleBtn.addEventListener("click", () => nav.classList.toggle("show"));
  // close when clicking a link (mobile)
  nav.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => nav.classList.remove("show"))
  );
}

// Contact form (simple demo)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("contactMsg");
    msg.textContent = "Thanks! We received your message.";
    contactForm.reset();
  });
}

// Collections: search + filter
const searchInput = document.getElementById("searchInput");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const clearBtn = document.getElementById("clearFilters");
const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");

function applyFilters() {
  if (!productGrid) return;

  const query = (searchInput?.value || "").trim().toLowerCase();
  const maxPrice = Number(priceRange?.value || Infinity);

  // selected categories
  const checkedCats = Array.from(document.querySelectorAll('input[name="cat"]:checked'))
    .map(i => i.value);

  let visibleCount = 0;

  productGrid.querySelectorAll(".product").forEach(card => {
    const name = card.dataset.name?.toLowerCase() || "";
    const category = card.dataset.category || "";
    const price = Number(card.dataset.price || 0);

    const matchSearch = !query || name.includes(query);
    const matchCat = checkedCats.includes(category);
    const matchPrice = price <= maxPrice;

    const show = matchSearch && matchCat && matchPrice;
    card.style.display = show ? "" : "none";
    if (show) visibleCount++;
  });

  if (emptyState) emptyState.classList.toggle("hidden", visibleCount !== 0);
}

// Hook up controls if on Collections page
if (searchInput || priceRange) {
  if (priceRange && priceValue) {
    priceValue.textContent = priceRange.value;
    priceRange.addEventListener("input", () => {
      priceValue.textContent = priceRange.value;
      applyFilters();
    });
  }
  if (searchInput) searchInput.addEventListener("input", applyFilters);
  document.querySelectorAll('input[name="cat"]').forEach(cb => cb.addEventListener("change", applyFilters));
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      // reset all to default
      if (searchInput) searchInput.value = "";
      if (priceRange) { priceRange.value = priceRange.max; priceValue.textContent = priceRange.value; }
      document.querySelectorAll('input[name="cat"]').forEach(cb => cb.checked = true);
      applyFilters();
    });
  }
  // initial run
  applyFilters();
}

