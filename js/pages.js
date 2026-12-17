(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderProductCard(product) {
    const { formatVND } = window.APP_STATE;
    return `
      <button type="button" class="product-card" data-product-id="${esc(product.id)}">
        <div class="product-card-media">
          <img src="${esc(product.images[0])}" alt="${esc(product.name)}" loading="lazy" />
          ${product.discount ? `<span class="discount-badge">${esc(product.discount)}</span>` : ''}
        </div>
        <div class="product-card-info">
          <p class="product-card-title">${esc(product.name)}</p>
          <div class="product-card-price-row">
            <span class="product-price">${formatVND(product.price)}</span>
            ${product.oldPrice ? `<span class="product-old-price">${formatVND(product.oldPrice)}</span>` : ''}
          </div>
        </div>
      </button>
    `;
  }

  function bindProductCards(root) {
    root.querySelectorAll('[data-product-id]').forEach((card) => {
      card.addEventListener('click', () => {
        window.APP.openProductDetail(card.getAttribute('data-product-id'));
      });
    });
  }

  function renderHome(main) {
    const { getProductById } = window.APP_STATE;
    const { categories } = window.APP_DATA;

    const newArrivals = [
      'ao-thun-basic-oversize',
      'ao-so-mi-casual',
      'quan-jeans-straight',
      'ao-khoac-denim'
    ].map(getProductById);

    const bestSellers = [
      'quan-jogger-basic',
      'ao-polo-classic',
      'ao-thun-basic-oversize',
      'quan-jeans-straight'
    ].map(getProductById);

    main.innerHTML = `
      <section class="home-hero-section">
        <div class="container-mobile">
          <div class="hero-card">
            <div class="hero-body">
              <p class="eyebrow">BỘ SƯU TẬP MỚI  /  01</p>
              <h1 class="hero-title">Mặc đẹp mỗi ngày,<br />giá tốt mỗi lúc</h1>
              <p class="hero-subtitle">Những món đồ dễ mặc, dễ phối và vừa túi tiền cho mọi ngày của bạn.</p>
              <button type="button" class="btn btn-primary" id="heroExploreBtn">Khám phá ngay  →</button>
            </div>
            <div class="hero-image-wrap">
              <img src="assets/568fb15829694509.jpg" alt="Bộ sưu tập mới 7Moutains" />
            </div>
          </div>
          <div class="benefits-row">
            <span>01  /  Giao hàng toàn quốc</span>
            <span>02  /  Đổi trả trong 7 ngày</span>
          </div>
        </div>
      </section>

      <section class="home-categories-section">
        <div class="container-mobile section-stack">
          <div class="section-header">
            <div class="section-title-group">
              <p class="eyebrow">CHỌN THEO PHONG CÁCH</p>
              <h2 class="section-title">Khám phá danh mục</h2>
            </div>
          </div>
          <div class="categories-scroll">
            ${categories
              .map(
                (cat) => `
              <button type="button" class="category-card" data-home-cat="${esc(cat.id)}">
                <div class="category-thumb">
                  <img src="${esc(cat.image)}" alt="${esc(cat.label)}" />
                </div>
                <div class="category-label-row">
                  <span class="category-label">${esc(cat.label)}</span>
                  <span class="category-arrow">↗</span>
                </div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="home-section">
        <div class="container-mobile section-stack">
          <div class="section-header">
            <div class="section-title-group">
              <p class="eyebrow">VỪA LÊN KỆ</p>
              <h2 class="section-title">Hàng mới về</h2>
            </div>
            <button type="button" class="section-link" data-view-all-products>Xem tất cả  ↗</button>
          </div>
          <div class="product-grid">
            ${newArrivals.map(renderProductCard).join('')}
          </div>
        </div>
      </section>

      <section class="home-section">
        <div class="container-mobile section-stack">
          <div class="section-header">
            <div class="section-title-group">
              <p class="eyebrow">ĐƯỢC YÊU THÍCH</p>
              <h2 class="section-title">Sản phẩm bán chạy</h2>
            </div>
            <button type="button" class="section-link" data-view-all-products>Xem tất cả  ↗</button>
          </div>
          <div class="product-grid">
            ${bestSellers.map(renderProductCard).join('')}
          </div>
        </div>
      </section>

      <section class="promo-section">
        <div class="container-mobile">
          <div class="promo-card">
            <div class="promo-copy">
              <p class="promo-eyebrow">ƯU ĐÃI ĐƠN ĐẦU</p>
              <h2 class="promo-title">Ưu đãi 30.000đ cho đơn đầu</h2>
              <p class="promo-desc">Nhập mã CHAO10 khi thanh toán.</p>
            </div>
            <button type="button" class="btn btn-beige" id="promoShopBtn">Mua sắm ngay  →</button>
          </div>
        </div>
      </section>

      <section class="about-section">
        <div class="container-mobile">
          <div class="about-copy">
            <p class="eyebrow">VỀ 7MOUTAINS</p>
            <p class="about-text">
              7Moutains mang đến thời trang hằng ngày cho người trẻ: phom dáng thoải mái, dễ phối và mức giá dễ chịu.
            </p>
          </div>
        </div>
      </section>
    `;

    document.getElementById('heroExploreBtn').addEventListener('click', () => window.APP.goToCatalog('Tất cả danh mục'));
    document.getElementById('promoShopBtn').addEventListener('click', () => window.APP.goToCatalog('Tất cả danh mục'));
    main.querySelectorAll('[data-view-all-products]').forEach((btn) => {
      btn.addEventListener('click', () => window.APP.goToCatalog('Tất cả danh mục'));
    });
    main.querySelectorAll('[data-home-cat]').forEach((btn) => {
      btn.addEventListener('click', () => window.APP.goToCatalog(btn.getAttribute('data-home-cat')));
    });
    bindProductCards(main);
  }

  function renderProducts(main) {
    const { state, saveState, getFilteredProducts } = window.APP_STATE;
    const products = getFilteredProducts();

    const sortLabels = {
      newest: 'Mới nhất',
      'price-asc': 'Giá: thấp đến cao',
      'price-desc': 'Giá: cao đến thấp'
    };
    const priceLabels = {
      under250: 'Dưới 250.000đ',
      '250to400': '250.000đ – 400.000đ',
      over400: 'Trên 400.000đ'
    };

    const parts = [state.catalogFilter.category || 'Tất cả danh mục'];
    if (state.catalogFilter.priceRange && state.catalogFilter.priceRange !== 'all') {
      parts.push(priceLabels[state.catalogFilter.priceRange]);
    }
    if (state.catalogFilter.searchQuery) {
      parts.push(`"${state.catalogFilter.searchQuery}"`);
    }
    const hasCustomFilter =
      state.catalogFilter.category !== 'Tất cả danh mục' ||
      state.catalogFilter.priceRange !== 'all' ||
      Boolean(state.catalogFilter.searchQuery);

    main.innerHTML = `
      <section class="page-section">
        <p class="breadcrumb-text">Trang chủ  /  Sản phẩm</p>
        <div class="page-header-block" style="gap:4px;">
          <p class="eyebrow">TỦ ĐỒ HẰNG NGÀY</p>
          <h1 class="page-title-catalog">Tất cả sản phẩm</h1>
          <p class="page-subtitle-14">Những món đồ cơ bản, dễ phối theo cách của bạn.</p>
        </div>
        <div class="divider"></div>
        <div class="filter-sort-row">
          <button type="button" class="filter-sort-btn" id="openFilterBtn">Bộ lọc  ☷</button>
          <button type="button" class="filter-sort-btn" id="openSortBtn">${esc(sortLabels[state.catalogFilter.sortBy])}  ⌄</button>
        </div>
        <div class="active-filter-bar">
          <button type="button" class="active-filter-label" id="activeCategoryBtn">${esc(parts.join(' · '))}</button>
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="active-filter-count">${products.length} sản phẩm</span>
            ${hasCustomFilter ? `<button type="button" class="section-link" id="resetFilterBtn">Xóa lọc</button>` : ''}
          </div>
        </div>
        ${
          products.length > 0
            ? `<div class="product-grid">${products.map(renderProductCard).join('')}</div>`
            : `
              <div class="empty-cart-card">
                <p class="card-title-19">Không tìm thấy sản phẩm phù hợp</p>
                <p class="page-subtitle-14">Hãy thử đổi danh mục, khoảng giá hoặc từ khóa tìm kiếm khác.</p>
                <button type="button" class="btn btn-primary" id="emptyCatalogResetBtn">Xem tất cả sản phẩm</button>
              </div>
            `
        }
        <div class="pagination-row">
          <span class="page-pill">1</span>
          <span class="page-meta">Trang 1 / 1</span>
        </div>
      </section>
    `;

    document.getElementById('openFilterBtn').addEventListener('click', () => window.APP_MODALS.openModal('filter'));
    document.getElementById('openSortBtn').addEventListener('click', () => window.APP_MODALS.openModal('sort'));
    document.getElementById('activeCategoryBtn').addEventListener('click', () => window.APP_MODALS.openModal('filter'));

    const resetBtn = document.getElementById('resetFilterBtn') || document.getElementById('emptyCatalogResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.catalogFilter.category = 'Tất cả danh mục';
        state.catalogFilter.priceRange = 'all';
        state.catalogFilter.searchQuery = '';
        saveState();
        window.APP.render();
      });
    }

    bindProductCards(main);
  }

  function renderDetail(main) {
    const { state, saveState, formatVND, getProductById, addToCart } = window.APP_STATE;
    const product = getProductById(state.selectedProductId);
    const sel = state.detailSelection;

    const activeImgIndex = sel.imageIndex < product.images.length ? sel.imageIndex : 0;
    const activeColor = product.colors.includes(sel.color) ? sel.color : product.defaultColor;
    const activeSize = product.sizes.includes(sel.size) ? sel.size : product.defaultSize;
    const qty = sel.qty || 1;

    const related = window.APP_DATA.products.filter((p) => p.id !== product.id).slice(0, 2);

    main.innerHTML = `
      <section class="page-section detail-page">
        <div class="breadcrumb-text">
          <button type="button" class="breadcrumb-text" data-nav="home">Trang chủ</button>
          <span>  /  </span>
          <button type="button" class="breadcrumb-text" id="detailCatCrumb">Sản phẩm</button>
          <span>  /  ${esc(product.category)}</span>
        </div>

        <div class="detail-gallery">
          <button type="button" class="detail-main-img" id="detailMainImgBtn">
            <img src="${esc(product.images[activeImgIndex])}" alt="${esc(product.name)}" />
          </button>
          <div class="detail-thumbs">
            ${product.images
              .map(
                (img, idx) => `
              <button type="button" class="detail-thumb-btn ${idx === activeImgIndex ? 'active' : ''}" data-thumb-idx="${idx}">
                <img src="${esc(img)}" alt="" />
              </button>
            `
              )
              .join('')}
            <span class="gallery-counter">${activeImgIndex + 1} / ${product.images.length}</span>
          </div>
        </div>

        <div class="detail-info">
          <p class="eyebrow">7MOUTAINS  /  THỜI TRANG HẰNG NGÀY</p>
          <h1 class="detail-title">${esc(product.name)}</h1>
          <div class="detail-price-row">
            <span class="detail-price">${formatVND(product.price)}</span>
            ${product.oldPrice ? `<span class="detail-old-price">${formatVND(product.oldPrice)}</span>` : ''}
            ${product.discount ? `<span class="detail-badge-inline">${esc(product.discount)}</span>` : ''}
          </div>
          <p class="detail-rating">★★★★★  ${esc(product.rating)}  ·  ${product.reviewCount} đánh giá</p>
          <div class="divider"></div>

          <div class="field-group" style="gap:6px;">
            <p class="option-label">Màu sắc: ${esc(activeColor)}</p>
            <div class="color-swatches">
              ${product.colors
                .map((color) => {
                  const swatchSrc = window.APP_DATA.colorSwatches[color] || 'assets/93d4536da1af9239.svg';
                  return `
                    <button type="button" class="color-swatch-btn ${color === activeColor ? 'active' : ''}" data-color="${esc(color)}" aria-label="Màu ${esc(color)}">
                      <img src="${esc(swatchSrc)}" alt="${esc(color)}" width="34" height="34" />
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="field-group" style="gap:8px;">
            <div class="size-header">
              <p class="option-label">Kích thước</p>
              <button type="button" class="size-guide-link" id="openSizeGuideBtn">Hướng dẫn chọn kích thước  ↗</button>
            </div>
            <div class="size-options">
              ${product.sizes
                .map(
                  (sz) => `
                <button type="button" class="size-btn ${sz === activeSize ? 'active' : ''}" data-size="${esc(sz)}">${esc(sz)}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="field-group" style="gap:6px;">
            <p class="option-label">Số lượng</p>
            <div class="qty-selector">
              <button type="button" class="qty-square-btn" id="detailQtyDec" aria-label="Giảm số lượng">−</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-square-btn" id="detailQtyInc" aria-label="Tăng số lượng">+</button>
            </div>
          </div>

          <div class="purchase-box">
            <div class="purchase-box-top">
              <span class="purchase-box-price">${formatVND(product.price * qty)}</span>
              <span class="purchase-box-tax">Đã gồm thuế</span>
            </div>
            <div class="purchase-actions">
              <button type="button" class="btn btn-primary-lg" id="addToCartBtn">Thêm vào giỏ hàng</button>
              <button type="button" class="btn btn-secondary-lg" id="buyNowBtn">Mua ngay</button>
            </div>
          </div>

          <div class="divider"></div>
          <p class="detail-desc-heading">Chi tiết sản phẩm</p>
          <p class="detail-desc-text">${esc(product.description)}</p>
        </div>

        <div class="section-stack" style="margin-top:12px;">
          <div class="section-title-group">
            <p class="eyebrow">GÓC KHÁCH HÀNG</p>
            <h2 class="section-title">Đánh giá sản phẩm</h2>
          </div>
          <div class="review-card">
            <p class="review-stars">${esc(product.review.stars)}</p>
            <p class="review-body">${esc(product.review.text)}</p>
            <p class="review-author">${esc(product.review.author)}</p>
          </div>
        </div>

        <div class="section-stack" style="margin-top:16px;">
          <div class="section-header">
            <div class="section-title-group">
              <p class="eyebrow">PHỐI CÙNG 7MOUTAINS</p>
              <h2 class="section-title">Có thể bạn cũng thích</h2>
            </div>
            <button type="button" class="section-link" id="detailViewAllBtn">Xem tất cả  ↗</button>
          </div>
          <div class="product-grid">
            ${related.map(renderProductCard).join('')}
          </div>
        </div>
      </section>
    `;

    main.querySelector('[data-nav="home"]').addEventListener('click', () => window.APP.navigate('home'));
    document.getElementById('detailCatCrumb').addEventListener('click', () => window.APP.goToCatalog('Tất cả danh mục'));
    document.getElementById('detailViewAllBtn').addEventListener('click', () => window.APP.goToCatalog('Tất cả danh mục'));

    document.getElementById('detailMainImgBtn').addEventListener('click', () => {
      if (product.images.length > 1) {
        sel.imageIndex = (activeImgIndex + 1) % product.images.length;
        saveState();
        window.APP.render();
      }
    });

    main.querySelectorAll('[data-thumb-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sel.imageIndex = Number(btn.getAttribute('data-thumb-idx'));
        saveState();
        window.APP.render();
      });
    });

    main.querySelectorAll('[data-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sel.color = btn.getAttribute('data-color');
        saveState();
        window.APP.render();
      });
    });

    main.querySelectorAll('[data-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sel.size = btn.getAttribute('data-size');
        saveState();
        window.APP.render();
      });
    });

    document.getElementById('openSizeGuideBtn').addEventListener('click', () => {
      window.APP_MODALS.openModal('size-guide');
    });

    document.getElementById('detailQtyDec').addEventListener('click', () => {
      if (qty > 1) {
        sel.qty = qty - 1;
        saveState();
        window.APP.render();
      }
    });

    document.getElementById('detailQtyInc').addEventListener('click', () => {
      if (qty < 99) {
        sel.qty = qty + 1;
        saveState();
        window.APP.render();
      }
    });

    document.getElementById('addToCartBtn').addEventListener('click', () => {
      addToCart(product.id, activeColor, activeSize, qty);
      window.APP.updateHeaderBadge();
      window.APP_MODALS.openModal('added-to-cart', { productName: product.name });
    });

    document.getElementById('buyNowBtn').addEventListener('click', () => {
      state.checkoutMode = 'buy-now';
      state.buyNowItem = { productId: product.id, color: activeColor, size: activeSize, qty };
      saveState();
      window.APP.navigate('checkout');
    });

    bindProductCards(main);
  }

  function renderCart(main) {
    const {
      state,
      saveState,
      formatVND,
      getProductById,
      getTotals,
      updateCartQty,
      removeCartItem,
      applyCoupon,
      removeCoupon
    } = window.APP_STATE;

    const totals = getTotals(false);
    const items = state.cart.map((item, idx) => ({
      ...item,
      index: idx,
      product: getProductById(item.productId)
    }));

    main.innerHTML = `
      <section class="page-section-lg">
        <div class="page-header-block">
          <div class="breadcrumb-row">
            <button type="button" class="breadcrumb-link" data-nav="home">Trang chủ</button>
            <img src="assets/551d4b524e750931.svg" alt="" width="12" height="12" />
            <span class="breadcrumb-current">Giỏ hàng</span>
          </div>
          <h1 class="page-title">Giỏ hàng của bạn</h1>
          <p class="page-subtitle">Kiểm tra sản phẩm trước khi sang bước thanh toán.</p>
        </div>

        ${
          items.length === 0
            ? `
              <div class="empty-cart-card">
                <div class="circle-icon-42 circle-icon-beige">
                  <img src="assets/c6dad21c3989d308.svg" alt="" width="20" height="20" />
                </div>
                <h2 class="card-title-19">Giỏ hàng của bạn đang trống</h2>
                <p class="modal-desc">Khám phá các món đồ dễ mặc cho phong cách mỗi ngày.</p>
                <button type="button" class="btn btn-primary" id="emptyCartShopBtn">Tiếp tục mua sắm</button>
              </div>
            `
            : `
              <div style="display:flex;flex-direction:column;gap:20px;">
                <div style="display:flex;flex-direction:column;gap:16px;">
                  <div class="card-surface">
                    <div class="card-title-row">
                      <h2 class="card-title-18">Sản phẩm</h2>
                      <span class="page-subtitle">${totals.itemCount} sản phẩm</span>
                    </div>
                    ${items
                      .map(
                        (item, idx) => `
                        ${idx > 0 ? '<div class="divider"></div>' : ''}
                        <div class="cart-item-row">
                          <button type="button" class="cart-item-thumb" data-open-product="${esc(item.product.id)}">
                            <img src="${esc(item.product.images[0])}" alt="${esc(item.product.name)}" />
                          </button>
                          <div class="cart-item-info">
                            <p class="cart-item-title">${esc(item.product.name)}</p>
                            <p class="cart-item-variant">${esc(item.color)} / ${esc(item.size)}</p>
                            <p class="cart-item-price">${formatVND(item.product.price * item.qty)}</p>
                            <div class="cart-item-actions">
                              <div class="qty-pill-group">
                                <button type="button" class="qty-pill-btn" data-cart-dec="${item.index}" aria-label="Giảm">−</button>
                                <span class="qty-pill-val">${item.qty}</span>
                                <button type="button" class="qty-pill-btn" data-cart-inc="${item.index}" aria-label="Tăng">+</button>
                              </div>
                              <button type="button" class="remove-btn" data-cart-remove="${item.index}">Xóa</button>
                            </div>
                          </div>
                        </div>
                      `
                      )
                      .join('')}
                  </div>

                  <div class="card-surface" style="gap:10px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                      <p class="option-label">Mã giảm giá</p>
                      <button type="button" class="sample-fill-link" id="openCouponModalBtn">Gợi ý mã ưu đãi</button>
                    </div>
                    <div class="coupon-row">
                      <div class="input-box" style="flex:1;">
                        <input
                          type="text"
                          id="cartCouponInput"
                          class="input-control"
                          placeholder="Nhập mã giảm giá"
                          value="${esc(state.couponCode)}"
                        />
                      </div>
                      <button type="button" class="btn btn-secondary" style="height:46px;" id="applyCouponBtn">Áp dụng</button>
                    </div>
                    <p id="cartCouponMsg" class="modal-error-text hidden"></p>
                    ${
                      state.couponCode && totals.discount > 0
                        ? `
                          <div class="coupon-applied-tag">
                            <span>Đã áp dụng mã ${esc(state.couponCode)} (-${formatVND(totals.discount)})</span>
                            <button type="button" id="removeCouponBtn" style="text-decoration:underline;font-weight:700;">Bỏ mã</button>
                          </div>
                        `
                        : ''
                    }
                  </div>

                  <button type="button" class="inline-back-link" id="cartContinueBtn">
                    <img src="assets/33d14ab4d902c9e4.svg" alt="" width="16" height="16" />
                    <span>Tiếp tục mua sắm</span>
                  </button>
                </div>

                <div class="card-surface">
                  <h2 class="card-title-20">Tóm tắt đơn hàng</h2>
                  <div class="summary-row"><span>Tạm tính</span><strong>${formatVND(totals.subtotal)}</strong></div>
                  <div class="summary-row"><span>Phí vận chuyển</span><strong>${formatVND(totals.shipping)}</strong></div>
                  <div class="summary-row"><span>Giảm giá</span><strong>${totals.discount > 0 ? '-' + formatVND(totals.discount) : '0đ'}</strong></div>
                  <div class="divider"></div>
                  <div class="summary-total-row">
                    <span class="summary-total-label">Tổng cộng</span>
                    <span class="summary-total-value">${formatVND(totals.total)}</span>
                  </div>
                  <button type="button" class="btn btn-primary btn-full" id="proceedCheckoutBtn">Tiến hành thanh toán</button>
                  <div class="security-note">
                    <img src="assets/c069b97e2885690c.svg" alt="" width="15" height="15" />
                    <span>Thanh toán an toàn và bảo mật</span>
                  </div>
                </div>
              </div>
            `
        }
      </section>
    `;

    main.querySelector('[data-nav="home"]').addEventListener('click', () => window.APP.navigate('home'));

    const emptyShopBtn = document.getElementById('emptyCartShopBtn');
    if (emptyShopBtn) {
      emptyShopBtn.addEventListener('click', () => window.APP.goToCatalog('Tất cả danh mục'));
      return;
    }

    main.querySelectorAll('[data-open-product]').forEach((btn) => {
      btn.addEventListener('click', () => window.APP.openProductDetail(btn.getAttribute('data-open-product')));
    });

    main.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateCartQty(Number(btn.getAttribute('data-cart-dec')), -1);
        window.APP.render();
      });
    });

    main.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateCartQty(Number(btn.getAttribute('data-cart-inc')), 1);
        window.APP.render();
      });
    });

    main.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        removeCartItem(Number(btn.getAttribute('data-cart-remove')));
        window.APP.render();
      });
    });

    document.getElementById('openCouponModalBtn').addEventListener('click', () => {
      window.APP_MODALS.openModal('coupon');
    });

    document.getElementById('applyCouponBtn').addEventListener('click', () => {
      const code = document.getElementById('cartCouponInput').value.trim();
      if (!code) {
        window.APP_MODALS.openModal('coupon');
        return;
      }
      const res = applyCoupon(code);
      if (!res.ok) {
        const msg = document.getElementById('cartCouponMsg');
        msg.textContent = res.message;
        msg.classList.remove('hidden');
        return;
      }
      window.APP.render();
    });

    const removeCouponBtn = document.getElementById('removeCouponBtn');
    if (removeCouponBtn) {
      removeCouponBtn.addEventListener('click', () => {
        removeCoupon();
        window.APP.render();
      });
    }

    document.getElementById('cartContinueBtn').addEventListener('click', () => {
      window.APP.goToCatalog('Tất cả danh mục');
    });

    document.getElementById('proceedCheckoutBtn').addEventListener('click', () => {
      state.checkoutMode = 'cart';
      saveState();
      window.APP.navigate('checkout');
    });
  }

  function renderCheckout(main) {
    const { state, saveState, formatVND, getTotals, placeOrder } = window.APP_STATE;
    const totals = getTotals(true);
    const cf = state.checkoutForm;
    const provinces = Object.keys(window.APP_DATA.provinces);
    const districts = cf.province && window.APP_DATA.provinces[cf.province] ? window.APP_DATA.provinces[cf.province] : [];

    if (totals.itemCount === 0) {
      main.innerHTML = `
        <section class="page-section-lg">
          <div class="empty-cart-card">
            <div class="circle-icon-42 circle-icon-beige">
              <img src="assets/c6dad21c3989d308.svg" alt="" width="20" height="20" />
            </div>
            <h2 class="card-title-19">Chưa có sản phẩm để thanh toán</h2>
            <p class="modal-desc">Bạn hãy thêm sản phẩm vào giỏ hàng trước khi đặt hàng nhé.</p>
            <button type="button" class="btn btn-primary" id="checkoutEmptyShopBtn">Khám phá sản phẩm</button>
          </div>
        </section>
      `;
      document.getElementById('checkoutEmptyShopBtn').addEventListener('click', () => window.APP.goToCatalog('Tất cả danh mục'));
      return;
    }

    main.innerHTML = `
      <section class="page-section-lg">
        <div class="page-header-block">
          <div class="breadcrumb-row">
            <button type="button" class="breadcrumb-link" data-nav="cart">Giỏ hàng</button>
            <img src="assets/551d4b524e750931.svg" alt="" width="12" height="12" />
            <span class="breadcrumb-current">Thanh toán</span>
          </div>
          <h1 class="page-title">Thanh toán</h1>
          <p class="page-subtitle">Chỉ còn một bước để hoàn tất đơn hàng.</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card-surface">
            <button type="button" class="card-title-row" id="openOrderSummaryBtn" style="width:100%;text-align:left;">
              <span class="card-title-19">Đơn hàng của bạn</span>
              <img src="assets/b65846e57cbc1b64.svg" alt="" width="19" height="19" />
            </button>
            <div class="summary-row">
              <span>${totals.itemCount} sản phẩm · Tổng cộng</span>
              <strong>${formatVND(totals.total)}</strong>
            </div>
          </div>

          <div class="card-surface">
            <div class="step-header">
              <span class="step-badge">01</span>
              <h2 class="card-title-19">Thông tin người nhận</h2>
            </div>
            <button type="button" class="sample-fill-link" id="openSampleCheckoutBtn">Dùng thông tin mẫu</button>

            <div class="field-group">
              <label class="field-label" for="coName">Họ và tên *</label>
              <div class="input-box">
                <input id="coName" type="text" class="input-control" placeholder="Nhập họ và tên" value="${esc(cf.name)}" />
              </div>
            </div>

            <div class="field-group">
              <label class="field-label" for="coPhone">Số điện thoại *</label>
              <div class="input-box">
                <input id="coPhone" type="tel" class="input-control" placeholder="Nhập số điện thoại" value="${esc(cf.phone)}" />
              </div>
            </div>

            <div class="field-group">
              <label class="field-label" for="coEmail">Email</label>
              <div class="input-box">
                <input id="coEmail" type="email" class="input-control" placeholder="Nhập email để nhận thông tin đơn hàng" value="${esc(cf.email)}" />
              </div>
            </div>

            <div class="two-col-fields">
              <div class="field-group">
                <label class="field-label" for="coProvince">Tỉnh/Thành phố *</label>
                <div class="input-box">
                  <select id="coProvince" class="select-control">
                    <option value="">Chọn tỉnh/thành phố</option>
                    ${provinces
                      .map((p) => `<option value="${esc(p)}" ${cf.province === p ? 'selected' : ''}>${esc(p)}</option>`)
                      .join('')}
                  </select>
                  <img src="assets/c340f22e20bc8e61.svg" alt="" width="18" height="18" style="pointer-events:none;" />
                </div>
              </div>
              <div class="field-group">
                <label class="field-label" for="coDistrict">Quận/Huyện *</label>
                <div class="input-box">
                  <select id="coDistrict" class="select-control">
                    <option value="">Chọn quận/huyện</option>
                    ${districts
                      .map((d) => `<option value="${esc(d)}" ${cf.district === d ? 'selected' : ''}>${esc(d)}</option>`)
                      .join('')}
                  </select>
                  <img src="assets/c340f22e20bc8e61.svg" alt="" width="18" height="18" style="pointer-events:none;" />
                </div>
              </div>
            </div>

            <div class="field-group">
              <label class="field-label" for="coStreet">Địa chỉ chi tiết *</label>
              <div class="input-box">
                <input id="coStreet" type="text" class="input-control" placeholder="Số nhà, tên đường, phường/xã" value="${esc(cf.street)}" />
              </div>
            </div>
          </div>

          <div class="card-surface" style="gap:12px;">
            <div class="step-header">
              <span class="step-badge">02</span>
              <h2 class="card-title-19">Phương thức vận chuyển</h2>
            </div>

            <button type="button" class="radio-card ${cf.shippingMethod === 'standard' ? 'selected' : ''}" data-ship="standard">
              <span class="radio-dot"></span>
              <div class="radio-copy">
                <p class="radio-title">Giao hàng tiêu chuẩn</p>
                <p class="radio-desc">Nhận hàng trong 2–4 ngày</p>
              </div>
              <span class="radio-price">25.000đ</span>
            </button>

            <button type="button" class="radio-card ${cf.shippingMethod === 'express' ? 'selected' : ''}" data-ship="express">
              <span class="radio-dot"></span>
              <div class="radio-copy">
                <p class="radio-title">Giao hàng nhanh</p>
                <p class="radio-desc">Nhận hàng trong 1–2 ngày</p>
              </div>
              <span class="radio-price">40.000đ</span>
            </button>
          </div>

          <div class="card-surface" style="gap:12px;">
            <div class="step-header">
              <span class="step-badge">03</span>
              <h2 class="card-title-19">Phương thức thanh toán</h2>
            </div>

            <button type="button" class="radio-card ${cf.paymentMethod === 'cod' ? 'selected' : ''}" data-pay="cod">
              <span class="radio-dot"></span>
              <div class="radio-copy">
                <p class="radio-title">Thanh toán khi nhận hàng (COD)</p>
                <p class="radio-desc">Trả tiền mặt khi nhận hàng.</p>
              </div>
            </button>

            <button type="button" class="radio-card ${cf.paymentMethod === 'bank' ? 'selected' : ''}" data-pay="bank">
              <span class="radio-dot"></span>
              <div class="radio-copy">
                <p class="radio-title">Chuyển khoản ngân hàng</p>
                <p class="radio-desc">Hướng dẫn chuyển khoản sau khi đặt hàng.</p>
              </div>
            </button>
          </div>

          <div class="card-surface" style="gap:12px;">
            <div class="summary-total-row">
              <span class="summary-total-label">Tổng thanh toán</span>
              <span class="summary-total-value">${formatVND(totals.total)}</span>
            </div>
            <button type="button" class="btn btn-primary btn-full" id="placeOrderBtn">Đặt hàng</button>
          </div>
        </div>
      </section>
    `;

    main.querySelector('[data-nav="cart"]').addEventListener('click', () => window.APP.navigate('cart'));
    document.getElementById('openOrderSummaryBtn').addEventListener('click', () => {
      window.APP_MODALS.openModal('order-summary');
    });
    document.getElementById('openSampleCheckoutBtn').addEventListener('click', () => {
      window.APP_MODALS.openModal('sample-checkout');
    });

    const coName = document.getElementById('coName');
    const coPhone = document.getElementById('coPhone');
    const coEmail = document.getElementById('coEmail');
    const coProvince = document.getElementById('coProvince');
    const coDistrict = document.getElementById('coDistrict');
    const coStreet = document.getElementById('coStreet');

    coName.addEventListener('input', () => { cf.name = coName.value; saveState(); });
    coPhone.addEventListener('input', () => { cf.phone = coPhone.value; saveState(); });
    coEmail.addEventListener('input', () => { cf.email = coEmail.value; saveState(); });
    coStreet.addEventListener('input', () => { cf.street = coStreet.value; saveState(); });

    coProvince.addEventListener('change', () => {
      cf.province = coProvince.value;
      cf.district = '';
      saveState();
      window.APP.render();
    });

    coDistrict.addEventListener('change', () => {
      cf.district = coDistrict.value;
      saveState();
    });

    main.querySelectorAll('[data-ship]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cf.shippingMethod = btn.getAttribute('data-ship');
        saveState();
        window.APP.render();
      });
    });

    main.querySelectorAll('[data-pay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cf.paymentMethod = btn.getAttribute('data-pay');
        saveState();
        window.APP.render();
      });
    });

    document.getElementById('placeOrderBtn').addEventListener('click', () => {
      if (!cf.name.trim() || !cf.phone.trim() || !cf.province || !cf.district || !cf.street.trim()) {
        window.APP_MODALS.openModal('checkout-error');
        return;
      }
      placeOrder();
      window.APP.updateHeaderBadge();
      window.APP_MODALS.openModal('checkout-success');
    });
  }

  function renderLogin(main) {
    const { state, saveState } = window.APP_STATE;
    const lf = state.loginForm;

    main.innerHTML = `
      <section class="login-section">
        <div class="page-header-block">
          <button type="button" class="login-brand" id="loginBrandHome">7Moutains</button>
          <h1 class="login-title">Chào mừng bạn trở lại</h1>
          <p class="page-subtitle-14">Đăng nhập để theo dõi đơn hàng và khám phá ưu đãi dành riêng cho bạn.</p>
        </div>

        <form class="card-surface" id="loginFormEl">
          <div style="display:flex;justify-content:flex-end;margin-bottom:-6px;">
            <button type="button" class="sample-fill-link" id="openSampleLoginBtn">Dùng tài khoản mẫu</button>
          </div>

          <div class="field-group">
            <label class="field-label" for="loginIdentity">Email hoặc số điện thoại</label>
            <div class="input-box">
              <input
                id="loginIdentity"
                type="text"
                class="input-control"
                placeholder="Nhập email hoặc số điện thoại"
                value="${esc(lf.identity)}"
              />
            </div>
          </div>

          <div class="field-group">
            <label class="field-label" for="loginPassword">Mật khẩu</label>
            <div class="input-box">
              <input
                id="loginPassword"
                type="${lf.showPassword ? 'text' : 'password'}"
                class="input-control"
                placeholder="Nhập mật khẩu"
                value="${esc(lf.password)}"
              />
              <button type="button" id="toggleLoginPassBtn" aria-label="Hiện hoặc ẩn mật khẩu">
                <img src="assets/3935421189cac6b4.svg" alt="" width="18" height="18" />
              </button>
            </div>
          </div>

          <div class="login-options-row">
            <button type="button" class="checkbox-btn" id="rememberMeBtn">
              <span class="checkbox-box ${state.rememberMe ? 'checked' : ''}">${state.rememberMe ? '✓' : ''}</span>
              <span>Ghi nhớ tôi</span>
            </button>
            <button type="button" class="accent-link-btn" id="forgotPassBtn">Quên mật khẩu?</button>
          </div>

          <button type="submit" class="btn btn-primary btn-full">Đăng nhập</button>

          <div class="divider"></div>

          <div class="auth-switch-row">
            <span>Chưa có tài khoản?</span>
            <button type="button" class="accent-link-btn" id="openRegisterBtn">Tạo tài khoản mới</button>
          </div>
        </form>

        <button type="button" class="inline-back-link" id="loginBackStoreBtn">
          <img src="assets/56923a7523a2b468.svg" alt="" width="15" height="15" />
          <span>Quay về cửa hàng</span>
        </button>
      </section>
    `;

    document.getElementById('loginBrandHome').addEventListener('click', () => window.APP.navigate('home'));
    document.getElementById('loginBackStoreBtn').addEventListener('click', () => window.APP.navigate('home'));
    document.getElementById('openSampleLoginBtn').addEventListener('click', () => window.APP_MODALS.openModal('sample-login'));
    document.getElementById('forgotPassBtn').addEventListener('click', () => window.APP_MODALS.openModal('forgot-password'));
    document.getElementById('openRegisterBtn').addEventListener('click', () => window.APP_MODALS.openModal('register'));

    const identityInput = document.getElementById('loginIdentity');
    const passwordInput = document.getElementById('loginPassword');

    identityInput.addEventListener('input', () => { lf.identity = identityInput.value; saveState(); });
    passwordInput.addEventListener('input', () => { lf.password = passwordInput.value; saveState(); });

    document.getElementById('toggleLoginPassBtn').addEventListener('click', () => {
      lf.showPassword = !lf.showPassword;
      saveState();
      window.APP.render();
    });

    document.getElementById('rememberMeBtn').addEventListener('click', () => {
      state.rememberMe = !state.rememberMe;
      saveState();
      window.APP.render();
    });

    document.getElementById('loginFormEl').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!identityInput.value.trim() || !passwordInput.value.trim()) {
        window.APP_MODALS.openModal('login-error');
        return;
      }
      state.isLoggedIn = true;
      saveState();
      window.APP.navigate('account');
    });
  }

  function renderAccount(main) {
    const { state, saveState, formatVND, getUserInitials } = window.APP_STATE;

    if (!state.isLoggedIn) {
      window.APP.navigate('login');
      return;
    }

    main.innerHTML = `
      <section class="page-section-lg">
        <div class="page-header-block">
          <div class="breadcrumb-row">
            <button type="button" class="breadcrumb-link" data-nav="home">Trang chủ</button>
            <img src="assets/551d4b524e750931.svg" alt="" width="12" height="12" />
            <span class="breadcrumb-current">Tài khoản</span>
          </div>
          <h1 class="page-title">Tài khoản của tôi</h1>
          <p class="page-subtitle">Quản lý thông tin cá nhân và theo dõi đơn hàng của bạn.</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card-surface" style="gap:14px;">
            <div class="profile-summary-row">
              <div class="avatar-circle">${esc(getUserInitials())}</div>
              <div>
                <p class="profile-name">${esc(state.user.name)}</p>
                <p class="profile-role">Thành viên 7Moutains</p>
              </div>
            </div>
            <div class="divider"></div>
            <div class="account-menu-list">
              <button type="button" class="account-menu-item active" id="menuProfileBtn">
                <span>Thông tin cá nhân</span>
                <img src="assets/1ce391653198b9e0.svg" alt="" width="15" height="15" />
              </button>
              <button type="button" class="account-menu-item" id="menuAddressBtn">
                <span>Địa chỉ giao hàng</span>
                <img src="assets/1ce391653198b9e0.svg" alt="" width="15" height="15" />
              </button>
              <button type="button" class="account-menu-item" id="menuOrdersBtn">
                <span>Đơn hàng của tôi</span>
                <img src="assets/1ce391653198b9e0.svg" alt="" width="15" height="15" />
              </button>
              <button type="button" class="account-menu-item" id="menuPasswordBtn">
                <span>Đổi mật khẩu</span>
                <img src="assets/1ce391653198b9e0.svg" alt="" width="15" height="15" />
              </button>
              <button type="button" class="account-menu-item danger" id="menuLogoutBtn">
                <span>Đăng xuất</span>
                <img src="assets/1ce391653198b9e0.svg" alt="" width="15" height="15" />
              </button>
            </div>
          </div>

          <div class="card-surface" id="accountProfileCard">
            <h2 class="card-title-20">Thông tin cá nhân</h2>
            <div class="field-group">
              <label class="field-label">Họ và tên</label>
              <div class="input-box"><span class="readonly-value">${esc(state.user.name)}</span></div>
            </div>
            <div class="field-group">
              <label class="field-label">Email</label>
              <div class="input-box"><span class="readonly-value">${esc(state.user.email)}</span></div>
            </div>
            <div class="field-group">
              <label class="field-label">Số điện thoại</label>
              <div class="input-box"><span class="readonly-value">${esc(state.user.phone)}</span></div>
            </div>
            <button type="button" class="btn btn-secondary btn-full" style="height:44px;" id="editProfileBtn">Chỉnh sửa thông tin</button>
          </div>

          <div class="card-surface" id="accountOrdersCard">
            <h2 class="card-title-19">Đơn hàng gần đây</h2>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${state.orders
                .map(
                  (order, idx) => `
                  <button type="button" class="order-card" data-order-idx="${idx}">
                    <div class="order-top-row">
                      <div>
                        <p class="order-code"> ${esc(order.code)}</p>
                        <p class="order-date">${esc(order.date)}</p>
                      </div>
                      <span class="status-chip status-${esc(order.statusKey)}">${esc(order.statusLabel)}</span>
                    </div>
                    <div class="order-bottom-row">
                      <span class="order-qty">${order.itemCount} sản phẩm</span>
                      <span class="order-total">${formatVND(order.total)}</span>
                    </div>
                  </button>
                `
                )
                .join('')}
            </div>
            <button type="button" class="btn btn-secondary btn-full" id="accountShopNowBtn">Mua sắm ngay</button>
          </div>
        </div>
      </section>
    `;

    main.querySelector('[data-nav="home"]').addEventListener('click', () => window.APP.navigate('home'));

    document.getElementById('menuProfileBtn').addEventListener('click', () => {
      document.getElementById('accountProfileCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.getElementById('menuAddressBtn').addEventListener('click', () => {
      window.APP_MODALS.openModal('shipping-address');
    });
    document.getElementById('menuOrdersBtn').addEventListener('click', () => {
      document.getElementById('accountOrdersCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.getElementById('menuPasswordBtn').addEventListener('click', () => {
      window.APP_MODALS.openModal('change-password');
    });
    document.getElementById('menuLogoutBtn').addEventListener('click', () => {
      state.isLoggedIn = false;
      saveState();
      window.APP.navigate('login');
    });

    document.getElementById('editProfileBtn').addEventListener('click', () => {
      window.APP_MODALS.openModal('edit-profile');
    });

    main.querySelectorAll('[data-order-idx]').forEach((card) => {
      card.addEventListener('click', () => {
        window.APP_MODALS.openModal('order-detail', { index: Number(card.getAttribute('data-order-idx')) });
      });
    });

    document.getElementById('accountShopNowBtn').addEventListener('click', () => {
      window.APP.goToCatalog('Tất cả danh mục');
    });
  }

  window.APP_PAGES = {
    home: renderHome,
    products: renderProducts,
    detail: renderDetail,
    cart: renderCart,
    checkout: renderCheckout,
    login: renderLogin,
    account: renderAccount
  };
})();
