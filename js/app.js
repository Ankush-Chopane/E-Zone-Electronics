/**
 * E-Zone Master Application Logic
 * UI Modals, Live Search, Catalog Rendering, Toast Alerts, & Checkout
 */

const App = {
  activeCategory: 'all',
  searchQuery: '',
  maxPrice: 150000,
  sortBy: 'featured',

  init() {
    this.createToaster();
    this.createQuickViewModal();
    this.createCheckoutModal();
    this.bindGlobalEvents();
    this.initCountdown();
    this.initCatalogPage();
  },

  // Toast Notification System
  createToaster() {
    if (!document.getElementById('toastContainer')) {
      const container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
  },

  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : type === 'danger' ? 'toast-danger' : ''}`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  // Quick View Modal
  createQuickViewModal() {
    if (document.getElementById('quickViewModal')) return;

    const modal = document.createElement('div');
    modal.id = 'quickViewModal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog">
        <button class="modal-close-btn" onclick="App.closeQuickView()">&times;</button>
        <div class="quickview-body" id="quickViewContent">
          <!-- Injected via JS -->
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  openQuickView(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const content = document.getElementById('quickViewContent');
    if (!content) return;

    content.innerHTML = `
      <div class="quickview-img-box">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="quickview-details">
        <span class="product-category">${product.categoryLabel}</span>
        <h2>${product.name}</h2>
        <div class="product-rating">
          <span class="stars">★★★★★</span>
          <span class="rating-count">(${product.rating} / 5 from ${product.reviewsCount} reviews)</span>
        </div>
        <div class="quickview-price">${formatPrice(product.price)}</div>
        <p class="quickview-desc">${product.description}</p>
        <ul class="quickview-specs">
          ${product.specs.map(s => `<li>🔹 ${s}</li>`).join('')}
        </ul>
        <div style="display:flex; gap:12px; margin-top:20px;">
          <button class="btn btn-primary" onclick="Cart.addItem('${product.id}'); App.closeQuickView();">🛒 Add to Cart</button>
          <button class="btn btn-accent" onclick="Cart.addItem('${product.id}'); App.closeQuickView(); App.openCheckout();">⚡ Buy Now</button>
        </div>
      </div>
    `;

    const modal = document.getElementById('quickViewModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  // Checkout Modal & Success Dialog
  createCheckoutModal() {
    if (document.getElementById('checkoutModal')) return;

    const modal = document.createElement('div');
    modal.id = 'checkoutModal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog checkout-dialog">
        <button class="modal-close-btn" onclick="App.closeCheckout()">&times;</button>
        <div id="checkoutFormContent">
          <h2>Secure Checkout</h2>
          <p class="subtitle">Complete your shipping & payment details</p>
          <form id="checkoutForm" onsubmit="App.handleOrderSubmit(event)">
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" class="form-control" placeholder="e.g. Rahul Sharma" required>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Email Address</label>
                <input type="email" class="form-control" placeholder="rahul@example.com" required>
              </div>
              <div class="form-group">
                <label>Phone Number</label>
                <input type="tel" class="form-control" placeholder="+91 98765 43210" required>
              </div>
            </div>
            <div class="form-group">
              <label>Delivery Address</label>
              <input type="text" class="form-control" placeholder="Flat No, Building, Street" required>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>City / State</label>
                <input type="text" class="form-control" placeholder="Mumbai, Maharashtra" required>
              </div>
              <div class="form-group">
                <label>PIN Code</label>
                <input type="text" class="form-control" placeholder="400001" required>
              </div>
            </div>
            <div class="form-group">
              <label>Payment Method</label>
              <div class="payment-options">
                <div class="payment-opt active" onclick="App.selectPayment(this)">💳 Card / UPI</div>
                <div class="payment-opt" onclick="App.selectPayment(this)">🏦 NetBanking</div>
                <div class="payment-opt" onclick="App.selectPayment(this)">💵 Cash on Delivery</div>
              </div>
            </div>
            <div class="cart-summary-total" style="margin-top:20px;">
              <span>Total Payable:</span>
              <span id="checkoutTotalAmount">₹0</span>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%; margin-top:10px;">Place Order Now 🎉</button>
          </form>
        </div>
        <div id="orderSuccessContent" style="display:none;" class="success-card">
          <div class="success-icon-wrap">✓</div>
          <h2>Order Confirmed!</h2>
          <p style="color:var(--text-muted); margin-bottom:20px;">Thank you for shopping with E-Zone! Your order has been placed successfully. Order ID: <strong>#EZ-${Math.floor(100000 + Math.random() * 900000)}</strong></p>
          <button class="btn btn-primary" onclick="App.closeCheckout()">Continue Shopping</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  openCheckout() {
    Cart.closeDrawer();
    const modal = document.getElementById('checkoutModal');
    const formContent = document.getElementById('checkoutFormContent');
    const successContent = document.getElementById('orderSuccessContent');
    const totalEl = document.getElementById('checkoutTotalAmount');

    if (totalEl) totalEl.textContent = formatPrice(Cart.getSubtotal());
    if (formContent) formContent.style.display = 'block';
    if (successContent) successContent.style.display = 'none';

    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  },

  closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  selectPayment(elem) {
    document.querySelectorAll('.payment-opt').forEach(opt => opt.classList.remove('active'));
    elem.classList.add('active');
  },

  handleOrderSubmit(e) {
    e.preventDefault();
    document.getElementById('checkoutFormContent').style.display = 'none';
    document.getElementById('orderSuccessContent').style.display = 'block';
    Cart.clearCart();
    this.showToast('🎉 Congratulations! Order placed successfully!', 'success');
  },

  // Catalog Page Handling (for product.html & category pages)
  initCatalogPage() {
    const grid = document.getElementById('catalogProductGrid');
    if (!grid) return;

    // Check URL parameters for preset category (e.g. ?cat=smartphones)
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    if (catParam) {
      this.activeCategory = catParam;
      // Mark active filter
      document.querySelectorAll('.category-filter-item').forEach(item => {
        if (item.getAttribute('data-category') === catParam) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }

    this.renderCatalog();
    this.bindCatalogFilters();
  },

  renderCatalog() {
    const grid = document.getElementById('catalogProductGrid');
    const countEl = document.getElementById('catalogResultCount');
    if (!grid) return;

    let filtered = PRODUCTS.filter(p => {
      const matchesCat = (this.activeCategory === 'all' || p.category === this.activeCategory);
      const matchesSearch = (this.searchQuery === '' || p.name.toLowerCase().includes(this.searchQuery.toLowerCase()) || p.description.toLowerCase().includes(this.searchQuery.toLowerCase()));
      const matchesPrice = p.price <= this.maxPrice;
      return matchesCat && matchesSearch && matchesPrice;
    });

    // Sorting
    if (this.sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (this.sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    if (countEl) countEl.textContent = filtered.length;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="no-results-box">
          <div style="font-size:3rem; margin-bottom:10px;">🔍</div>
          <h3>No products found</h3>
          <p>Try resetting filters or searching with different keywords.</p>
          <button class="btn btn-outline btn-sm" onclick="App.resetCatalogFilters()">Reset All Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => `
      <div class="product-card">
        <div class="product-badge-wrap">
          ${p.badge ? `<span class="badge badge-${p.badgeType}">${p.badge}</span>` : ''}
        </div>
        <button class="btn-wishlist ${Cart.isWishlisted(p.id) ? 'active' : ''}" data-id="${p.id}" title="Wishlist">
          ${Cart.isWishlisted(p.id) ? '❤️' : '🤍'}
        </button>
        <div class="product-img-box">
          <img src="${p.image}" alt="${p.name}">
          <button class="quick-view-btn" onclick="App.openQuickView('${p.id}')">Quick View</button>
        </div>
        <span class="product-category">${p.categoryLabel}</span>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-rating">
          <span class="stars">★★★★★</span>
          <span class="rating-count">(${p.rating})</span>
        </div>
        <div class="product-price-box">
          <span class="current-price">${formatPrice(p.price)}</span>
          ${p.originalPrice ? `<span class="original-price">${formatPrice(p.originalPrice)}</span>` : ''}
          ${p.originalPrice ? `<span class="discount-tag">${Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}% OFF</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="btn btn-primary btn-sm btn-add-cart" data-id="${p.id}">🛒 Add to Cart</button>
          <button class="btn btn-accent btn-sm" onclick="Cart.addItem('${p.id}'); App.openCheckout();">Buy Now</button>
        </div>
      </div>
    `).join('');
  },

  bindCatalogFilters() {
    // Category pills click
    document.querySelectorAll('.category-filter-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.category-filter-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        this.activeCategory = item.getAttribute('data-category');
        this.renderCatalog();
      });
    });

    // Price range slider
    const priceSlider = document.getElementById('priceRangeSlider');
    const priceLabel = document.getElementById('priceRangeValue');
    if (priceSlider && priceLabel) {
      priceSlider.addEventListener('input', (e) => {
        this.maxPrice = Number(e.target.value);
        priceLabel.textContent = formatPrice(this.maxPrice);
        this.renderCatalog();
      });
    }

    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.sortBy = e.target.value;
        this.renderCatalog();
      });
    }
  },

  resetCatalogFilters() {
    this.activeCategory = 'all';
    this.searchQuery = '';
    this.maxPrice = 150000;
    this.sortBy = 'featured';

    const priceSlider = document.getElementById('priceRangeSlider');
    const priceLabel = document.getElementById('priceRangeValue');
    const searchInput = document.getElementById('headerSearchInput');
    const sortSelect = document.getElementById('sortSelect');

    if (priceSlider) priceSlider.value = 150000;
    if (priceLabel) priceLabel.textContent = formatPrice(150000);
    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.value = 'featured';

    document.querySelectorAll('.category-filter-item').forEach(i => {
      i.classList.toggle('active', i.getAttribute('data-category') === 'all');
    });

    this.renderCatalog();
  },

  // Global Event Listeners (Header search, Mobile toggle, Checkout button)
  bindGlobalEvents() {
    // Search input
    const searchInput = document.getElementById('headerSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim();
        // If not on product catalog page, redirect to catalog with search
        if (!document.getElementById('catalogProductGrid')) {
          if (e.key === 'Enter' || e.type === 'change') {
            window.location.href = `product.html?search=${encodeURIComponent(this.searchQuery)}`;
          }
        } else {
          this.renderCatalog();
        }
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!document.getElementById('catalogProductGrid')) {
            window.location.href = `product.html?search=${encodeURIComponent(searchInput.value.trim())}`;
          }
        }
      });
    }

    // Check search URL parameter
    const searchParam = new URLSearchParams(window.location.search).get('search');
    if (searchParam && searchInput) {
      searchInput.value = searchParam;
      this.searchQuery = searchParam;
    }

    // Mobile menu toggle
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener('click', () => {
        navLinks.classList.toggle('show');
      });
    }

    // Checkout from drawer trigger
    const drawerCheckoutBtn = document.getElementById('btnCheckoutDrawer');
    if (drawerCheckoutBtn) {
      drawerCheckoutBtn.addEventListener('click', () => {
        this.openCheckout();
      });
    }

    // Newsletter subscription form
    const newsForm = document.getElementById('newsletterForm');
    if (newsForm) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.showToast('🎉 Thank you for subscribing to E-Zone deals!', 'success');
        newsForm.reset();
      });
    }
  },

  // Countdown Timer for Deals Section
  initCountdown() {
    const hoursEl = document.getElementById('dealHours');
    const minsEl = document.getElementById('dealMins');
    const secsEl = document.getElementById('dealSecs');

    if (!hoursEl || !minsEl || !secsEl) return;

    let totalSeconds = 18 * 3600 + 45 * 60 + 30;

    setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;
        const hrs = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;

        hoursEl.textContent = String(hrs).padStart(2, '0');
        minsEl.textContent = String(m).padStart(2, '0');
        secsEl.textContent = String(s).padStart(2, '0');
      }
    }, 1000);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
