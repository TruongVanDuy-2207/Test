(function () {
  const mainEl = document.getElementById('appMain');
  const badgeEl = document.getElementById('headerBagBadge');

  function updateHeaderBadge() {
    const count = window.APP_STATE.getCartBadgeCount();
    if (count > 0) {
      badgeEl.textContent = count > 99 ? '99+' : String(count);
      badgeEl.classList.remove('hidden');
    } else {
      badgeEl.classList.add('hidden');
    }
  }

  function updateActiveTab(route) {
    const tabMap = {
      home: 'home',
      products: 'products',
      detail: 'products',
      cart: 'cart',
      checkout: 'cart',
      login: 'account',
      account: 'account'
    };
    const activeTab = tabMap[route] || 'home';
    document.querySelectorAll('.mobile-nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === activeTab);
    });
  }

  function syncHash(route) {
    const { state } = window.APP_STATE;
    const targetHash = route === 'detail' ? `#detail/${state.selectedProductId}` : `#${route}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
  }

  function render() {
    const { state } = window.APP_STATE;
    const route = state.route || 'home';
    const renderer = window.APP_PAGES[route] || window.APP_PAGES.home;

    updateHeaderBadge();
    updateActiveTab(route);
    syncHash(route);
    renderer(mainEl);
  }

  function navigate(route) {
    const { state, saveState } = window.APP_STATE;
    if (route === 'account' && !state.isLoggedIn) {
      state.route = 'login';
    } else if (route === 'login' && state.isLoggedIn) {
      state.route = 'account';
    } else {
      state.route = route;
    }
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function goToCatalog(category) {
    const { state, saveState } = window.APP_STATE;
    state.catalogFilter.category = category || 'Tất cả danh mục';
    state.catalogFilter.priceRange = 'all';
    state.catalogFilter.searchQuery = '';
    state.route = 'products';
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openProductDetail(productId) {
    const { state, saveState, getProductById } = window.APP_STATE;
    const product = getProductById(productId);
    state.selectedProductId = product.id;
    state.detailSelection = {
      color: product.defaultColor,
      size: product.defaultSize,
      qty: 1,
      imageIndex: 0
    };
    state.route = 'detail';
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function handleHashRoute() {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    if (hash.startsWith('detail/')) {
      const id = hash.slice('detail/'.length);
      const { state, getProductById } = window.APP_STATE;
      const p = getProductById(id);
      state.selectedProductId = p.id;
      state.route = 'detail';
      return;
    }
    const valid = ['home', 'products', 'detail', 'cart', 'checkout', 'login', 'account'];
    if (valid.includes(hash)) {
      window.APP_STATE.state.route = hash;
    }
  }

  // Bind persistent Header & Footer navigation
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const dest = el.getAttribute('data-nav');
      if (dest === 'products') {
        goToCatalog('Tất cả danh mục');
      } else {
        navigate(dest);
      }
    });
  });

  document.querySelectorAll('[data-cat]').forEach((el) => {
    el.addEventListener('click', () => {
      goToCatalog(el.getAttribute('data-cat'));
    });
  });

  document.getElementById('btnOpenSearch').addEventListener('click', () => {
    window.APP_MODALS.openModal('search');
  });

  window.addEventListener('hashchange', () => {
    handleHashRoute();
    render();
  });

  window.APP = {
    render,
    navigate,
    goToCatalog,
    openProductDetail,
    updateHeaderBadge
  };

  handleHashRoute();
  render();
})();
