/**
 * MIKA PARIS • LUXURY SKINCARE
 * Frontend Application Logic & Interactive State
 */

(function () {
  'use strict';

  // =========================================================================
  // Product Catalog Data
  // =========================================================================
  const PRODUCTS = {
    p1: {
      id: 'p1',
      name: 'Botanical Cell Serum',
      price: 48.0,
      size: '50ml / 1.7 fl oz',
      category: 'skincare',
      rating: '4.9',
      reviews: 348,
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      description: 'A high-potency cellular regeneration treatment formulated to fortify the lipid barrier, replenish moisture reserves, and reveal naturally illuminated, calm skin.'
    },
    p2: {
      id: 'p2',
      name: 'Deep Hydra Cleanser',
      price: 38.0,
      size: '120ml / 4.0 fl oz',
      category: 'skincare',
      rating: '4.8',
      reviews: 219,
      image: 'https://images.unsplash.com/photo-1556228722-d0b9d0d7a5b3?auto=format&fit=crop&w=800&q=80',
      description: 'A gentle pH-balanced foaming emulsion enriched with organic squalane and oat ceramides that dissolves impurities without stripping moisture.'
    },
    p3: {
      id: 'p3',
      name: 'Ceramide Barrier Balm',
      price: 54.0,
      size: '60ml / 2.0 fl oz',
      category: 'skincare',
      rating: '5.0',
      reviews: 412,
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80',
      description: 'Velvety restorative moisturizer loaded with bio-identical lipids, phytosterols, and calming blue chamomile to soothe reactive skin.'
    },
    p4: {
      id: 'p4',
      name: 'Nourishing Scalp & Hair Elixir',
      price: 42.0,
      size: '45ml / 1.5 fl oz',
      category: 'haircare',
      rating: '4.9',
      reviews: 164,
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80',
      description: 'A weightless botanical oil blend of rosemary peptide, cold-pressed camellia, and moringa for lustrous shine and healthy follicle nourishment.'
    },
    p5: {
      id: 'p5',
      name: 'Restorative Velvet Hand Balm',
      price: 28.0,
      size: '75ml / 2.5 fl oz',
      category: 'handcare',
      rating: '4.8',
      reviews: 198,
      image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
      description: 'Fast-absorbing cushion cream enriched with shea butter, provitamin B5, and sweet almond extract to seal hydration against environmental stressors.'
    }
  };

  // State
  const state = {
    cart: [
      { id: 'p1', qty: 1 },
      { id: 'p2', qty: 1 }
    ],
    wishlist: new Set(),
    freeShippingThreshold: 100.0,
    currentCategoryIdx: 1
  };

  // DOM Elements
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnMockup = document.getElementById('btn-mockup');
  const cartTrigger = document.getElementById('cart-trigger');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartClose = document.getElementById('cart-close');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartBadge = document.getElementById('cart-badge');
  const cartDrawerCount = document.getElementById('cart-drawer-count');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const shippingMsgEl = document.getElementById('shipping-msg');
  const shippingProgressEl = document.getElementById('shipping-progress');
  const wishlistBadge = document.getElementById('wishlist-badge');
  const wishlistTrigger = document.getElementById('wishlist-trigger');
  const searchTrigger = document.getElementById('search-trigger');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');
  const quickViewDialog = document.getElementById('quick-view-dialog');
  const quickViewClose = document.getElementById('quick-view-close');
  const backToTopBtn = document.getElementById('back-to-top');
  const newsletterForm = document.getElementById('newsletter-form');
  const toastStack = document.getElementById('toast-stack');
  const catPrevBtn = document.getElementById('cat-prev-btn');
  const catNextBtn = document.getElementById('cat-next-btn');
  const catCards = document.querySelectorAll('.category-card');
  const filterTabs = document.querySelectorAll('.filter-tab-pill');
  const productsGrid = document.getElementById('products-grid');
  const bentoBestSelling = document.getElementById('bento-best-selling');
  const btnSeeAll = document.getElementById('btn-see-all');

  // =========================================================================
  // 1. Presentation Mode: Full Web View vs Video Mockup Frame
  // =========================================================================
  function setViewMode(mode) {
    if (mode === 'mockup') {
      document.body.classList.remove('mode-fullscreen');
      document.body.classList.add('mode-mockup');
      btnMockup.classList.add('active');
      btnFullscreen.classList.remove('active');
      showToast('Switched to Video Mockup View (Floating 3D Frame on Studio Canvas)');
    } else {
      document.body.classList.remove('mode-mockup');
      document.body.classList.add('mode-fullscreen');
      btnFullscreen.classList.add('active');
      btnMockup.classList.remove('active');
      showToast('Switched to Full Browser Web View');
    }
  }

  btnFullscreen.addEventListener('click', () => setViewMode('fullscreen'));
  btnMockup.addEventListener('click', () => setViewMode('mockup'));

  // =========================================================================
  // 2. Toast Notifications
  // =========================================================================
  function showToast(message, icon = '✦') {
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    toastStack.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 400);
    }, 2800);
  }

  // =========================================================================
  // 3. Cart Drawer Operations
  // =========================================================================
  function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    cartOverlay.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    cartOverlay.setAttribute('aria-hidden', 'true');
  }

  cartTrigger.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  function renderCart() {
    cartItemsContainer.innerHTML = '';
    let totalItems = 0;
    let subtotal = 0;

    if (state.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align: center; padding: 48px 0; color: #71717A;">
          <p style="font-size: 1.1rem; margin-bottom: 8px;">Your cart is empty</p>
          <p style="font-size: 0.85rem;">Discover our pure organic botanical formulas.</p>
        </div>
      `;
    } else {
      state.cart.forEach(item => {
        const product = PRODUCTS[item.id];
        if (!product) return;

        totalItems += item.qty;
        subtotal += product.price * item.qty;

        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.dataset.id = item.id;
        row.innerHTML = `
          <img src="${product.image}" alt="${product.name}" class="cart-thumb">
          <div class="cart-details">
            <h4 class="cart-name">${product.name}</h4>
            <span class="cart-size">${product.size}</span>
            <div class="cart-pricing-row">
              <div class="qty-stepper">
                <button type="button" class="qty-btn btn-dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                <span class="qty-num">${item.qty}</span>
                <button type="button" class="qty-btn btn-inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-price">$${(product.price * item.qty).toFixed(2)}</span>
            </div>
          </div>
          <button type="button" class="btn-remove-item" data-id="${item.id}" aria-label="Remove item">×</button>
        `;
        cartItemsContainer.appendChild(row);
      });
    }

    // Update Header Badge and Counts
    cartBadge.textContent = totalItems;
    cartDrawerCount.textContent = `(${totalItems} item${totalItems === 1 ? '' : 's'})`;
    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    // Free Shipping Progress
    if (subtotal >= state.freeShippingThreshold) {
      shippingMsgEl.innerHTML = '🎉 You unlocked <strong>Free Worldwide Shipping!</strong>';
      shippingProgressEl.style.width = '100%';
    } else {
      const remaining = (state.freeShippingThreshold - subtotal).toFixed(2);
      shippingMsgEl.innerHTML = `You are $${remaining} away from <strong>Free Shipping!</strong>`;
      const pct = Math.min(100, Math.max(10, (subtotal / state.freeShippingThreshold) * 100));
      shippingProgressEl.style.width = `${pct}%`;
    }
  }

  // Cart item events
  cartItemsContainer.addEventListener('click', (e) => {
    const decBtn = e.target.closest('.btn-dec');
    const incBtn = e.target.closest('.btn-inc');
    const removeBtn = e.target.closest('.btn-remove-item');

    if (decBtn) {
      const id = decBtn.dataset.id;
      const item = state.cart.find(i => i.id === id);
      if (item) {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          state.cart = state.cart.filter(i => i.id !== id);
        }
        renderCart();
      }
    } else if (incBtn) {
      const id = incBtn.dataset.id;
      const item = state.cart.find(i => i.id === id);
      if (item) {
        item.qty += 1;
        renderCart();
      }
    } else if (removeBtn) {
      const id = removeBtn.dataset.id;
      state.cart = state.cart.filter(i => i.id !== id);
      renderCart();
      showToast('Item removed from cart');
    }
  });

  function addToCart(productId) {
    const item = state.cart.find(i => i.id === productId);
    if (item) {
      item.qty += 1;
    } else {
      state.cart.push({ id: productId, qty: 1 });
    }
    renderCart();
    openCart();
    const product = PRODUCTS[productId];
    showToast(`Added ${product ? product.name : 'product'} to your bag!`, '🛍️');
  }

  // Add to cart buttons in grid
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.btn-add-cart-pill');
    if (addBtn) {
      const id = addBtn.dataset.id;
      if (id) addToCart(id);
    }
  });

  // Checkout button
  document.getElementById('btn-checkout').addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Your cart is empty! Please add a product first.');
      return;
    }
    showToast('Redirecting to 256-bit Secure Checkout...', '🔒');
  });

  // =========================================================================
  // 4. Wishlist Operations
  // =========================================================================
  function toggleWishlist(productId, btnElement) {
    if (state.wishlist.has(productId)) {
      state.wishlist.delete(productId);
      if (btnElement) btnElement.classList.remove('active');
      showToast('Removed from wishlist');
    } else {
      state.wishlist.add(productId);
      if (btnElement) btnElement.classList.add('active');
      showToast('Saved to your wishlist! ♥', '❤️');
    }
    wishlistBadge.textContent = state.wishlist.size;
    const trigger = document.getElementById('wishlist-trigger');
    if (state.wishlist.size > 0) {
      trigger.classList.add('has-items');
    } else {
      trigger.classList.remove('has-items');
    }
  }

  document.addEventListener('click', (e) => {
    const heartBtn = e.target.closest('.btn-wishlist-heart');
    if (heartBtn) {
      e.preventDefault();
      const id = heartBtn.dataset.id;
      toggleWishlist(id, heartBtn);
    }
  });

  wishlistTrigger.addEventListener('click', () => {
    if (state.wishlist.size === 0) {
      showToast('Your wishlist is currently empty. Tap any heart ♡ to save favorites!');
    } else {
      showToast(`You have ${state.wishlist.size} saved product${state.wishlist.size > 1 ? 's' : ''}!`, '❤️');
    }
  });

  // =========================================================================
  // 5. Category Carousel Controls
  // =========================================================================
  function updateCategoryHighlight(index) {
    state.currentCategoryIdx = index;
    catCards.forEach((card, idx) => {
      if (idx === index) {
        card.classList.add('active-featured');
        const shopBtn = card.querySelector('.btn-cat-shop');
        if (shopBtn) shopBtn.classList.add('active');
      } else {
        card.classList.remove('active-featured');
        const shopBtn = card.querySelector('.btn-cat-shop');
        if (shopBtn) shopBtn.classList.remove('active');
      }
    });
  }

  catPrevBtn.addEventListener('click', () => {
    const newIdx = (state.currentCategoryIdx - 1 + catCards.length) % catCards.length;
    updateCategoryHighlight(newIdx);
  });

  catNextBtn.addEventListener('click', () => {
    const newIdx = (state.currentCategoryIdx + 1) % catCards.length;
    updateCategoryHighlight(newIdx);
  });

  // =========================================================================
  // 6. Product Filtering Tabs
  // =========================================================================
  function filterProducts(category) {
    const cards = productsGrid.querySelectorAll('.product-card');
    cards.forEach(card => {
      const cardCategory = card.dataset.category;
      if (category === 'all' || cardCategory === category) {
        card.style.display = 'flex';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const category = tab.dataset.filter;
      filterProducts(category);
    });
  });

  // Best Selling Bento trigger scrolls to products and sets active filter
  if (bentoBestSelling) {
    bentoBestSelling.addEventListener('click', () => {
      document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
      showToast('Exploring Best Selling Formulations', '✨');
    });
  }

  if (btnSeeAll) {
    btnSeeAll.addEventListener('click', () => {
      const allTab = document.querySelector('.filter-tab-pill[data-filter="all"]');
      if (allTab) allTab.click();
      document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // =========================================================================
  // 7. Quick View Dialog Modal
  // =========================================================================
  let currentModalProductId = null;

  function openQuickView(productId) {
    const product = PRODUCTS[productId];
    if (!product) return;

    currentModalProductId = productId;
    document.getElementById('dialog-img').src = product.image;
    document.getElementById('dialog-img').alt = product.name;
    document.getElementById('dialog-title').textContent = product.name;
    document.getElementById('dialog-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('dialog-desc').textContent = product.description;

    if (typeof quickViewDialog.showModal === 'function') {
      quickViewDialog.showModal();
    } else {
      quickViewDialog.setAttribute('open', '');
    }
  }

  function closeQuickView() {
    if (typeof quickViewDialog.close === 'function') {
      quickViewDialog.close();
    } else {
      quickViewDialog.removeAttribute('open');
    }
    currentModalProductId = null;
  }

  document.addEventListener('click', (e) => {
    const qvBtn = e.target.closest('.btn-quick-view');
    if (qvBtn) {
      const prodId = qvBtn.dataset.product;
      openQuickView(prodId);
    }
  });

  quickViewClose.addEventListener('click', closeQuickView);
  quickViewDialog.addEventListener('click', (e) => {
    if (e.target === quickViewDialog) {
      closeQuickView();
    }
  });

  document.getElementById('dialog-add-btn').addEventListener('click', () => {
    if (currentModalProductId) {
      addToCart(currentModalProductId);
      closeQuickView();
    }
  });

  // =========================================================================
  // 8. Search Overlay
  // =========================================================================
  searchTrigger.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    searchOverlay.setAttribute('aria-hidden', 'false');
    searchInput.focus();
  });

  searchClose.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
    searchOverlay.setAttribute('aria-hidden', 'true');
  });

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove('active');
      searchOverlay.setAttribute('aria-hidden', 'true');
    }
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = searchInput.value.trim();
      if (val) {
        searchOverlay.classList.remove('active');
        showToast(`Showing results for "${val}"`, '🔍');
        document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  // =========================================================================
  // 9. Back To Top Smooth Scroll
  // =========================================================================
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // =========================================================================
  // 10. Newsletter Form
  // =========================================================================
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('.newsletter-input');
    const email = input.value.trim();
    if (email) {
      input.value = '';
      showToast('Thank you for subscribing to Mika Paris Skincare.', '💌');
    }
  });

  // =========================================================================
  // 11. Mobile Drawer Navigation
  // =========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  if (menuToggle && mobileNavDrawer) {
    menuToggle.addEventListener('click', () => {
      mobileNavDrawer.classList.toggle('active');
    });

    mobileNavDrawer.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNavDrawer.classList.remove('active');
      });
    });
  }

  // =========================================================================
  // 12. Initial Run
  // =========================================================================
  renderCart();

})();

