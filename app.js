/**
 * RC ASVIN FF STORE — Main Application Controller
 * Fictional showcase marketplace with search, category filters, WhatsApp enquiry,
 * non-processing Demo UPI Checkout UI, and local Demo Admin Dashboard.
 */
(function () {
  "use strict";

  const CFG = window.RC_ASVIN_CONFIG;
  const DATA = window.RC_ASVIN_DATA;

  const state = {
    listings: [],
    settings: {
      storeName: CFG.storeName,
      whatsappPhone: CFG.whatsappPhone,
      demoUpiId: CFG.demoUpiId
    },
    orders: [],
    filters: {
      search: "",
      category: "All",
      priceRange: "all",
      sort: "price-asc",
      status: "all"
    },
    spotlightIndex: 0,
    activeDetailId: null,
    activeCheckoutId: null,
    selectedUpiApp: "GPay Demo",
    lastReceipt: null,
    adminUnlocked: false,
    pendingAdminTab: "listings"
  };

  /* --------------------------------------------------------------------------
     Utilities
  -------------------------------------------------------------------------- */
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return "₹" + num.toLocaleString("en-IN");
  }

  function cloneDefaults() {
    return DATA.INITIAL_LISTINGS.map((item) => ({
      ...item,
      highlights: Array.isArray(item.highlights) ? [...item.highlights] : []
    }));
  }

  function sanitizePhone(phone) {
    const digits = String(phone || "").replace(/\D/g, "");
    return digits.length >= 8 ? digits : "919000000000";
  }

  function showToast(message) {
    const stack = $("toast-stack");
    if (!stack) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3400);
  }

  /* --------------------------------------------------------------------------
     Persistence (LocalStorage)
  -------------------------------------------------------------------------- */
  function loadState() {
    try {
      const savedListings = localStorage.getItem(CFG.storageKeys.listings);
      state.listings = savedListings ? JSON.parse(savedListings) : cloneDefaults();
      if (!Array.isArray(state.listings) || state.listings.length === 0) {
        state.listings = cloneDefaults();
      }
    } catch {
      state.listings = cloneDefaults();
    }

    try {
      const savedSettings = localStorage.getItem(CFG.storageKeys.settings);
      if (savedSettings) {
        state.settings = { ...state.settings, ...JSON.parse(savedSettings) };
      }
    } catch {
      // keep defaults
    }

    try {
      const savedOrders = localStorage.getItem(CFG.storageKeys.orders);
      state.orders = savedOrders ? JSON.parse(savedOrders) : [];
      if (!Array.isArray(state.orders)) state.orders = [];
    } catch {
      state.orders = [];
    }
  }

  function saveListings() {
    try {
      localStorage.setItem(CFG.storageKeys.listings, JSON.stringify(state.listings));
    } catch {
      // ignore storage quota errors
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(CFG.storageKeys.settings, JSON.stringify(state.settings));
    } catch {
      // ignore
    }
  }

  function saveOrders() {
    try {
      localStorage.setItem(CFG.storageKeys.orders, JSON.stringify(state.orders));
    } catch {
      // ignore
    }
  }

  /* --------------------------------------------------------------------------
     Store Branding & Stats
  -------------------------------------------------------------------------- */
  function renderStoreBranding() {
    const name = state.settings.storeName || CFG.storeName;
    $("nav-store-name").textContent = name;
    $("footer-store-name").textContent = name;
    $("checkout-upi-id").textContent = state.settings.demoUpiId || CFG.demoUpiId;
    document.title = `${name} — Fictional Free Fire Showcase Marketplace`;
  }

  function renderHeroStats() {
    $("stat-total-profiles").textContent = String(state.listings.length);
    const featuredCount = state.listings.filter(
      (item) => item.status === "Featured" || item.status === "Hot"
    ).length;
    $("stat-featured-profiles").textContent = String(featuredCount);
  }

  /* --------------------------------------------------------------------------
     Hero Spotlight
  -------------------------------------------------------------------------- */
  function getSpotlightPool() {
    const featured = state.listings.filter(
      (item) => item.status === "Featured" || item.status === "Hot"
    );
    return featured.length ? featured : state.listings;
  }

  function renderSpotlight() {
    const pool = getSpotlightPool();
    if (!pool.length) {
      $("spotlight-title").textContent = "No Demo Profiles Available";
      return;
    }
    state.spotlightIndex = state.spotlightIndex % pool.length;
    const item = pool[state.spotlightIndex];

    $("spotlight-code").textContent = item.code;
    $("spotlight-category").textContent = item.category;
    $("spotlight-rank").textContent = item.rank;
    $("spotlight-title").textContent = item.title;
    $("spotlight-price").textContent = formatINR(item.price);
    $("spotlight-art").innerHTML = DATA.buildArtworkSVG(item);

    const specs = [
      `Lv.${item.level}`,
      `${item.evos} Evo Guns`,
      `${item.bundles} Bundles`,
      `${item.likes} Likes`
    ];
    $("spotlight-specs").innerHTML = specs
      .map((s) => `<span class="spec-pill">${escapeHtml(s)}</span>`)
      .join("");

    $("spotlight-inspect-btn").onclick = () => openDetailModal(item.id);
  }

  /* --------------------------------------------------------------------------
     Category Pills, Search, Filtering & Grid
  -------------------------------------------------------------------------- */
  function renderCategoryPills() {
    const container = $("category-pills");
    const counts = { All: state.listings.length };
    state.listings.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    container.innerHTML = DATA.CATEGORIES.map((cat) => {
      const count = counts[cat] || 0;
      const active = state.filters.category === cat ? "active" : "";
      return `
        <button
          type="button"
          class="cat-pill ${active}"
          data-category="${escapeHtml(cat)}"
          role="tab"
          aria-selected="${state.filters.category === cat ? "true" : "false"}"
        >
          <span>${escapeHtml(cat)}</span>
          <span class="cat-pill__count">${count}</span>
        </button>
      `;
    }).join("");
  }

  function matchesPriceRange(price, range) {
    const p = Number(price) || 0;
    switch (range) {
      case "3k-10k":
        return p >= 3000 && p <= 10000;
      case "15k-30k":
        return p >= 15000 && p <= 30000;
      case "50k-100k":
        return p >= 50000 && p <= 100000;
      default:
        return true;
    }
  }

  function getFilteredListings() {
    const q = state.filters.search.trim().toLowerCase();
    const cat = state.filters.category;
    const status = state.filters.status;
    const priceRange = state.filters.priceRange;

    const filtered = state.listings.filter((item) => {
      if (cat !== "All" && item.category !== cat) return false;
      if (status !== "all" && item.status !== status) return false;
      if (!matchesPriceRange(item.price, priceRange)) return false;

      if (!q) return true;
      const ff = item.ffDetails || {};
      const haystack = [
        item.title,
        item.code,
        item.category,
        item.rank,
        item.description,
        ff.demoUid,
        ff.demoIgn,
        ff.csRank,
        ff.passes,
        ...(ff.evoGunsList || []),
        ...(ff.rareBundlesList || []),
        ...(item.highlights || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...filtered];
    switch (state.filters.sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "level-desc":
        sorted.sort((a, b) => b.level - a.level);
        break;
      case "featured":
      default: {
        const weight = { Featured: 0, Hot: 1, Available: 2, Reserved: 3 };
        sorted.sort((a, b) => (weight[a.status] ?? 9) - (weight[b.status] ?? 9));
        break;
      }
    }
    return sorted;
  }

  function statusClass(status) {
    if (status === "Featured") return "status-chip status-chip--featured";
    if (status === "Hot") return "status-chip status-chip--hot";
    if (status === "Reserved") return "status-chip status-chip--reserved";
    return "status-chip";
  }

  function renderListingsGrid() {
    const grid = $("listings-grid");
    const empty = $("empty-state");
    const resultsText = $("results-count");
    const resetBtn = $("reset-filters-btn");

    const items = getFilteredListings();
    const hasFilters =
      state.filters.search.trim() !== "" ||
      state.filters.category !== "All" ||
      state.filters.priceRange !== "all" ||
      state.filters.status !== "all";

    resetBtn.hidden = !hasFilters;
    resultsText.textContent = `Showing ${items.length} of ${state.listings.length} fictional demo profiles`;

    if (!items.length) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = items
      .map((item) => {
        const tags = (item.highlights || []).slice(0, 3);
        const ff = item.ffDetails || {};
        const ign = ff.demoIgn || "RC_DEMO_FF";
        const uid = ff.demoUid || "DEMO-FF-0000";
        return `
          <article class="profile-card" data-id="${escapeHtml(item.id)}">
            <div class="profile-card__media" data-action="zoom" data-id="${escapeHtml(item.id)}">
              ${DATA.buildArtworkHTML(item, "card")}
              <div class="profile-card__overlay-top">
                <span class="code-chip">${escapeHtml(item.code)}</span>
                <span class="${statusClass(item.status)}">${escapeHtml(item.status)}</span>
              </div>
              <div class="profile-card__overlay-bottom">
                <span class="price-pill-overlay">${formatINR(item.price)}</span>
                <span class="zoom-hint">🔍 Zoom</span>
              </div>
            </div>

            <div class="profile-card__body">
              <div class="profile-card__top">
                <span>${escapeHtml(item.category)}</span>
                <span>${escapeHtml(item.rank)}</span>
              </div>

              <h3 class="profile-card__title">${escapeHtml(item.title)}</h3>

              <div class="profile-card__ign">
                <span>IGN: <strong>${escapeHtml(ign)}</strong></span>
                <span>UID: <code>${escapeHtml(uid)}</code></span>
              </div>

              <div class="profile-card__metrics">
                <div class="metric-mini">
                  <span class="metric-mini__val">Lv.${escapeHtml(item.level)}</span>
                  <span class="metric-mini__lbl">Level</span>
                </div>
                <div class="metric-mini">
                  <span class="metric-mini__val">${escapeHtml(item.evos)}</span>
                  <span class="metric-mini__lbl">Evo Guns</span>
                </div>
                <div class="metric-mini">
                  <span class="metric-mini__val">${escapeHtml(item.bundles)}</span>
                  <span class="metric-mini__lbl">Bundles</span>
                </div>
              </div>

              <div class="profile-card__tags">
                ${tags.map((t) => `<span class="spec-pill">${escapeHtml(t)}</span>`).join("")}
              </div>

              <div class="profile-card__footer">
                <div>
                  <span class="price-label">Demo Tag</span>
                  <div class="price-value">${formatINR(item.price)}</div>
                </div>
                <div class="profile-card__actions">
                  <button type="button" class="btn btn--ghost btn--sm" data-action="inspect" data-id="${escapeHtml(item.id)}">
                    Inspect
                  </button>
                  <button type="button" class="btn btn--whatsapp btn--sm" data-action="whatsapp" data-id="${escapeHtml(item.id)}" title="WhatsApp Demo Enquiry">
                    💬
                  </button>
                  <button type="button" class="btn btn--primary btn--sm" data-action="checkout" data-id="${escapeHtml(item.id)}">
                    Demo UPI
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function refreshAllViews() {
    renderStoreBranding();
    renderHeroStats();
    renderSpotlight();
    renderCategoryPills();
    renderListingsGrid();
    if (!$("admin-modal").hidden) {
      renderAdminDashboard();
    }
  }

  /* --------------------------------------------------------------------------
     Modals Helpers
  -------------------------------------------------------------------------- */
  function openModal(modalId) {
    const el = $(modalId);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalId) {
    const el = $(modalId);
    if (!el) return;
    el.hidden = true;
    const anyOpen = [
      "detail-modal",
      "checkout-modal",
      "admin-modal",
      "lightbox-modal",
      "admin-auth-modal"
    ].some((id) => !$(id).hidden);
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }

  function openLightbox(id) {
    const item = state.listings.find((l) => l.id === id);
    if (!item || !item.image) {
      openDetailModal(id);
      return;
    }
    $("lightbox-img").src = item.image;
    $("lightbox-img").alt = `${item.title} (${item.code}) screenshot`;
    $("lightbox-caption").textContent = `${item.code} — ${item.title} (Lv.${item.level} • ${item.likes} Likes)`;
    $("lightbox-price").textContent = formatINR(item.price);
    openModal("lightbox-modal");
  }

  /* --------------------------------------------------------------------------
     Detail Showcase Modal
  -------------------------------------------------------------------------- */
  function openDetailModal(id) {
    const item = state.listings.find((l) => l.id === id);
    if (!item) return;
    state.activeDetailId = id;

    $("detail-art").innerHTML = DATA.buildArtworkHTML(item, "detail");
    $("detail-zoom-btn").hidden = !item.image;
    $("detail-code").textContent = item.code;
    const statusEl = $("detail-status");
    statusEl.textContent = item.status;
    statusEl.className = statusClass(item.status);

    $("detail-title").textContent = item.title;
    $("detail-desc").textContent = item.description;
    $("detail-price").textContent = formatINR(item.price);

    $("detail-badges").innerHTML = `
      <span class="tag tag--neon">${escapeHtml(item.category)}</span>
      <span class="tag tag--purple">${escapeHtml(item.rank)}</span>
      <span class="code-chip">FICTIONAL DEMO</span>
    `;

    $("detail-metrics").innerHTML = `
      <div class="metric-mini"><span class="metric-mini__val">Lv.${escapeHtml(item.level)}</span><span class="metric-mini__lbl">Level</span></div>
      <div class="metric-mini"><span class="metric-mini__val">${escapeHtml(item.evos)}</span><span class="metric-mini__lbl">Evo Guns</span></div>
      <div class="metric-mini"><span class="metric-mini__val">${escapeHtml(item.bundles)}</span><span class="metric-mini__lbl">Bundles</span></div>
      <div class="metric-mini"><span class="metric-mini__val">${escapeHtml(item.likes)}</span><span class="metric-mini__lbl">Likes</span></div>
    `;

    const ff = item.ffDetails || {};
    const specPairs = [
      ["Fictional UID", ff.demoUid || "DEMO-FF-0000"],
      ["Demo IGN", ff.demoIgn || "RC_DEMO_FF"],
      ["Server", ff.server || "India (Fictional Demo)"],
      ["CS Rank", ff.csRank || "Heroic"],
      ["Elite / Booyah Passes", ff.passes || "10+ Passes"],
      ["K/D & Headshot", ff.kdStats || "4.0 K/D • 55% HS"],
      ["Gloo Walls & Emotes", ff.glooAndEmotes || "25 Gloo Walls • 30 Emotes"],
      ["BR Rank Tier", item.rank]
    ];

    $("detail-ff-specs").innerHTML = specPairs
      .map(
        ([label, val]) => `
        <div class="ff-spec-item">
          <span class="ff-spec-item__lbl">${escapeHtml(label)}</span>
          <span class="ff-spec-item__val">${escapeHtml(val)}</span>
        </div>
      `
      )
      .join("");

    const evosList = ff.evoGunsList && ff.evoGunsList.length ? ff.evoGunsList : [`${item.evos}x Evo Demo Skins`];
    const bundlesList = ff.rareBundlesList && ff.rareBundlesList.length ? ff.rareBundlesList : [`${item.bundles} Vault Bundles`];

    $("detail-evos-list").innerHTML = evosList.map((e) => `<li>🔫 ${escapeHtml(e)}</li>`).join("");
    $("detail-bundles-list").innerHTML = bundlesList.map((b) => `<li>🧥 ${escapeHtml(b)}</li>`).join("");

    $("detail-highlights").innerHTML = (item.highlights || [])
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join("");

    openModal("detail-modal");
  }

  /* --------------------------------------------------------------------------
     WhatsApp Enquiry (Configurable Placeholder Number)
  -------------------------------------------------------------------------- */
  function triggerWhatsAppEnquiry(listingId, customText) {
    const phone = sanitizePhone(state.settings.whatsappPhone);
    const store = state.settings.storeName || CFG.storeName;
    let message = customText;

    if (!message) {
      if (listingId) {
        const item = state.listings.find((l) => l.id === listingId);
        if (item) {
          message =
            `Hello ${store}! I'm checking the fictional demo showcase listing:\n` +
            `• Code: ${item.code}\n` +
            `• Title: ${item.title}\n` +
            `• Tier: ${item.category} (${item.rank})\n` +
            `• Demo Tag: ${formatINR(item.price)}\n` +
            `(Sent from Showcase Demo UI)`;
        }
      }
      if (!message) {
        message = `Hello ${store}! I'm exploring your fictional Free Fire profile showcase demo.`;
      }
    }

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    showToast(`Opened WhatsApp enquiry for placeholder +${phone} (editable in Admin Demo).`);
  }

  /* --------------------------------------------------------------------------
     Demo UPI Checkout (Strictly Non-Processing UI)
  -------------------------------------------------------------------------- */
  function openCheckoutModal(id) {
    const item = state.listings.find((l) => l.id === id);
    if (!item) return;

    state.activeCheckoutId = id;
    state.lastReceipt = null;
    $("checkout-step-pay").hidden = false;
    $("checkout-step-success").hidden = true;
    $("checkout-buyer-name").value = "";
    $("checkout-upi-id").textContent = state.settings.demoUpiId || CFG.demoUpiId;

    $("checkout-summary").innerHTML = `
      <div class="summary-row">
        <span>Fictional Listing</span>
        <strong>${escapeHtml(item.code)} — ${escapeHtml(item.title)}</strong>
      </div>
      <div class="summary-row">
        <span>Category / Tier</span>
        <span>${escapeHtml(item.category)} • ${escapeHtml(item.rank)}</span>
      </div>
      <div class="summary-row">
        <span>Demo Showcase Price</span>
        <span>${formatINR(item.price)}</span>
      </div>
      <div class="summary-row">
        <span>Real Money Charged</span>
        <span>₹0 (Non-Processing Demo)</span>
      </div>
      <div class="summary-row summary-row--total">
        <span>Simulated Total</span>
        <span>${formatINR(item.price)}</span>
      </div>
    `;

    openModal("checkout-modal");
  }

  function simulateDemoPayment() {
    const item = state.listings.find((l) => l.id === state.activeCheckoutId);
    if (!item) return;

    const btn = $("simulate-pay-btn");
    btn.disabled = true;
    btn.textContent = "Simulating Demo Flow...";

    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = "Simulate Demo Payment";

      const buyer = $("checkout-buyer-name").value.trim() || "DemoGuest";
      const order = {
        orderId: "DEMO-" + Math.floor(100000 + Math.random() * 900000),
        listingId: item.id,
        code: item.code,
        title: item.title,
        amount: item.price,
        upiApp: state.selectedUpiApp,
        buyerName: buyer,
        timestamp: new Date().toLocaleString()
      };

      state.orders.unshift(order);
      saveOrders();
      state.lastReceipt = order;

      $("receipt-details").innerHTML = `
        <div class="summary-row"><span>Demo Order ID</span><strong>${escapeHtml(order.orderId)}</strong></div>
        <div class="summary-row"><span>Profile Code</span><span>${escapeHtml(order.code)}</span></div>
        <div class="summary-row"><span>Profile Title</span><span>${escapeHtml(order.title)}</span></div>
        <div class="summary-row"><span>Demo Method</span><span>${escapeHtml(order.upiApp)} (Simulated)</span></div>
        <div class="summary-row"><span>Display Name</span><span>${escapeHtml(order.buyerName)}</span></div>
        <div class="summary-row"><span>Simulated Amount</span><strong>${formatINR(order.amount)} (₹0 real)</strong></div>
        <div class="summary-row"><span>Timestamp</span><span>${escapeHtml(order.timestamp)}</span></div>
      `;

      $("checkout-step-pay").hidden = true;
      $("checkout-step-success").hidden = false;
      showToast(`Simulated demo order ${order.orderId} recorded locally.`);

      if (!$("admin-modal").hidden) {
        renderAdminDashboard();
      }
    }, 650);
  }

  /* --------------------------------------------------------------------------
     Demo Admin Dashboard & Password Lock
  -------------------------------------------------------------------------- */
  function isAdminUnlocked() {
    if (state.adminUnlocked) return true;
    try {
      return sessionStorage.getItem("rc_asvin_admin_unlocked_v1") === "1";
    } catch {
      return false;
    }
  }

  function openAdminAuthModal(targetTab = "listings") {
    state.pendingAdminTab = targetTab;
    $("admin-auth-form").reset();
    $("admin-password-input").type = "password";
    $("toggle-admin-pass-btn").textContent = "Show";
    $("admin-auth-error").hidden = true;
    openModal("admin-auth-modal");
    setTimeout(() => $("admin-password-input").focus(), 40);
  }

  function handleAdminAuthSubmit(e) {
    e.preventDefault();
    const entered = $("admin-password-input").value.trim();
    const expected = String(CFG.adminPasscode || "");

    if (entered !== expected) {
      $("admin-auth-error").hidden = false;
      $("admin-password-input").select();
      showToast("Wrong admin password.");
      return;
    }

    state.adminUnlocked = true;
    try {
      sessionStorage.setItem("rc_asvin_admin_unlocked_v1", "1");
    } catch {
      // ignore
    }
    closeModal("admin-auth-modal");
    openAdminModal(state.pendingAdminTab || "listings");
    showToast("Admin Demo unlocked.");
  }

  function lockAdminPanel() {
    state.adminUnlocked = false;
    try {
      sessionStorage.removeItem("rc_asvin_admin_unlocked_v1");
    } catch {
      // ignore
    }
    closeModal("admin-modal");
    showToast("Admin Demo locked.");
  }

  function openAdminModal(initialTab = "listings") {
    if (!isAdminUnlocked()) {
      openAdminAuthModal(initialTab);
      return;
    }
    renderAdminDashboard();
    switchAdminTab(initialTab);
    openModal("admin-modal");
  }

  function switchAdminTab(tabName) {
    document.querySelectorAll(".admin-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.adminTab === tabName);
    });
    ["listings", "editor", "orders", "settings"].forEach((name) => {
      const panel = $(`admin-tab-${name}`);
      if (panel) panel.hidden = name !== tabName;
    });
  }

  function renderAdminDashboard() {
    const totalValue = state.listings.reduce((sum, l) => sum + (Number(l.price) || 0), 0);
    const featuredCount = state.listings.filter(
      (l) => l.status === "Featured" || l.status === "Hot"
    ).length;

    $("admin-kpis").innerHTML = `
      <div class="kpi-box"><span class="kpi-box__val">${state.listings.length}</span><span class="kpi-box__lbl">Demo Listings</span></div>
      <div class="kpi-box"><span class="kpi-box__val">${featuredCount}</span><span class="kpi-box__lbl">Featured / Hot</span></div>
      <div class="kpi-box"><span class="kpi-box__val">${formatINR(totalValue)}</span><span class="kpi-box__lbl">Showcase Value</span></div>
      <div class="kpi-box"><span class="kpi-box__val">${state.orders.length}</span><span class="kpi-box__lbl">Simulated Orders</span></div>
    `;

    $("admin-listings-tbody").innerHTML = state.listings
      .map(
        (item) => `
      <tr>
        <td><code>${escapeHtml(item.code)}</code></td>
        <td><strong>${escapeHtml(item.title)}</strong></td>
        <td>${escapeHtml(item.category)}</td>
        <td>Lv.${escapeHtml(item.level)} • ${escapeHtml(item.rank)}</td>
        <td>${formatINR(item.price)}</td>
        <td><span class="${statusClass(item.status)}">${escapeHtml(item.status)}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn--ghost btn--xs" data-admin-edit="${escapeHtml(item.id)}">Edit</button>
            <button type="button" class="btn btn--danger btn--xs" data-admin-delete="${escapeHtml(item.id)}">Delete</button>
          </div>
        </td>
      </tr>
    `
      )
      .join("");

    const ordersContainer = $("admin-orders-list");
    if (!state.orders.length) {
      ordersContainer.innerHTML = `<p class="muted-note">No simulated orders yet. Click "Demo UPI" on any listing to test the flow.</p>`;
    } else {
      ordersContainer.innerHTML = state.orders
        .map(
          (ord) => `
        <div class="order-row">
          <div>
            <strong>${escapeHtml(ord.orderId)}</strong> • ${escapeHtml(ord.code)} — ${escapeHtml(ord.title)}
            <div class="muted-note">Buyer: ${escapeHtml(ord.buyerName)} • ${escapeHtml(ord.upiApp)} • ${escapeHtml(ord.timestamp)}</div>
          </div>
          <div>
            <span class="badge badge--purple">${formatINR(ord.amount)} DEMO</span>
          </div>
        </div>
      `
        )
        .join("");
    }

    $("setting-store-name").value = state.settings.storeName || CFG.storeName;
    $("setting-whatsapp-number").value = state.settings.whatsappPhone || CFG.whatsappPhone;
    $("setting-upi-id").value = state.settings.demoUpiId || CFG.demoUpiId;
  }

  function populateListingEditor(id) {
    const item = state.listings.find((l) => l.id === id);
    if (!item) return;
    const ff = item.ffDetails || {};

    $("edit-listing-id").value = item.id;
    $("form-title").value = item.title;
    $("form-code").value = item.code;
    $("form-category").value = item.category;
    $("form-rank").value = item.rank;
    $("form-level").value = item.level;
    $("form-price").value = item.price;
    $("form-ign").value = ff.demoIgn || "";
    $("form-uid").value = ff.demoUid || "";
    $("form-cs-rank").value = [ff.csRank, ff.passes].filter(Boolean).join(" • ");
    $("form-evos").value = item.evos;
    $("form-bundles").value = item.bundles;
    $("form-status").value = item.status;
    $("form-theme").value = item.theme || "crimson";
    $("form-image").value = item.image || "";
    $("form-evo-list").value = (ff.evoGunsList || []).join(", ");
    $("form-bundle-list").value = (ff.rareBundlesList || []).join(", ");
    $("form-highlights").value = (item.highlights || []).join(", ");
    $("form-description").value = item.description || "";
    $("save-listing-btn").textContent = "Update Fictional Listing";

    switchAdminTab("editor");
  }

  function resetListingEditor() {
    $("admin-listing-form").reset();
    $("edit-listing-id").value = "";
    $("form-level").value = 75;
    $("form-price").value = 5000;
    $("form-evos").value = 5;
    $("form-bundles").value = 180;
    $("save-listing-btn").textContent = "Save Fictional Listing";
  }

  function splitTags(str) {
    return String(str || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function handleSaveListing(e) {
    e.preventDefault();
    const editId = $("edit-listing-id").value.trim();

    const highlightsRaw = splitTags($("form-highlights").value);
    const evoGunsRaw = splitTags($("form-evo-list").value);
    const rareBundlesRaw = splitTags($("form-bundle-list").value);

    const rawPrice = Number($("form-price").value) || 5000;
    const clampedPrice = Math.min(100000, Math.max(3000, rawPrice));

    const csPassText = $("form-cs-rank").value.trim();
    const [csPart, passPart] = csPassText.split("•").map((s) => s.trim());

    const existing = editId ? state.listings.find((l) => l.id === editId) : null;
    const prevFF = (existing && existing.ffDetails) || {};

    const payload = {
      id: editId || "demo-" + Date.now(),
      code: $("form-code").value.trim() || "#FF-NEW",
      title: $("form-title").value.trim(),
      category: $("form-category").value,
      rank: $("form-rank").value.trim(),
      level: Math.max(1, Number($("form-level").value) || 75),
      price: clampedPrice,
      evos: Math.max(0, Number($("form-evos").value) || 0),
      bundles: Math.max(1, Number($("form-bundles").value) || 140),
      likes: (existing && existing.likes) || "12.5K",
      status: $("form-status").value,
      theme: $("form-theme").value,
      image: $("form-image").value.trim() || (existing && existing.image) || "",
      ffDetails: {
        demoUid: $("form-uid").value.trim() || prevFF.demoUid || "DEMO-FF-" + Math.floor(1000 + Math.random() * 8999),
        demoIgn: $("form-ign").value.trim() || prevFF.demoIgn || "RCxASVIN_DEMO",
        server: prevFF.server || "India (Fictional Demo)",
        csRank: csPart || prevFF.csRank || "Heroic 3★",
        passes: passPart || prevFF.passes || "12x Passes",
        kdStats: prevFF.kdStats || "4.15 K/D • 59% HS",
        glooAndEmotes: prevFF.glooAndEmotes || "28 Gloo Walls • 38 Emotes",
        evoGunsList: evoGunsRaw.length ? evoGunsRaw : prevFF.evoGunsList || ["Draco AK Lv.7 Demo"],
        rareBundlesList: rareBundlesRaw.length ? rareBundlesRaw : prevFF.rareBundlesList || ["Cyber Neon Demo Bundle"]
      },
      highlights: highlightsRaw.length ? highlightsRaw : ["Custom Demo Tag", "Fictional Vault"],
      description:
        $("form-description").value.trim() ||
        "Fictional Free Fire demo profile created via the local Admin Demo Dashboard."
    };

    if (editId) {
      const idx = state.listings.findIndex((l) => l.id === editId);
      if (idx !== -1) {
        payload.likes = state.listings[idx].likes || "10.5K";
        state.listings[idx] = payload;
        showToast(`Updated listing ${payload.code}.`);
      }
    } else {
      state.listings.unshift(payload);
      showToast(`Added fictional listing ${payload.code}.`);
    }

    saveListings();
    resetListingEditor();
    refreshAllViews();
    switchAdminTab("listings");
  }

  function deleteListing(id) {
    const idx = state.listings.findIndex((l) => l.id === id);
    if (idx === -1) return;
    const removed = state.listings[idx];
    state.listings.splice(idx, 1);
    saveListings();
    refreshAllViews();
    showToast(`Deleted demo listing ${removed.code}.`);
  }

  function handleSaveSettings(e) {
    e.preventDefault();
    state.settings.storeName = $("setting-store-name").value.trim() || CFG.storeName;
    state.settings.whatsappPhone = sanitizePhone($("setting-whatsapp-number").value);
    state.settings.demoUpiId = $("setting-upi-id").value.trim() || CFG.demoUpiId;

    saveSettings();
    refreshAllViews();
    showToast("Saved Store & WhatsApp placeholder settings.");
  }

  function resetAllDemoData() {
    state.listings = cloneDefaults();
    state.settings = {
      storeName: CFG.storeName,
      whatsappPhone: CFG.whatsappPhone,
      demoUpiId: CFG.demoUpiId
    };
    state.orders = [];
    saveListings();
    saveSettings();
    saveOrders();
    resetListingEditor();
    refreshAllViews();
    showToast("Restored default fictional demo listings & settings.");
  }

  /* --------------------------------------------------------------------------
     Ambient Ember Particle Canvas
  -------------------------------------------------------------------------- */
  function initEmberCanvas() {
    const canvas = $("ember-canvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.2,
      vy: -0.35 - Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.35,
      color: Math.random() > 0.45 ? "rgba(255, 30, 66, 0.55)" : "rgba(168, 85, 247, 0.55)"
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* --------------------------------------------------------------------------
     Event Wiring
  -------------------------------------------------------------------------- */
  function bindEvents() {
    // Search & Filters
    const searchInput = $("search-input");
    const clearSearchBtn = $("clear-search-btn");

    searchInput.addEventListener("input", () => {
      state.filters.search = searchInput.value;
      clearSearchBtn.hidden = searchInput.value.length === 0;
      renderListingsGrid();
    });

    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.filters.search = "";
      clearSearchBtn.hidden = true;
      renderListingsGrid();
      searchInput.focus();
    });

    $("price-range-select").addEventListener("change", (e) => {
      state.filters.priceRange = e.target.value;
      renderListingsGrid();
    });

    $("sort-select").addEventListener("change", (e) => {
      state.filters.sort = e.target.value;
      renderListingsGrid();
    });

    $("status-select").addEventListener("change", (e) => {
      state.filters.status = e.target.value;
      renderListingsGrid();
    });

    $("category-pills").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-category]");
      if (!pill) return;
      state.filters.category = pill.dataset.category;
      renderCategoryPills();
      renderListingsGrid();
    });

    function resetFilters() {
      state.filters.search = "";
      state.filters.category = "All";
      state.filters.priceRange = "all";
      state.filters.status = "all";
      state.filters.sort = "price-asc";
      searchInput.value = "";
      clearSearchBtn.hidden = true;
      $("price-range-select").value = "all";
      $("sort-select").value = "price-asc";
      $("status-select").value = "all";
      renderCategoryPills();
      renderListingsGrid();
    }

    $("reset-filters-btn").addEventListener("click", resetFilters);
    $("empty-reset-btn").addEventListener("click", resetFilters);

    // Spotlight Next
    $("spotlight-next-btn").addEventListener("click", () => {
      state.spotlightIndex += 1;
      renderSpotlight();
    });

    // Card Grid Actions (delegated)
    $("listings-grid").addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const { action, id } = target.dataset;
      if (action === "zoom") openLightbox(id);
      if (action === "inspect") openDetailModal(id);
      if (action === "whatsapp") triggerWhatsAppEnquiry(id);
      if (action === "checkout") openCheckoutModal(id);
    });

    // Detail Modal Actions
    $("detail-art").addEventListener("click", () => {
      if (state.activeDetailId) openLightbox(state.activeDetailId);
    });
    $("detail-zoom-btn").addEventListener("click", () => {
      if (state.activeDetailId) openLightbox(state.activeDetailId);
    });
    $("detail-whatsapp-btn").addEventListener("click", () => {
      if (state.activeDetailId) triggerWhatsAppEnquiry(state.activeDetailId);
    });

    $("detail-checkout-btn").addEventListener("click", () => {
      if (!state.activeDetailId) return;
      const id = state.activeDetailId;
      closeModal("detail-modal");
      openCheckoutModal(id);
    });

    // Checkout Modal Actions
    $("upi-app-options").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-upi-app]");
      if (!btn) return;
      state.selectedUpiApp = btn.dataset.upiApp;
      document.querySelectorAll(".upi-app").forEach((el) => {
        el.classList.toggle("active", el === btn);
      });
    });

    $("copy-upi-btn").addEventListener("click", () => {
      const upi = state.settings.demoUpiId || CFG.demoUpiId;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(upi).then(() => {
          showToast(`Copied demo UPI ID: ${upi}`);
        });
      } else {
        showToast(`Demo UPI ID: ${upi}`);
      }
    });

    $("simulate-pay-btn").addEventListener("click", simulateDemoPayment);

    $("receipt-whatsapp-btn").addEventListener("click", () => {
      if (!state.lastReceipt) return;
      const r = state.lastReceipt;
      const msg =
        `Hello ${state.settings.storeName}! Sharing my SIMULATED Demo Order Receipt:\n` +
        `• Order ID: ${r.orderId}\n` +
        `• Profile: ${r.code} (${r.title})\n` +
        `• Method: ${r.upiApp} (Non-processing Demo)\n` +
        `• Showcase Value: ${formatINR(r.amount)}`;
      triggerWhatsAppEnquiry(null, msg);
    });

    // Navbar / Hero / Footer / FAB triggers
    ["nav-whatsapp-btn", "mobile-whatsapp-btn", "footer-whatsapp-btn", "fab-whatsapp-btn"].forEach(
      (id) => {
        const el = $(id);
        if (el) el.addEventListener("click", () => triggerWhatsAppEnquiry(null));
      }
    );

    ["open-admin-btn", "hero-admin-btn", "mobile-admin-btn", "footer-admin-btn"].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener("click", () => {
          $("mobile-menu").hidden = true;
          $("mobile-menu-btn").setAttribute("aria-expanded", "false");
          openAdminModal("listings");
        });
      }
    });

    // Mobile Menu
    const mobileMenuBtn = $("mobile-menu-btn");
    const mobileMenu = $("mobile-menu");
    mobileMenuBtn.addEventListener("click", () => {
      const nextHidden = !mobileMenu.hidden;
      mobileMenu.hidden = nextHidden;
      mobileMenuBtn.setAttribute("aria-expanded", String(!nextHidden));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Admin Modal Controls
    document.querySelectorAll(".admin-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => switchAdminTab(tabBtn.dataset.adminTab));
    });

    $("admin-listings-tbody").addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-admin-edit]");
      if (editBtn) {
        populateListingEditor(editBtn.dataset.adminEdit);
        return;
      }
      const delBtn = e.target.closest("[data-admin-delete]");
      if (delBtn) {
        deleteListing(delBtn.dataset.adminDelete);
      }
    });

    $("admin-listing-form").addEventListener("submit", handleSaveListing);
    $("cancel-edit-btn").addEventListener("click", () => {
      resetListingEditor();
      switchAdminTab("listings");
    });

    $("admin-settings-form").addEventListener("submit", handleSaveSettings);
    $("reset-demo-data-btn").addEventListener("click", resetAllDemoData);
    $("lock-admin-btn").addEventListener("click", lockAdminPanel);
    $("admin-auth-form").addEventListener("submit", handleAdminAuthSubmit);
    $("toggle-admin-pass-btn").addEventListener("click", () => {
      const input = $("admin-password-input");
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      $("toggle-admin-pass-btn").textContent = show ? "Hide" : "Show";
    });
    $("clear-orders-btn").addEventListener("click", () => {
      state.orders = [];
      saveOrders();
      renderAdminDashboard();
      showToast("Cleared simulated demo orders.");
    });

    // Modal Close Buttons, Backdrop Click, & Escape
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    ["detail-modal", "checkout-modal", "admin-modal", "lightbox-modal", "admin-auth-modal"].forEach((id) => {
      $(id).addEventListener("click", (e) => {
        if (e.target.id === id) closeModal(id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("lightbox-modal").hidden) {
          closeModal("lightbox-modal");
          return;
        }
        ["detail-modal", "checkout-modal", "admin-modal", "admin-auth-modal"].forEach(closeModal);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap
  -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    loadState();
    refreshAllViews();
    bindEvents();
    initEmberCanvas();
  });
})();
