(function () {
  const STORAGE_KEY = '7moutains_mobile_state_v1';

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function createDefaultState() {
    const sample = window.APP_DATA.sampleUser;
    return {
      route: 'home',
      selectedProductId: 'ao-thun-basic-oversize',
      detailSelection: {
        color: 'Kem',
        size: 'M',
        qty: 1,
        imageIndex: 0
      },
      catalogFilter: {
        category: 'Tất cả danh mục',
        priceRange: 'all', // 'all' | 'under250' | '250to400' | 'over400'
        searchQuery: '',
        sortBy: 'newest' // 'newest' | 'price-asc' | 'price-desc'
      },
      cart: clone(window.APP_DATA.initialCart),
      couponCode: '',
      checkoutMode: 'cart', // 'cart' | 'buy-now'
      buyNowItem: null,
      checkoutForm: {
        name: '',
        phone: '',
        email: '',
        province: '',
        district: '',
        street: '',
        shippingMethod: 'standard', // 'standard' (25000) | 'express' (40000)
        paymentMethod: 'cod' // 'cod' | 'bank'
      },
      isLoggedIn: false,
      rememberMe: false,
      loginForm: {
        identity: '',
        password: '',
        showPassword: false
      },
      user: {
        name: sample.name,
        email: sample.email,
        phone: sample.phone,
        password: sample.password,
        address: sample.fullAddress
      },
      orders: clone(window.APP_DATA.initialOrders)
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        detailSelection: { ...def.detailSelection, ...(parsed.detailSelection || {}) },
        catalogFilter: { ...def.catalogFilter, ...(parsed.catalogFilter || {}) },
        checkoutForm: { ...def.checkoutForm, ...(parsed.checkoutForm || {}) },
        loginForm: { ...def.loginForm, ...(parsed.loginForm || {}) },
        user: { ...def.user, ...(parsed.user || {}) },
        cart: Array.isArray(parsed.cart) ? parsed.cart : def.cart,
        orders: Array.isArray(parsed.orders) ? parsed.orders : def.orders
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function formatVND(amount) {
    if (!amount) return '0đ';
    return Number(amount).toLocaleString('vi-VN') + 'đ';
  }

  function getProductById(id) {
    return window.APP_DATA.products.find((p) => p.id === id) || window.APP_DATA.products[0];
  }

  function getFilteredProducts() {
    const { category, priceRange, searchQuery, sortBy } = state.catalogFilter;
    let list = window.APP_DATA.products.slice();

    if (category && category !== 'Tất cả danh mục') {
      if (category === 'Áo và áo khoác') {
        list = list.filter((p) => p.group === 'Áo và áo khoác');
      } else {
        list = list.filter((p) => p.category === category);
      }
    }

    if (priceRange === 'under250') {
      list = list.filter((p) => p.price < 250000);
    } else if (priceRange === '250to400') {
      list = list.filter((p) => p.price >= 250000 && p.price <= 400000);
    } else if (priceRange === 'over400') {
      list = list.filter((p) => p.price > 400000);
    }

    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.group.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => a.orderIndex - b.orderIndex);
    }

    return list;
  }

  function getCartItemsWithDetails() {
    const items = state.checkoutMode === 'buy-now' && state.buyNowItem ? [state.buyNowItem] : state.cart;
    return items.map((item, idx) => {
      const product = getProductById(item.productId);
      return {
        ...item,
        index: idx,
        product,
        lineTotal: product.price * item.qty
      };
    });
  }

  function getCartBadgeCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getTotals(useCheckoutMode) {
    const sourceItems =
      useCheckoutMode && state.checkoutMode === 'buy-now' && state.buyNowItem
        ? [state.buyNowItem]
        : state.cart;

    const itemCount = sourceItems.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = sourceItems.reduce((sum, item) => {
      const product = getProductById(item.productId);
      return sum + product.price * item.qty;
    }, 0);

    const shipping =
      itemCount === 0 ? 0 : state.checkoutForm.shippingMethod === 'express' ? 40000 : 25000;

    const couponValue =
      itemCount === 0 ? 0 : window.APP_DATA.coupons[(state.couponCode || '').toUpperCase()] || 0;

    const total = Math.max(0, subtotal + shipping - couponValue);
    return { itemCount, subtotal, shipping, discount: couponValue, total };
  }

  function addToCart(productId, color, size, qty) {
    const existing = state.cart.find(
      (i) => i.productId === productId && i.color === color && i.size === size
    );
    if (existing) {
      existing.qty = Math.min(99, existing.qty + qty);
    } else {
      state.cart.push({ productId, color, size, qty });
    }
    state.checkoutMode = 'cart';
    saveState();
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    const nextQty = item.qty + delta;
    if (nextQty < 1 || nextQty > 99) return;
    item.qty = nextQty;
    saveState();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    if (state.cart.length === 0) {
      state.couponCode = '';
    }
    saveState();
  }

  function applyCoupon(code) {
    const normalized = (code || '').trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Vui lòng nhập mã giảm giá.' };
    }
    if (!window.APP_DATA.coupons[normalized]) {
      return { ok: false, message: 'Mã không hợp lệ. Thử mã 7MOUTAINS hoặc CHAO10.' };
    }
    state.couponCode = normalized;
    saveState();
    return { ok: true, code: normalized, discount: window.APP_DATA.coupons[normalized] };
  }

  function removeCoupon() {
    state.couponCode = '';
    saveState();
  }

  function getUserInitials() {
    const parts = (state.user.name || 'MA').trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  }

  function placeOrder() {
    const useBuyNow = state.checkoutMode === 'buy-now' && state.buyNowItem;
    const items = getCartItemsWithDetails();
    const totals = getTotals(true);
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    const rand = Math.floor(10 + Math.random() * 89);

    const newOrder = {
      code: `#7M26${mm}${dd}${rand}`.slice(0, 9),
      date: `${dd}/${mm}/${yyyy}`,
      statusKey: 'pending',
      statusLabel: 'Chờ xác nhận',
      description: 'Đơn hàng đang chờ cửa hàng xác nhận.',
      itemCount: totals.itemCount,
      itemsSummary: items.map((i) => i.product.name).join(' và '),
      total: totals.total,
      productId: items[0] ? items[0].product.id : 'ao-thun-basic-oversize'
    };

    state.orders.unshift(newOrder);
    if (useBuyNow) {
      state.buyNowItem = null;
      state.checkoutMode = 'cart';
    } else {
      state.cart = [];
      state.couponCode = '';
    }
    saveState();
    return newOrder;
  }

  window.APP_STATE = {
    state,
    saveState,
    formatVND,
    getProductById,
    getFilteredProducts,
    getCartItemsWithDetails,
    getCartBadgeCount,
    getTotals,
    addToCart,
    updateCartQty,
    removeCartItem,
    applyCoupon,
    removeCoupon,
    getUserInitials,
    placeOrder
  };
})();
