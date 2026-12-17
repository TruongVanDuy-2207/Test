(function () {
  const backdrop = document.getElementById('modalBackdrop');
  const container = document.getElementById('modalContainer');

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function closeModal() {
    backdrop.classList.add('hidden');
    container.innerHTML = '';
    document.body.style.overflow = '';
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) {
      closeModal();
    }
  });

  function openModal(type, payload) {
    const { state, saveState, formatVND, getProductById, getCartItemsWithDetails, getTotals, applyCoupon } =
      window.APP_STATE;

    let html = '';

    if (type === 'search') {
      html = `
        <div class="modal-card modal-card-24">
          <div class="modal-header">
            <h2 class="modal-title-bold">Tìm kiếm sản phẩm</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/89783f1203e957b5.svg" alt="" width="21" height="21" />
            </button>
          </div>
          <form id="searchModalForm" class="field-group">
            <div class="input-box">
              <img src="assets/5ed0776b319b569c.svg" alt="" width="20" height="20" />
              <input
                type="search"
                id="searchModalInput"
                class="input-control"
                placeholder="Bạn muốn tìm gì?"
                value="${esc(state.catalogFilter.searchQuery)}"
                autocomplete="off"
              />
            </div>
          </form>
          <p class="field-label">Gợi ý cho bạn</p>
          <div class="keyword-chips">
            <button type="button" class="keyword-chip" data-search-chip="Áo thun">Áo thun</button>
            <button type="button" class="keyword-chip" data-search-chip="Quần jeans">Quần jeans</button>
            <button type="button" class="keyword-chip" data-search-chip="Áo khoác">Áo khoác</button>
          </div>
          <button type="button" class="btn btn-primary-md btn-full" id="searchViewAllBtn">
            Xem tất cả sản phẩm
          </button>
        </div>
      `;
    } else if (type === 'filter') {
      const cats = ['Tất cả danh mục', 'Áo thun', 'Áo sơ mi', 'Quần dài', 'Áo khoác'];
      const prices = [
        { id: 'under250', label: 'Dưới 250.000đ' },
        { id: '250to400', label: '250.000đ – 400.000đ' },
        { id: 'over400', label: 'Trên 400.000đ' }
      ];
      html = `
        <div class="modal-card modal-card-24">
          <h2 class="modal-title-bold">Bộ lọc sản phẩm</h2>
          <p class="modal-desc">Chọn danh mục để lọc kết quả.</p>
          ${cats
            .map(
              (c) => `
              <button type="button" class="btn btn-secondary-md ${
                state.catalogFilter.category === c ? 'btn-active-filter' : ''
              }" data-filter-cat="${esc(c)}">${esc(c)}</button>
            `
            )
            .join('')}
          <p class="field-label" style="margin-top:2px;">Khoảng giá</p>
          ${prices
            .map(
              (pr) => `
              <button type="button" class="btn btn-secondary-md ${
                state.catalogFilter.priceRange === pr.id ? 'btn-active-filter' : ''
              }" data-filter-price="${pr.id}">${esc(pr.label)}</button>
            `
            )
            .join('')}
          <button type="button" class="btn btn-secondary-md" data-close-modal>Đóng</button>
        </div>
      `;
    } else if (type === 'sort') {
      const opts = [
        { id: 'newest', label: 'Mới nhất' },
        { id: 'price-asc', label: 'Giá: thấp đến cao' },
        { id: 'price-desc', label: 'Giá: cao đến thấp' }
      ];
      html = `
        <div class="modal-card modal-card-24">
          <h2 class="modal-title-bold" style="font-size:21px;">Sắp xếp sản phẩm</h2>
          ${opts
            .map(
              (o) => `
              <button type="button" class="btn btn-secondary-md ${
                state.catalogFilter.sortBy === o.id ? 'btn-active-filter' : ''
              }" data-sort-by="${o.id}">${esc(o.label)}</button>
            `
            )
            .join('')}
          <button type="button" class="btn btn-secondary-md" data-close-modal>Đóng</button>
        </div>
      `;
    } else if (type === 'size-guide') {
      html = `
        <div class="modal-card modal-card-24">
          <h2 class="modal-title-bold" style="font-size:21px;">Hướng dẫn chọn kích thước</h2>
          <p class="modal-desc" style="font-size:13px;">Số đo tham khảo theo chiều cao và cân nặng.</p>
          <div class="size-guide-list">
            <p>S &nbsp;&nbsp;·&nbsp;&nbsp; 150–160 cm &nbsp;&nbsp;·&nbsp;&nbsp; 42–51 kg</p>
            <p>M &nbsp;&nbsp;·&nbsp;&nbsp; 160–170 cm &nbsp;&nbsp;·&nbsp;&nbsp; 52–61 kg</p>
            <p>L &nbsp;&nbsp;·&nbsp;&nbsp; 168–178 cm &nbsp;&nbsp;·&nbsp;&nbsp; 62–72 kg</p>
            <p>XL &nbsp;·&nbsp;&nbsp; 175–185 cm &nbsp;&nbsp;·&nbsp;&nbsp; 73–85 kg</p>
          </div>
          <button type="button" class="btn btn-secondary-md" data-close-modal>Đóng</button>
        </div>
      `;
    } else if (type === 'added-to-cart') {
      const productName = payload && payload.productName ? payload.productName : 'Áo thun Basic Oversize';
      html = `
        <div class="modal-card modal-card-24">
          <p style="font-size:12px;font-weight:700;color:var(--status-verified-fg);">✓ &nbsp;ĐÃ THÊM VÀO GIỎ</p>
          <h2 class="modal-title-bold">Đã thêm sản phẩm vào giỏ hàng</h2>
          <p class="modal-desc">${esc(productName)} đã sẵn sàng trong giỏ hàng.</p>
          <button type="button" class="btn btn-primary-md" id="modalGoCartBtn">Xem giỏ hàng</button>
          <button type="button" class="btn btn-secondary-md" data-close-modal>Tiếp tục xem</button>
        </div>
      `;
    } else if (type === 'quick-view') {
      const product = getProductById(payload.productId);
      html = `
        <div class="modal-card modal-card-24">
          <p class="eyebrow">XEM NHANH</p>
          <div class="quick-view-img">
            <img src="${esc(product.images[0])}" alt="${esc(product.name)}" />
          </div>
          <h2 class="modal-title-bold" style="font-size:23px;">${esc(product.name)}</h2>
          <p style="font-size:17px;font-weight:700;">${formatVND(product.price)}</p>
          <div style="display:flex;gap:8px;width:100%;">
            <button type="button" class="btn btn-primary-md" style="flex:1;" id="quickViewDetailBtn">Xem chi tiết</button>
            <button type="button" class="btn btn-secondary-md" data-close-modal>Tiếp tục xem</button>
          </div>
        </div>
      `;
    } else if (type === 'coupon') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Mã giảm giá</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Thử mã 7MOUTAINS để giảm 30.000đ cho đơn hàng.</p>
          <div class="input-box">
            <input type="text" id="modalCouponInput" class="input-control" value="7MOUTAINS" placeholder="Nhập mã ưu đãi" />
          </div>
          <p id="modalCouponError" class="modal-error-text hidden"></p>
          <button type="button" class="btn btn-primary btn-full" id="modalApplyCouponBtn">Áp dụng mã 7MOUTAINS</button>
        </div>
      `;
    } else if (type === 'order-summary') {
      const items = getCartItemsWithDetails();
      const totals = getTotals(true);
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Đơn hàng của bạn</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          ${items
            .map(
              (item) => `
            <div class="modal-item-row">
              <div class="modal-item-thumb">
                <img src="${esc(item.product.images[0])}" alt="${esc(item.product.name)}" />
              </div>
              <div class="modal-item-meta">
                <p class="modal-item-name">${esc(item.product.name)}</p>
                <p class="modal-item-sub">${esc(item.color)} · ${esc(item.size)} · SL: ${item.qty}</p>
              </div>
              <p class="modal-item-price">${formatVND(item.lineTotal)}</p>
            </div>
          `
            )
            .join('')}
          <div class="divider"></div>
          <div class="summary-row"><span>Tạm tính</span><strong>${formatVND(totals.subtotal)}</strong></div>
          <div class="summary-row"><span>Phí vận chuyển</span><strong>${formatVND(totals.shipping)}</strong></div>
          ${
            totals.discount > 0
              ? `<div class="summary-row"><span>Giảm giá</span><strong>-${formatVND(totals.discount)}</strong></div>`
              : ''
          }
          <div class="summary-total-row">
            <span class="summary-total-label">Tổng thanh toán</span>
            <span class="summary-total-value">${formatVND(totals.total)}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-full" data-close-modal>Tiếp tục thanh toán</button>
        </div>
      `;
    } else if (type === 'sample-checkout') {
      const s = window.APP_DATA.sampleUser;
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Thông tin người nhận</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Xác nhận thông tin mẫu để thử quy trình đặt hàng.</p>
          <div class="modal-sample-box">
            <p class="profile-name">${esc(s.name)}</p>
            <p class="page-subtitle">${esc(s.phone)} · ${esc(s.email)}</p>
            <p class="page-subtitle">${esc(s.fullAddress)}</p>
          </div>
          <button type="button" class="btn btn-primary btn-full" id="useSampleCheckoutBtn">Dùng thông tin này</button>
        </div>
      `;
    } else if (type === 'checkout-error') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Thiếu thông tin nhận hàng</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Vui lòng nhập họ tên, số điện thoại và địa chỉ nhận hàng trước khi đặt hàng.</p>
          <button type="button" class="btn btn-primary btn-full" id="fillMissingCheckoutBtn">Bổ sung thông tin</button>
        </div>
      `;
    } else if (type === 'checkout-success') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Đặt hàng thành công!</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <div class="circle-icon-42 circle-icon-green">
            <img src="assets/905ed98cd28a95f8.svg" alt="" width="20" height="20" />
          </div>
          <p class="modal-desc">Cảm ơn bạn đã mua sắm tại 7Moutains. Đơn hàng của bạn đang chờ xác nhận.</p>
          <div><span class="status-chip status-pending">Chờ xác nhận</span></div>
          <button type="button" class="btn btn-primary btn-full" id="successViewOrdersBtn">Xem đơn hàng</button>
          <button type="button" class="btn btn-secondary btn-full" id="successHomeBtn">Tiếp tục mua sắm</button>
        </div>
      `;
    } else if (type === 'sample-login') {
      const s = window.APP_DATA.sampleUser;
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Thông tin đăng nhập</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Dùng tài khoản mẫu để thử luồng đăng nhập.</p>
          <div class="field-group">
            <label class="field-label">Email</label>
            <div class="input-box"><span class="readonly-value">${esc(s.email)}</span></div>
          </div>
          <div class="field-group">
            <label class="field-label">Mật khẩu</label>
            <div class="input-box"><span class="readonly-value">••••••••</span></div>
          </div>
          <button type="button" class="btn btn-primary btn-full" id="fillSampleLoginBtn">Điền thông tin mẫu</button>
        </div>
      `;
    } else if (type === 'login-error') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Kiểm tra thông tin đăng nhập</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Vui lòng nhập email hoặc số điện thoại và mật khẩu.</p>
          <p class="modal-error-text">Email, số điện thoại hoặc mật khẩu không được để trống.</p>
          <button type="button" class="btn btn-primary btn-full" id="retryLoginBtn">Nhập thông tin</button>
        </div>
      `;
    } else if (type === 'register') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Tạo tài khoản mới</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Đăng ký để lưu địa chỉ và theo dõi đơn hàng.</p>
          <div class="field-group">
            <label class="field-label" for="regName">Họ và tên</label>
            <div class="input-box"><input id="regName" type="text" class="input-control" placeholder="Nhập họ và tên" /></div>
          </div>
          <div class="field-group">
            <label class="field-label" for="regEmail">Email</label>
            <div class="input-box"><input id="regEmail" type="email" class="input-control" placeholder="Nhập email" /></div>
          </div>
          <div class="field-group">
            <label class="field-label" for="regPhone">Số điện thoại</label>
            <div class="input-box"><input id="regPhone" type="tel" class="input-control" placeholder="Nhập số điện thoại" /></div>
          </div>
          <div class="field-group">
            <label class="field-label" for="regPass">Mật khẩu</label>
            <div class="input-box"><input id="regPass" type="password" class="input-control" placeholder="Tối thiểu 8 ký tự" /></div>
          </div>
          <div class="field-group">
            <label class="field-label" for="regPassConfirm">Xác nhận mật khẩu</label>
            <div class="input-box"><input id="regPassConfirm" type="password" class="input-control" placeholder="Nhập lại mật khẩu" /></div>
          </div>
          <button type="button" class="btn btn-secondary btn-full" style="height:42px;" id="fillSampleRegisterBtn">Điền thông tin mẫu</button>
          <button type="button" class="btn btn-primary btn-full" id="submitRegisterBtn">Tạo tài khoản</button>
        </div>
      `;
    } else if (type === 'register-error') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Thiếu thông tin đăng ký</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">${esc(
            (payload && payload.message) || 'Hãy điền đủ họ tên, email, số điện thoại và xác nhận mật khẩu.'
          )}</p>
          <button type="button" class="btn btn-secondary btn-full" id="backToRegisterBtn">Quay lại biểu mẫu</button>
        </div>
      `;
    } else if (type === 'forgot-password') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Quên mật khẩu?</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Nhập email đã đăng ký để nhận hướng dẫn đặt lại mật khẩu.</p>
          <div class="field-group">
            <label class="field-label" for="forgotEmailInput">Email</label>
            <div class="input-box">
              <input id="forgotEmailInput" type="email" class="input-control" placeholder="Nhập email đã đăng ký" value="${esc(
                state.loginForm.identity && state.loginForm.identity.includes('@')
                  ? state.loginForm.identity
                  : ''
              )}" />
            </div>
          </div>
          <p id="forgotEmailError" class="modal-error-text hidden">Vui lòng nhập email hợp lệ.</p>
          <button type="button" class="btn btn-primary btn-full" id="submitForgotBtn">Gửi hướng dẫn</button>
        </div>
      `;
    } else if (type === 'forgot-sent') {
      const targetEmail = (payload && payload.email) || state.user.email;
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Kiểm tra email của bạn</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <div class="circle-icon-42 circle-icon-green">
            <img src="assets/905ed98cd28a95f8.svg" alt="" width="20" height="20" />
          </div>
          <p class="modal-desc">Hướng dẫn đặt lại mật khẩu đã được gửi đến ${esc(targetEmail)}.</p>
          <button type="button" class="btn btn-primary btn-full" data-close-modal>Quay lại đăng nhập</button>
        </div>
      `;
    } else if (type === 'edit-profile') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Chỉnh sửa thông tin</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Cập nhật thông tin cá nhân của bạn bên dưới.</p>
          <div class="field-group">
            <label class="field-label" for="editProfileName">Họ và tên</label>
            <div class="input-box"><input id="editProfileName" type="text" class="input-control" value="${esc(state.user.name)}" /></div>
          </div>
          <div class="field-group">
            <label class="field-label">Email</label>
            <div class="input-box"><span class="readonly-value">${esc(state.user.email)}</span></div>
          </div>
          <div class="field-group">
            <label class="field-label" for="editProfilePhone">Số điện thoại</label>
            <div class="input-box"><input id="editProfilePhone" type="tel" class="input-control" value="${esc(state.user.phone)}" /></div>
          </div>
          <button type="button" class="btn btn-primary btn-full" id="saveProfileBtn">Lưu thay đổi</button>
        </div>
      `;
    } else if (type === 'profile-saved') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Đã lưu thay đổi</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <div class="circle-icon-42 circle-icon-green">
            <img src="assets/905ed98cd28a95f8.svg" alt="" width="20" height="20" />
          </div>
          <p class="modal-desc">Thông tin cá nhân của bạn đã được cập nhật.</p>
          <button type="button" class="btn btn-primary btn-full" data-close-modal>Đóng</button>
        </div>
      `;
    } else if (type === 'shipping-address') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Địa chỉ giao hàng</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Địa chỉ mặc định cho các đơn mua sắm của bạn.</p>
          <div class="modal-sample-box">
            <div><span class="status-chip status-pending">Mặc định</span></div>
            <p class="profile-name" style="font-size:14px;">${esc(state.user.name)}</p>
            <p class="modal-desc">${esc(state.user.address)}</p>
          </div>
          <button type="button" class="btn btn-secondary btn-full" id="openEditAddressBtn">Chỉnh sửa địa chỉ</button>
        </div>
      `;
    } else if (type === 'edit-address') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Cập nhật địa chỉ</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Nhập địa chỉ giao hàng mới của bạn.</p>
          <div class="field-group">
            <label class="field-label" for="editAddressInput">Địa chỉ mới</label>
            <div class="input-box"><input id="editAddressInput" type="text" class="input-control" value="${esc(state.user.address)}" /></div>
          </div>
          <button type="button" class="btn btn-primary btn-full" id="saveAddressBtn">Lưu địa chỉ</button>
        </div>
      `;
    } else if (type === 'change-password') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Đổi mật khẩu</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">Dùng ít nhất 8 ký tự để bảo vệ tài khoản.</p>
          <div class="field-group">
            <label class="field-label" for="cpCurrent">Mật khẩu hiện tại</label>
            <div class="input-box"><input id="cpCurrent" type="password" class="input-control" placeholder="Nhập mật khẩu" /></div>
          </div>
          <div class="field-group">
            <label class="field-label" for="cpNew">Mật khẩu mới</label>
            <div class="input-box"><input id="cpNew" type="password" class="input-control" placeholder="Nhập mật khẩu" /></div>
          </div>
          <div class="field-group">
            <label class="field-label" for="cpConfirm">Xác nhận mật khẩu mới</label>
            <div class="input-box"><input id="cpConfirm" type="password" class="input-control" placeholder="Nhập mật khẩu" /></div>
          </div>
          <p id="cpError" class="modal-error-text hidden"></p>
          <button type="button" class="btn btn-primary btn-full" id="savePasswordBtn">Đổi mật khẩu</button>
        </div>
      `;
    } else if (type === 'password-saved') {
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Đã đổi mật khẩu</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <div class="circle-icon-42 circle-icon-green">
            <img src="assets/905ed98cd28a95f8.svg" alt="" width="20" height="20" />
          </div>
          <p class="modal-desc">Mật khẩu của bạn đã được cập nhật.</p>
          <button type="button" class="btn btn-primary btn-full" data-close-modal>Đóng</button>
        </div>
      `;
    } else if (type === 'order-detail') {
      const order = state.orders[payload.index];
      if (!order) return;
      const product = getProductById(order.productId);
      const isPending = order.statusKey === 'pending';
      html = `
        <div class="modal-card">
          <div class="modal-header">
            <h2 class="modal-title">Đơn hàng ${esc(order.code)}</h2>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Đóng">
              <img src="assets/a69a6f5ac1785ee6.svg" alt="" width="19" height="19" />
            </button>
          </div>
          <p class="modal-desc">${esc(order.description)}</p>
          <div><span class="status-chip status-${esc(order.statusKey)}">${esc(order.statusLabel)}</span></div>
          <div class="summary-row"><span>Ngày đặt</span><strong>${esc(order.date)}</strong></div>
          <div class="divider"></div>
          <p style="font-size:14px;font-weight:600;color:var(--mau-chu-dao);">${esc(order.itemsSummary)}</p>
          <div class="summary-total-row">
            <span class="summary-total-label">Tổng thanh toán</span>
            <span class="summary-total-value">${formatVND(order.total)}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-full" id="orderDetailShopBtn">Mua sắm ngay</button>
          ${
            isPending
              ? `<button type="button" class="btn btn-primary btn-full" id="orderDetailProductBtn">Xem ${esc(product.name.toLowerCase())}</button>`
              : `<button type="button" class="btn btn-primary btn-full" data-close-modal>Đóng</button>`
          }
        </div>
      `;
    }

    container.innerHTML = html;
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    container.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeModal);
    });

    bindModalActions(type, payload);
  }

  function bindModalActions(type, payload) {
    const { state, saveState, applyCoupon } = window.APP_STATE;

    if (type === 'search') {
      const form = document.getElementById('searchModalForm');
      const input = document.getElementById('searchModalInput');
      if (input) setTimeout(() => input.focus(), 40);

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.catalogFilter.searchQuery = input.value.trim();
        state.catalogFilter.category = 'Tất cả danh mục';
        saveState();
        closeModal();
        window.APP.navigate('products');
      });

      container.querySelectorAll('[data-search-chip]').forEach((chip) => {
        chip.addEventListener('click', () => {
          const kw = chip.getAttribute('data-search-chip');
          state.catalogFilter.searchQuery = '';
          state.catalogFilter.priceRange = 'all';
          if (kw === 'Quần jeans') {
            state.catalogFilter.category = 'Quần dài';
          } else {
            state.catalogFilter.category = kw;
          }
          saveState();
          closeModal();
          window.APP.navigate('products');
        });
      });

      document.getElementById('searchViewAllBtn').addEventListener('click', () => {
        state.catalogFilter.category = 'Tất cả danh mục';
        state.catalogFilter.priceRange = 'all';
        state.catalogFilter.searchQuery = '';
        saveState();
        closeModal();
        window.APP.navigate('products');
      });
    } else if (type === 'filter') {
      container.querySelectorAll('[data-filter-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.catalogFilter.category = btn.getAttribute('data-filter-cat');
          saveState();
          closeModal();
          window.APP.render();
        });
      });
      container.querySelectorAll('[data-filter-price]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pr = btn.getAttribute('data-filter-price');
          state.catalogFilter.priceRange = state.catalogFilter.priceRange === pr ? 'all' : pr;
          saveState();
          closeModal();
          window.APP.render();
        });
      });
    } else if (type === 'sort') {
      container.querySelectorAll('[data-sort-by]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.catalogFilter.sortBy = btn.getAttribute('data-sort-by');
          saveState();
          closeModal();
          window.APP.render();
        });
      });
    } else if (type === 'added-to-cart') {
      document.getElementById('modalGoCartBtn').addEventListener('click', () => {
        closeModal();
        window.APP.navigate('cart');
      });
    } else if (type === 'quick-view') {
      document.getElementById('quickViewDetailBtn').addEventListener('click', () => {
        closeModal();
        window.APP.openProductDetail(payload.productId);
      });
    } else if (type === 'coupon') {
      const btn = document.getElementById('modalApplyCouponBtn');
      const input = document.getElementById('modalCouponInput');
      const err = document.getElementById('modalCouponError');
      btn.addEventListener('click', () => {
        const res = applyCoupon(input.value);
        if (!res.ok) {
          err.textContent = res.message;
          err.classList.remove('hidden');
          return;
        }
        closeModal();
        window.APP.render();
      });
    } else if (type === 'sample-checkout') {
      document.getElementById('useSampleCheckoutBtn').addEventListener('click', () => {
        const s = window.APP_DATA.sampleUser;
        state.checkoutForm.name = s.name;
        state.checkoutForm.phone = s.phone;
        state.checkoutForm.email = s.email;
        state.checkoutForm.province = s.province;
        state.checkoutForm.district = s.district;
        state.checkoutForm.street = s.street;
        saveState();
        closeModal();
        window.APP.render();
      });
    } else if (type === 'checkout-error') {
      document.getElementById('fillMissingCheckoutBtn').addEventListener('click', () => {
        closeModal();
        const nameInput = document.getElementById('coName');
        if (nameInput) nameInput.focus();
      });
    } else if (type === 'checkout-success') {
      document.getElementById('successViewOrdersBtn').addEventListener('click', () => {
        state.isLoggedIn = true;
        saveState();
        closeModal();
        window.APP.navigate('account');
      });
      document.getElementById('successHomeBtn').addEventListener('click', () => {
        closeModal();
        window.APP.navigate('home');
      });
    } else if (type === 'sample-login') {
      document.getElementById('fillSampleLoginBtn').addEventListener('click', () => {
        const s = window.APP_DATA.sampleUser;
        state.loginForm.identity = s.email;
        state.loginForm.password = s.password;
        saveState();
        closeModal();
        window.APP.render();
      });
    } else if (type === 'login-error') {
      document.getElementById('retryLoginBtn').addEventListener('click', () => {
        openModal('sample-login');
      });
    } else if (type === 'register') {
      document.getElementById('fillSampleRegisterBtn').addEventListener('click', () => {
        const s = window.APP_DATA.sampleUser;
        document.getElementById('regName').value = s.name;
        document.getElementById('regEmail').value = s.email;
        document.getElementById('regPhone').value = s.phone;
        document.getElementById('regPass').value = s.password;
        document.getElementById('regPassConfirm').value = s.password;
      });
      document.getElementById('submitRegisterBtn').addEventListener('click', () => {
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const phone = document.getElementById('regPhone').value.trim();
        const pass = document.getElementById('regPass').value;
        const confirm = document.getElementById('regPassConfirm').value;

        if (!name || !email || !phone || !pass || !confirm) {
          openModal('register-error');
          return;
        }
        if (pass.length < 8) {
          openModal('register-error', { message: 'Mật khẩu cần tối thiểu 8 ký tự.' });
          return;
        }
        if (pass !== confirm) {
          openModal('register-error', { message: 'Mật khẩu xác nhận không khớp.' });
          return;
        }

        state.user.name = name;
        state.user.email = email;
        state.user.phone = phone;
        state.user.password = pass;
        state.isLoggedIn = true;
        saveState();
        closeModal();
        window.APP.navigate('account');
      });
    } else if (type === 'register-error') {
      document.getElementById('backToRegisterBtn').addEventListener('click', () => {
        openModal('register');
      });
    } else if (type === 'forgot-password') {
      document.getElementById('submitForgotBtn').addEventListener('click', () => {
        const email = document.getElementById('forgotEmailInput').value.trim();
        const err = document.getElementById('forgotEmailError');
        if (!email || !email.includes('@')) {
          err.classList.remove('hidden');
          return;
        }
        openModal('forgot-sent', { email });
      });
    } else if (type === 'edit-profile') {
      document.getElementById('saveProfileBtn').addEventListener('click', () => {
        const newName = document.getElementById('editProfileName').value.trim();
        const newPhone = document.getElementById('editProfilePhone').value.trim();
        if (newName) state.user.name = newName;
        if (newPhone) state.user.phone = newPhone;
        saveState();
        window.APP.render();
        openModal('profile-saved');
      });
    } else if (type === 'shipping-address') {
      document.getElementById('openEditAddressBtn').addEventListener('click', () => {
        openModal('edit-address');
      });
    } else if (type === 'edit-address') {
      document.getElementById('saveAddressBtn').addEventListener('click', () => {
        const val = document.getElementById('editAddressInput').value.trim();
        if (val) {
          state.user.address = val;
          saveState();
        }
        openModal('shipping-address');
      });
    } else if (type === 'change-password') {
      document.getElementById('savePasswordBtn').addEventListener('click', () => {
        const cur = document.getElementById('cpCurrent').value;
        const next = document.getElementById('cpNew').value;
        const conf = document.getElementById('cpConfirm').value;
        const err = document.getElementById('cpError');
        if (!cur || !next || !conf) {
          err.textContent = 'Vui lòng điền đầy đủ thông tin mật khẩu.';
          err.classList.remove('hidden');
          return;
        }
        if (next.length < 8) {
          err.textContent = 'Mật khẩu mới phải có ít nhất 8 ký tự.';
          err.classList.remove('hidden');
          return;
        }
        if (next !== conf) {
          err.textContent = 'Xác nhận mật khẩu mới chưa khớp.';
          err.classList.remove('hidden');
          return;
        }
        state.user.password = next;
        saveState();
        openModal('password-saved');
      });
    } else if (type === 'order-detail') {
      const order = state.orders[payload.index];
      document.getElementById('orderDetailShopBtn').addEventListener('click', () => {
        closeModal();
        window.APP.navigate('products');
      });
      const prodBtn = document.getElementById('orderDetailProductBtn');
      if (prodBtn && order) {
        prodBtn.addEventListener('click', () => {
          closeModal();
          window.APP.openProductDetail(order.productId);
        });
      }
    }
  }

  window.APP_MODALS = {
    openModal,
    closeModal
  };
})();
