/**
 * E-Zone Cart & Wishlist System
 * Full state persistence with localStorage & dynamic UI
 */

const Cart = {
  items: [],
  wishlist: [],

  init() {
    this.loadState();
    this.bindEvents();
    this.updateBadges();
    this.renderDrawer();
  },

  loadState() {
    try {
      this.items = JSON.parse(localStorage.getItem('ezone_cart')) || [];
      this.wishlist = JSON.parse(localStorage.getItem('ezone_wishlist')) || [];
    } catch (e) {
      this.items = [];
      this.wishlist = [];
    }
  },

  saveState() {
    localStorage.setItem('ezone_cart', JSON.stringify(this.items));
    localStorage.setItem('ezone_wishlist', JSON.stringify(this.wishlist));
    this.updateBadges();
  },

  addItem(productId, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = this.items.find(item => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.categoryLabel,
        qty: qty
      });
    }

    this.saveState();
    this.renderDrawer();
    this.openDrawer();
    App.showToast(`✅ "${product.name}" added to cart!`, 'success');
  },

  removeItem(productId) {
    const item = this.items.find(i => i.id === productId);
    this.items = this.items.filter(i => i.id !== productId);
    this.saveState();
    this.renderDrawer();
    if (item) {
      App.showToast(`🗑️ Removed "${item.name}" from cart`);
    }
  },

  updateQty(productId, delta) {
    const item = this.items.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      this.removeItem(productId);
    } else {
      this.saveState();
      this.renderDrawer();
    }
  },

  clearCart() {
    this.items = [];
    this.saveState();
    this.renderDrawer();
  },

  toggleWishlist(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const index = this.wishlist.indexOf(productId);
    if (index > -1) {
      this.wishlist.splice(index, 1);
      App.showToast(`💔 Removed from wishlist`);
    } else {
      this.wishlist.push(productId);
      App.showToast(`❤️ Added "${product.name}" to wishlist!`, 'success');
    }

    this.saveState();
    this.updateWishlistIcons();
  },

  isWishlisted(productId) {
    return this.wishlist.includes(productId);
  },

  getTotalCount() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  getSubtotal() {
    return this.items.reduce((sum, i) => sum + (i.price * i.qty), 0);
  },

  updateBadges() {
    const cartBadges = document.querySelectorAll('.cart-badge');
    const wishlistBadges = document.querySelectorAll('.wishlist-badge');
    const count = this.getTotalCount();
    const wishCount = this.wishlist.length;

    cartBadges.forEach(b => {
      b.textContent = count;
      b.style.display = count > 0 ? 'flex' : 'none';
    });

    wishlistBadges.forEach(b => {
      b.textContent = wishCount;
      b.style.display = wishCount > 0 ? 'flex' : 'none';
    });
  },

  updateWishlistIcons() {
    document.querySelectorAll('.btn-wishlist').forEach(btn => {
      const id = btn.getAttribute('data-id');
      if (id && this.isWishlisted(id)) {
        btn.classList.add('active');
        btn.innerHTML = '❤️';
      } else {
        btn.classList.remove('active');
        btn.innerHTML = '🤍';
      }
    });
  },

  openDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer && overlay) {
      drawer.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  },

  closeDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer && overlay) {
      drawer.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  renderDrawer() {
    const container = document.getElementById('cartItemsList');
    const subtotalEl = document.getElementById('cartSubtotal');
    const totalEl = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('btnCheckoutDrawer');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <div class="empty-icon">🛒</div>
          <h4>Your cart is empty</h4>
          <p>Explore our latest electronics and add items to your cart!</p>
          <a href="product.html" class="btn btn-primary btn-sm" style="margin-top:16px;" onclick="Cart.closeDrawer()">Start Shopping</a>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = formatPrice(0);
      if (totalEl) totalEl.textContent = formatPrice(0);
      if (checkoutBtn) checkoutBtn.disabled = true;
      return;
    }

    if (checkoutBtn) checkoutBtn.disabled = false;

    container.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="cart-item-actions">
            <div class="qty-control">
              <button class="qty-btn" onclick="Cart.updateQty('${item.id}', -1)">-</button>
              <span class="qty-count">${item.qty}</span>
              <button class="qty-btn" onclick="Cart.updateQty('${item.id}', 1)">+</button>
            </div>
            <button class="cart-remove-btn" onclick="Cart.removeItem('${item.id}')">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    const subtotal = this.getSubtotal();
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (totalEl) totalEl.textContent = formatPrice(subtotal);
  },

  bindEvents() {
    document.addEventListener('click', (e) => {
      // Open cart drawer trigger
      if (e.target.closest('.open-cart-btn')) {
        e.preventDefault();
        this.openDrawer();
      }
      // Close cart drawer trigger
      if (e.target.closest('.close-cart-btn') || e.target.id === 'cartOverlay') {
        this.closeDrawer();
      }
      // Add to cart click
      const addBtn = e.target.closest('.btn-add-cart');
      if (addBtn) {
        e.preventDefault();
        const id = addBtn.getAttribute('data-id');
        if (id) this.addItem(id);
      }
      // Wishlist toggle click
      const wishBtn = e.target.closest('.btn-wishlist');
      if (wishBtn) {
        e.preventDefault();
        const id = wishBtn.getAttribute('data-id');
        if (id) this.toggleWishlist(id);
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  Cart.init();
});
