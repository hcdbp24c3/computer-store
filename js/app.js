// ApexByte Tech Store Core Application Logic - Optimized Multi-View Version

document.addEventListener('DOMContentLoaded', () => {
  // --- APPLICATION STATE ---
  let cart = [];
  let activeCategoryFilter = 'all';
  let activeSearchQuery = '';
  let activeSortOption = 'featured';
  let customPcIdCounter = 1000; // Counter for custom PC build IDs
  let currentDetailQty = 1; // Current quantity for product details view
  let triggerStarfieldWarp = null; // Decoupled trigger for warp effect
  let currentPage = 1; // Current page for catalog pagination
  const productsPerPage = 8; // Number of products displayed per page

  // Caching variables for high-performance Scrollspy (prevents Layout Thrashing scroll lag)
  let cachedScrollspyItems = [];
  let cachedDropdownTrigger = null;
  let cachedHomeSection = null;
  let cachedCatalogSection = null;
  let cachedWidgetsSection = null;

  // --- DOM SELECTORS ---
  // Views
  const landingView = document.getElementById('landing-view');
  const storeView = document.getElementById('store-view');
  const checkoutView = document.getElementById('checkout-view');

  // Header and Navigation
  const header = document.getElementById('main-header');
  const navMenu = document.getElementById('nav-menu');
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const headerSearchInput = document.getElementById('header-search-input');
  
  // Cart selectors
  const openCartBtn = document.getElementById('open-cart-btn');
  const closeCartDrawer = document.getElementById('close-cart-drawer');
  const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
  const cartDrawer = document.getElementById('cart-drawer-container');
  const cartItemsWrapper = document.getElementById('cart-items-wrapper');
  const cartSubtotalText = document.getElementById('cart-subtotal');
  const cartBadgeCount = document.getElementById('cart-badge-count');
  const checkoutBtn = document.getElementById('checkout-btn');

  // Auth modal selectors
  const openAuthBtn = document.getElementById('open-auth-btn');
  const closeAuthModal = document.getElementById('close-auth-modal');
  const authModalOverlay = document.getElementById('auth-modal-overlay');
  const tabLoginBtn = document.getElementById('tab-login-btn');
  const tabRegisterBtn = document.getElementById('tab-register-btn');
  const loginFormPane = document.getElementById('login-form-pane');
  const registerFormPane = document.getElementById('register-form-pane');
  const submitLoginBtn = document.getElementById('submit-login-btn');
  const submitRegisterBtn = document.getElementById('submit-register-btn');

  // Products selectors
  const productsGrid = document.getElementById('products-grid-container');
  const catalogTabFilters = document.getElementById('catalog-tab-filters');
  const catalogSearch = document.getElementById('catalog-search');
  const sortSelect = document.getElementById('sort-select');

  // PC Builder Selectors
  const cpuSelect = document.getElementById('cpu-select');
  const gpuSelect = document.getElementById('gpu-select');
  const ramSelect = document.getElementById('ram-select');
  const psuSelect = document.getElementById('psu-select');
  const ssdSelect = document.getElementById('ssd-select');
  const builderTotalText = document.getElementById('builder-total');
  const addCustomPcBtn = document.getElementById('add-custom-pc-btn');
  const caseGlowIndicator = document.getElementById('case-glow-indicator');
  const visualCpu = document.getElementById('visual-cpu');
  const visualGpu = document.getElementById('visual-gpu');
  const visualRam = document.getElementById('visual-ram');

  // Countdown Sale Selectors
  const tHours = document.getElementById('t-hours');
  const tMins = document.getElementById('t-mins');
  const tSecs = document.getElementById('t-secs');
  const buyFlashDealBtn = document.getElementById('buy-flash-deal-btn');
  const remainingStockText = document.getElementById('remaining-stock-text');
  const stockProgressBar = document.getElementById('stock-progress-bar');

  // Chatbot Selectors
  const chatTriggerBtn = document.getElementById('chat-trigger-btn');
  const chatBoxContainer = document.getElementById('chat-box-container');
  const chatInputField = document.getElementById('chat-input-field');
  const chatSendBtn = document.getElementById('chat-send-btn');
  const chatMessagesBox = document.getElementById('chat-messages-box');

  // Newsletter Selector
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');

  // Toast Container
  const toastContainer = document.getElementById('toast-notifications-container');

  // Checkout View Elements
  const chkItemsList = document.getElementById('checkout-items-list');
  const chkSubtotal = document.getElementById('chk-subtotal');
  const chkTotal = document.getElementById('chk-total');
  const payCodLabel = document.getElementById('pay-cod-label');
  const payBankLabel = document.getElementById('pay-bank-label');
  const qrPaymentArea = document.getElementById('qr-payment-area');
  const qrBankAmount = document.getElementById('qr-bank-amount');
  const qrBankCode = document.getElementById('qr-bank-code');
  const placeOrderBtn = document.getElementById('place-order-btn');
  const checkoutFormGrid = document.getElementById('checkout-form-grid');
  const checkoutSuccessPane = document.getElementById('checkout-success-pane');
  const checkoutShippingForm = document.getElementById('checkout-shipping-form');

  // Checkout Receipt Elements
  const receiptOrderId = document.getElementById('receipt-order-id');
  const receiptFullname = document.getElementById('receipt-fullname');
  const receiptPhone = document.getElementById('receipt-phone');
  const receiptAddress = document.getElementById('receipt-address');
  const receiptPayment = document.getElementById('receipt-payment');
  const receiptTotal = document.getElementById('receipt-total');

  // --- INITIALIZE SITE ---
  initApp();

  function initApp() {
    renderProducts();
    updatePCBuilderPrice();
    startFlashSaleCountdown();
    setupEventListeners();
    initLanderStarfield();
    applyPremiumTiltEffect();
    cacheScrollspyElements();
  }

  function cacheScrollspyElements() {
    cachedScrollspyItems = Array.from(document.querySelectorAll('.nav-item, .dropdown-item'));
    cachedDropdownTrigger = document.querySelector('.dropdown-trigger');
    cachedHomeSection = document.getElementById('home');
    cachedCatalogSection = document.getElementById('products-catalog');
    cachedWidgetsSection = document.getElementById('widgets-section');
  }


  // --- DEBOUNCE PERFORMANCE OPTIMIZATION UTILITY ---
  // Prevents lag on search inputs by delaying execution until typing stops
  function debounce(func, delay) {
    let timeout;
    return function(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), delay);
    };
  }


  // --- VIEW ROUTING / STATE SWITCHER ---
  function switchView(viewName, param) {
    // Hide all view panes
    landingView.classList.remove('active');
    landingView.style.display = 'none';
    storeView.classList.remove('active');
    storeView.style.display = 'none';
    checkoutView.classList.remove('active');
    checkoutView.style.display = 'none';
    
    const detailsView = document.getElementById('product-details-view');
    if (detailsView) {
      detailsView.classList.remove('active');
      detailsView.style.display = 'none';
    }

    // Show selected view pane
    if (viewName === 'landing') {
      landingView.style.display = 'flex';
      setTimeout(() => landingView.classList.add('active'), 50);
    } else if (viewName === 'store') {
      storeView.style.display = 'block';
      setTimeout(() => storeView.classList.add('active'), 50);
    } else if (viewName === 'checkout') {
      checkoutView.style.display = 'block';
      setTimeout(() => checkoutView.classList.add('active'), 50);
      initiateCheckoutView();
    } else if (viewName === 'details') {
      detailsView.style.display = 'block';
      setTimeout(() => detailsView.classList.add('active'), 50);
      initiateProductDetailsView(param);
    }

    // Scroll to top
    window.scrollTo({ top: 0 });
  }


  // --- EVENT LISTENERS REGISTRATION ---
  function setupEventListeners() {
    // Landing Portal button transition to store with premium cinematic warp
    document.getElementById('enter-store-btn').addEventListener('click', () => {
      // Trigger canvas warp speed effect
      if (triggerStarfieldWarp) triggerStarfieldWarp();

      // 1. Add warp exit animation to lander
      landingView.classList.add('warp-exit');
      
      // 2. Wait for lander warp animation to finish (800ms)
      setTimeout(() => {
        switchView('store');
        landingView.classList.remove('warp-exit'); // Clean reset
        
        // 3. Play store cinematic entering scale blur animation
        storeView.classList.add('cinematic-enter');
        
        // 4. Remove class after animation finishes (1000ms)
        setTimeout(() => {
          storeView.classList.remove('cinematic-enter');
        }, 1000);
        
        showToast("Khởi tạo hệ thống thành công! Chào mừng tới ApexByte.", "success");
      }, 800);
    });

    // Logo home page links
    document.getElementById('header-logo-home').addEventListener('click', (e) => {
      e.preventDefault();
      switchView('store');
      document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('checkout-logo-back').addEventListener('click', (e) => {
      e.preventDefault();
      switchView('store');
    });

    // Checkout navigation buttons
    document.getElementById('back-to-store-btn-top').addEventListener('click', () => switchView('store'));
    document.getElementById('back-to-store-btn-bottom').addEventListener('click', () => switchView('store'));
    document.getElementById('success-return-store-btn').addEventListener('click', () => {
      // Clear cart
      cart = [];
      updateCartUI();
      // Switch back
      checkoutSuccessPane.style.display = 'none';
      checkoutFormGrid.style.display = 'grid';
      switchView('store');
    });

    // Header scroll background glow
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Mobile Navbar navigation
    menuToggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Nav Item Anchors Scroll & Category Filtering
    document.querySelectorAll('.nav-item, .dropdown-item').forEach(item => {
      item.addEventListener('click', (e) => {
        // Prevent click events on the hover dropdown trigger from closing view states
        if (item.classList.contains('dropdown-trigger')) return;

        document.querySelectorAll('.nav-item, .dropdown-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        // Highlight dropdown trigger if clicking inside the dropdown menu
        if (item.classList.contains('dropdown-item')) {
          const trigger = item.closest('.nav-dropdown-wrapper')?.querySelector('.dropdown-trigger');
          if (trigger) trigger.classList.add('active');
        }

        navMenu.classList.remove('active');
        
        // AI Chatbot Link Interaction Trigger
        if (item.id === 'nav-ai-support') {
          chatBoxContainer.classList.add('active');
          chatInputField.focus();
          showToast("Trợ lý AI ApexByte đã sẵn sàng hỗ trợ!", "success");
          return;
        }

        // Switch back to Store View first if currently in Checkout View
        if (storeView.style.display === 'none') {
          switchView('store');
        }

        const type = item.getAttribute('data-type');
        if (type === 'category') {
          const category = item.getAttribute('data-filter');
          activeCategoryFilter = category;
          
          // Sync catalog category tab active states
          document.querySelectorAll('.tab-btn').forEach(btn => {
            if (btn.getAttribute('data-filter') === category) {
              btn.classList.add('active');
            } else {
              btn.classList.remove('active');
            }
          });

          renderProducts();

          const catalogSection = document.getElementById('products-catalog');
          if (catalogSection) {
            catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }

          let categoryName = 'Tất cả';
          if (category === 'laptop') categoryName = 'Máy Tính Xách Tay';
          if (category === 'desktop') categoryName = 'Máy Tính Để Bàn';
          if (category === 'accessories') categoryName = 'Phụ Kiện';

          showToast(`Đã lọc danh mục: ${categoryName}`, 'success');

        } else {
          // data-type="scroll"
          const targetId = item.getAttribute('data-target');
          if (targetId === 'home') {
            // Set products back to "all" when clicking home/trang chu
            activeCategoryFilter = 'all';
            document.querySelectorAll('.tab-btn').forEach(btn => {
              if (btn.getAttribute('data-filter') === 'all') {
                btn.classList.add('active');
              } else {
                btn.classList.remove('active');
              }
            });
            renderProducts();
          }

          const targetSection = document.getElementById(targetId);
          if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });

    // Hero carousel visual decoration switch (randomize floats over time)
    setInterval(() => {
      const heroImg = document.getElementById('hero-carousel-img');
      if (heroImg) {
        heroImg.style.transform = 'translateY(-5px)';
        setTimeout(() => {
          heroImg.style.transform = 'translateY(0)';
        }, 1500);
      }
    }, 5000);

    // Categories quick filters link
    document.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        
        // Update tabs active state
        document.querySelectorAll('.tab-btn').forEach(btn => {
          if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
          } else {
            btn.classList.remove('active');
          }
        });

        activeCategoryFilter = category;
        renderProducts();

        const catalogSection = document.getElementById('products-catalog');
        catalogSection.scrollIntoView({ behavior: 'smooth' });
        
        let categoryName = 'Tất cả';
        if (category === 'laptop') categoryName = 'Máy Tính Xách Tay';
        if (category === 'desktop') categoryName = 'Máy Tính Để Bàn';
        if (category === 'accessories') categoryName = 'Phụ Kiện';
        
        showToast(`Đã lọc danh mục: ${categoryName}`, 'success');
      });
    });

    // Cart drawer togglers
    openCartBtn.addEventListener('click', toggleCartDrawer);
    closeCartDrawer.addEventListener('click', toggleCartDrawer);
    cartDrawerOverlay.addEventListener('click', toggleCartDrawer);

    // Auth Modal toggle
    openAuthBtn.addEventListener('click', toggleAuthModal);
    closeAuthModal.addEventListener('click', toggleAuthModal);
    authModalOverlay.addEventListener('click', (e) => {
      if (e.target === authModalOverlay) toggleAuthModal();
    });

    // Auth modal tabs
    tabLoginBtn.addEventListener('click', () => {
      tabLoginBtn.classList.add('active');
      tabRegisterBtn.classList.remove('active');
      loginFormPane.classList.add('active');
      registerFormPane.classList.remove('active');
    });

    tabRegisterBtn.addEventListener('click', () => {
      tabRegisterBtn.classList.add('active');
      tabLoginBtn.classList.remove('active');
      registerFormPane.classList.add('active');
      loginFormPane.classList.remove('active');
    });

    // Auth submit actions
    submitLoginBtn.addEventListener('click', () => {
      const emailVal = document.getElementById('login-email').value;
      const passVal = document.getElementById('login-password').value;
      if (emailVal && passVal) {
        showToast(`Chào mừng trở lại, Chỉ Huy! Xác thực thành công.`, 'success');
        toggleAuthModal();
        // Reset fields
        document.getElementById('login-email').value = '';
        document.getElementById('login-password').value = '';
      } else {
        showToast('Vui lòng nhập đầy đủ thông tin đăng nhập.', 'warning');
      }
    });

    submitRegisterBtn.addEventListener('click', () => {
      const userVal = document.getElementById('register-username').value;
      const emailVal = document.getElementById('register-email').value;
      const passVal = document.getElementById('register-password').value;
      if (userVal && emailVal && passVal) {
        showToast(`Tài khoản của '${userVal}' đã được khởi tạo thành công!`, 'success');
        toggleAuthModal();
        // Reset fields
        document.getElementById('register-username').value = '';
        document.getElementById('register-email').value = '';
        document.getElementById('register-password').value = '';
      } else {
        showToast('Vui lòng điền đầy đủ tất cả các trường đăng ký.', 'warning');
      }
    });

    // DEBOUNCED SEARCH EVENT HANDLERS
    const handleSearchEvent = debounce((query) => {
      activeSearchQuery = query;
      currentPage = 1; // Reset to page 1 on search
      renderProducts();
      
      // Auto-scroll viewport down to products catalog when searching
      if (query.trim() !== '') {
        const catalogSection = document.getElementById('products-catalog');
        if (catalogSection) {
          catalogSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 250);

    const suggestionsBox = document.getElementById('header-search-suggestions');

    headerSearchInput.addEventListener('input', (e) => {
      const val = e.target.value.trim().toLowerCase();
      if (val === '') {
        if (suggestionsBox) {
          suggestionsBox.style.display = 'none';
          suggestionsBox.innerHTML = '';
        }
        return;
      }
      
      if (!suggestionsBox) return;

      // Filter matching products from database (up to 5)
      const matches = products.filter(p => 
        p.name.toLowerCase().includes(val) || 
        p.category.toLowerCase().includes(val) ||
        (p.specs && Object.values(p.specs).some(s => s.toLowerCase().includes(val)))
      ).slice(0, 5);
      
      if (matches.length === 0) {
        suggestionsBox.innerHTML = '<div class="suggestion-empty">Không tìm thấy sản phẩm phù hợp</div>';
      } else {
        suggestionsBox.innerHTML = '';
        const fragment = document.createDocumentFragment();
        matches.forEach(p => {
          const item = document.createElement('div');
          item.className = 'suggestion-item';
          item.innerHTML = `
            <div class="suggestion-img">
              <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="suggestion-info">
              <div class="suggestion-name">${p.name}</div>
              <div class="suggestion-price">${p.price.toLocaleString('vi-VN')}₫</div>
            </div>
          `;
          
          item.addEventListener('click', () => {
            suggestionsBox.style.display = 'none';
            headerSearchInput.value = '';
            catalogSearch.value = '';
            activeSearchQuery = '';
            switchView('details', p.id);
          });
          
          fragment.appendChild(item);
        });
        suggestionsBox.appendChild(fragment);
      }
      
      suggestionsBox.style.display = 'block';
    });

    // Hide search suggestions when clicking outside search bar
    document.addEventListener('click', (e) => {
      if (suggestionsBox && !e.target.closest('.search-bar-container')) {
        suggestionsBox.style.display = 'none';
      }
    });

    headerSearchInput.addEventListener('keyup', (e) => {
      catalogSearch.value = e.target.value; // Sync catalog bar
      handleSearchEvent(e.target.value);
    });

    catalogSearch.addEventListener('keyup', (e) => {
      headerSearchInput.value = e.target.value; // Sync header bar
      handleSearchEvent(e.target.value);
    });

    // Catalog category tabs click
    catalogTabFilters.addEventListener('click', (e) => {
      if (e.target.classList.contains('tab-btn')) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        activeCategoryFilter = e.target.getAttribute('data-filter');
        renderProducts();
      }
    });

    // Sorting select box
    sortSelect.addEventListener('change', (e) => {
      activeSortOption = e.target.value;
      renderProducts();
    });

    // PC Builder configurator dropdowns
    cpuSelect.addEventListener('change', updatePCBuilderPrice);
    gpuSelect.addEventListener('change', updatePCBuilderPrice);
    ramSelect.addEventListener('change', updatePCBuilderPrice);
    psuSelect.addEventListener('change', updatePCBuilderPrice);
    ssdSelect.addEventListener('change', updatePCBuilderPrice);

    // PC Builder Add Custom to Cart
    addCustomPcBtn.addEventListener('click', addCustomBuildToCart);

    // Flash sale countdown add to cart
    buyFlashDealBtn.addEventListener('click', () => {
      const flashProduct = products.find(p => p.id === 3);
      if (flashProduct) {
        // Create a copy with the discounted flash sale pricing
        const discountedProduct = {
          ...flashProduct,
          price: 3150000,
          name: "Bàn phím cơ Apex KeyForge (Flash Sale)"
        };
        addToCart(discountedProduct);
        showToast("Đã kích hoạt ưu đãi! Đã thêm bàn phím cơ Apex KeyForge (Flash Sale) vào giỏ hàng.", "success");
      }
    });

    // Chatbot widget operations
    chatTriggerBtn.addEventListener('click', () => {
      chatBoxContainer.classList.toggle('active');
    });

    chatSendBtn.addEventListener('click', handleChatbotMessage);
    chatInputField.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleChatbotMessage();
    });

    // Newsletter registration toast trigger
    newsletterForm.addEventListener('submit', () => {
      const email = newsletterEmail.value;
      if (email) {
        showToast("Đã lưu địa chỉ mạng! Bạn sẽ nhận được các thông báo cập nhật mới nhất từ hệ thống.", "success");
        newsletterEmail.value = '';
      }
    });

    // Open checkout drawer trigger
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast("Giỏ hàng của bạn đang trống. Hãy nâng cấp cấu hình ngay!", "warning");
        return;
      }
      toggleCartDrawer(); // Close side cart
      switchView('checkout'); // Switch views
    });

    // Payment methods toggler inside checkout
    const updatePaymentUI = () => {
      const selectedPayMethod = document.querySelector('input[name="payment-method"]:checked').value;
      if (selectedPayMethod === 'BANK') {
        payBankLabel.classList.add('active');
        payCodLabel.classList.remove('active');
        qrPaymentArea.style.display = 'block';
      } else {
        payCodLabel.classList.add('active');
        payBankLabel.classList.remove('active');
        qrPaymentArea.style.display = 'none';
      }
    };

    payCodLabel.addEventListener('click', () => {
      document.querySelector('input[name="payment-method"][value="COD"]').checked = true;
      updatePaymentUI();
    });

    payBankLabel.addEventListener('click', () => {
      document.querySelector('input[name="payment-method"][value="BANK"]').checked = true;
      updatePaymentUI();
    });

    // Place Order Button submit
    placeOrderBtn.addEventListener('click', submitFinalOrder);

    // Product Details navigation and quantity controls
    const backToStoreDetailsBtn = document.getElementById('back-to-store-from-details-btn');
    if (backToStoreDetailsBtn) {
      backToStoreDetailsBtn.addEventListener('click', () => switchView('store'));
    }
    const detailsLogoBack = document.getElementById('details-logo-back');
    if (detailsLogoBack) {
      detailsLogoBack.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('store');
      });
    }

    const detQtyNum = document.getElementById('det-qty-num');
    const detDecQty = document.getElementById('det-dec-qty');
    const detIncQty = document.getElementById('det-inc-qty');
    const detAddToCartBtn = document.getElementById('det-add-to-cart-btn');

    if (detDecQty && detQtyNum) {
      detDecQty.addEventListener('click', () => {
        if (currentDetailQty > 1) {
          currentDetailQty--;
          detQtyNum.textContent = currentDetailQty;
        }
      });
    }

    if (detIncQty && detQtyNum) {
      detIncQty.addEventListener('click', () => {
        currentDetailQty++;
        detQtyNum.textContent = currentDetailQty;
      });
    }

    if (detAddToCartBtn) {
      detAddToCartBtn.addEventListener('click', () => {
        const activeDetailsView = document.getElementById('product-details-view');
        if (activeDetailsView) {
          const activeDetailsId = parseInt(activeDetailsView.getAttribute('data-active-id'));
          const activeProd = products.find(p => p.id === activeDetailsId);
          if (activeProd) {
            for (let i = 0; i < currentDetailQty; i++) {
              addToCart(activeProd);
            }
            showToast(`Đã thêm ${currentDetailQty}x "${activeProd.name}" vào giỏ hàng!`, "success");
          }
        }
      });
    }
  }


  // --- CORE UI CONTROLLERS ---

  function toggleCartDrawer() {
    cartDrawer.classList.toggle('active');
    cartDrawerOverlay.classList.toggle('active');
  }

  function toggleAuthModal() {
    authModalOverlay.classList.toggle('active');
  }

  // Toast System Utility
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconClass = 'fa-check-circle';
    if (type === 'warning') iconClass = 'fa-exclamation-triangle';
    if (type === 'danger') iconClass = 'fa-times-circle';

    toast.innerHTML = `
      <i class="fas ${iconClass} toast-icon"></i>
      <span class="toast-message">${message}</span>
    `;

    toastContainer.appendChild(toast);
    
    // Auto dismiss after 4 seconds
    setTimeout(() => {
      toast.style.animation = 'slideInRight 0.3s reverse forwards';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  }


  // --- DYNAMIC RENDERING MODULES ---
  // Optimized using DocumentFragment to batch render and avoid multiple style recalculations
  function renderProducts() {
    productsGrid.innerHTML = '';
    
    // 1. Filter Category
    let filtered = products;
    if (activeCategoryFilter !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategoryFilter);
    }

    // 2. Filter Search String
    if (activeSearchQuery.trim() !== '') {
      const q = activeSearchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q) ||
        (p.specs && Object.values(p.specs).some(val => val.toLowerCase().includes(q)))
      );
    }

    // 3. Sorting Strategy
    if (activeSortOption === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (activeSortOption === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (activeSortOption === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else {
      // Default: Featured first
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    // Handle empty search case
    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
          <i class="fas fa-search" style="font-size: 32px; margin-bottom: 12px; display: block;"></i>
          Không tìm thấy thiết bị nào khớp với thông tin của bạn. Hãy thử thay đổi bộ lọc.
        </div>
      `;
      // Clear pagination
      const paginationContainer = document.getElementById('catalog-pagination');
      if (paginationContainer) paginationContainer.innerHTML = '';
      return;
    }

    // 4. Pagination Math Slicing
    const totalProducts = filtered.length;
    const totalPages = Math.ceil(totalProducts / productsPerPage);
    
    // Clamp currentPage safely
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = Math.min(startIndex + productsPerPage, totalProducts);
    const paginatedProducts = filtered.slice(startIndex, endIndex);

    // Batch append optimization using DocumentFragment
    const fragment = document.createDocumentFragment();

    paginatedProducts.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      
      // Compute specs block
      let specsHtml = '';
      if (p.specs) {
        specsHtml = '<div class="product-specs">';
        // Loop key value pairs
        Object.entries(p.specs).slice(0, 4).forEach(([key, val]) => {
          let icon = 'fa-cog';
          if (key === 'cpu' || key === 'cores' || key === 'clock') icon = 'fa-microchip';
          if (key === 'gpu') icon = 'fa-microchip';
          if (key === 'ram' || key === 'vram' || key === 'capacity' || key === 'speed') icon = 'fa-memory';
          if (key === 'storage') icon = 'fa-hdd';
          if (key === 'psu' || key === 'power' || key === 'efficiency') icon = 'fa-bolt';
          
          specsHtml += `
            <div class="product-spec-item" title="${key.toUpperCase()}: ${val}">
              <i class="fas ${icon}"></i>
              <span>${val}</span>
            </div>
          `;
        });
        specsHtml += '</div>';
      }

      card.innerHTML = `
        <span class="product-badge">${p.badge}</span>
        <div class="product-img-wrapper">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <div class="product-card-body">
          <div class="product-rating">
            <i class="fas fa-star"></i>
            <strong>${p.rating.toFixed(1)}</strong>
            <span>(${p.reviews} đánh giá)</span>
          </div>
          <h3 class="product-card-title">${p.name}</h3>
          ${specsHtml}
          <div class="product-card-footer">
            <span class="product-price">${p.price.toLocaleString('vi-VN')}₫</span>
            <button class="add-cart-btn" data-id="${p.id}" title="Thêm vào giỏ hàng">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
      `;

      // Click card to open details view
      card.addEventListener('click', () => {
        switchView('details', p.id);
      });

      // Event listener for add button
      card.querySelector('.add-cart-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(p);
      });

      fragment.appendChild(card);
    });

    productsGrid.appendChild(fragment);
    
    // Render dynamic pagination buttons
    renderPagination(totalPages);

    // Initialize 3D Parallax Tilt hover effects on cards
    applyPremiumTiltEffect();
  }

  // --- DYNAMIC CATALOG PAGINATION WRITER ---
  function renderPagination(totalPages) {
    const paginationContainer = document.getElementById('catalog-pagination');
    if (!paginationContainer) return;

    paginationContainer.innerHTML = '';

    if (totalPages <= 1) return;

    const fragment = document.createDocumentFragment();

    // 1. Previous Page Button
    const prevBtn = document.createElement('button');
    prevBtn.className = `page-btn ${currentPage === 1 ? 'disabled' : ''}`;
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        renderProducts();
        scrollToCatalog();
      }
    });
    fragment.appendChild(prevBtn);

    // 2. Numeric Page Links with Smart Buffer Paging
    const range = 2; // Buffer size around active page
    let startPage = Math.max(1, currentPage - range);
    let endPage = Math.min(totalPages, currentPage + range);

    // First page and leading ellipsis
    if (startPage > 1) {
      const firstBtn = document.createElement('button');
      firstBtn.className = 'page-btn';
      firstBtn.textContent = '1';
      firstBtn.addEventListener('click', () => {
        currentPage = 1;
        renderProducts();
        scrollToCatalog();
      });
      fragment.appendChild(firstBtn);

      if (startPage > 2) {
        const dots = document.createElement('span');
        dots.className = 'page-dots';
        dots.textContent = '...';
        fragment.appendChild(dots);
      }
    }

    // Mid range pages
    for (let i = startPage; i <= endPage; i++) {
      const pageBtn = document.createElement('button');
      pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
      pageBtn.textContent = i;
      pageBtn.addEventListener('click', () => {
        currentPage = i;
        renderProducts();
        scrollToCatalog();
      });
      fragment.appendChild(pageBtn);
    }

    // Trailing ellipsis and last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        const dots = document.createElement('span');
        dots.className = 'page-dots';
        dots.textContent = '...';
        fragment.appendChild(dots);
      }

      const lastBtn = document.createElement('button');
      lastBtn.className = 'page-btn';
      lastBtn.textContent = totalPages;
      lastBtn.addEventListener('click', () => {
        currentPage = totalPages;
        renderProducts();
        scrollToCatalog();
      });
      fragment.appendChild(lastBtn);
    }

    // 3. Next Page Button
    const nextBtn = document.createElement('button');
    nextBtn.className = `page-btn ${currentPage === totalPages ? 'disabled' : ''}`;
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.addEventListener('click', () => {
      if (currentPage < totalPages) {
        currentPage++;
        renderProducts();
        scrollToCatalog();
      }
    });
    fragment.appendChild(nextBtn);

    paginationContainer.appendChild(fragment);
  }

  function scrollToCatalog() {
    const catalogSection = document.getElementById('products-catalog');
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  }


  // --- CART CONTROLLER MODULE ---

  function addToCart(product) {
    // Check if it already exists
    const existing = cart.find(item => item.id === product.id && item.name === product.name);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    updateCartUI();
    showToast(`Đã thêm "${product.name}" vào giỏ hàng!`, 'success');
  }

  function updateCartUI() {
    cartItemsWrapper.innerHTML = '';
    
    if (cart.length === 0) {
      cartItemsWrapper.innerHTML = `
        <div class="cart-empty-state">
          <i class="fas fa-shopping-basket cart-empty-icon"></i>
          <p>Giỏ hàng của bạn đang trống. Hãy nâng cấp cấu hình ngay!</p>
        </div>
      `;
      cartBadgeCount.style.display = 'none';
      cartSubtotalText.textContent = '0đ';
      return;
    }

    // Update count badge
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadgeCount.textContent = totalCount;
    cartBadgeCount.style.display = 'flex';

    // Calculate subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartSubtotalText.innerHTML = `${subtotal.toLocaleString('vi-VN')}<span>đ</span>`;

    // Render items using fragment
    const fragment = document.createDocumentFragment();

    cart.forEach(item => {
      const cartItemRow = document.createElement('div');
      cartItemRow.className = 'cart-item';
      
      cartItemRow.innerHTML = `
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-bottom">
            <span class="cart-item-price">${(item.price * item.quantity).toLocaleString('vi-VN')}₫</span>
            <div class="cart-item-qty">
              <span class="qty-btn dec-qty">-</span>
              <span class="qty-num">${item.quantity}</span>
              <span class="qty-btn inc-qty">+</span>
            </div>
          </div>
        </div>
        <i class="fas fa-trash-alt remove-item-btn"></i>
      `;

      // Attach quantity events
      cartItemRow.querySelector('.dec-qty').addEventListener('click', () => {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          cart = cart.filter(c => c !== item);
        }
        updateCartUI();
      });

      cartItemRow.querySelector('.inc-qty').addEventListener('click', () => {
        item.quantity += 1;
        updateCartUI();
      });

      cartItemRow.querySelector('.remove-item-btn').addEventListener('click', () => {
        cart = cart.filter(c => c !== item);
        updateCartUI();
        showToast(`Đã xóa "${item.name}" khỏi giỏ hàng.`, 'warning');
      });

      fragment.appendChild(cartItemRow);
    });

    cartItemsWrapper.appendChild(fragment);
  }


  // --- INTERACTIVE PC BUILDER MODULE ---

  function updatePCBuilderPrice() {
    const cpuVal = parseInt(cpuSelect.value);
    const gpuVal = parseInt(gpuSelect.value);
    const ramVal = parseInt(ramSelect.value);
    const psuVal = parseInt(psuSelect.value);
    const ssdVal = parseInt(ssdSelect.value);

    // Motherboard + Custom Liquid loop + Chassis base price = 1.500.000đ (excluding PSU & SSD)
    const total = 1500000 + cpuVal + gpuVal + ramVal + psuVal + ssdVal;
    builderTotalText.textContent = `${total.toLocaleString('vi-VN')}đ`;

    // Dynamic graphic toggles
    // CPU glow
    if (cpuVal > 0) {
      visualCpu.classList.add('active');
      visualCpu.textContent = cpuSelect.options[cpuSelect.selectedIndex].getAttribute('data-name').split(' ')[2] || 'CPU';
    }
    // GPU glow
    if (gpuVal > 0) {
      visualGpu.classList.add('active');
      visualGpu.textContent = gpuSelect.options[gpuSelect.selectedIndex].getAttribute('data-name').split(' ')[2] || 'GPU';
    }
    // RAM glow
    if (ramVal > 0) {
      visualRam.classList.add('active');
    }

    // Limit style calculations to prevent lag
    if (Math.random() > 0.5) {
      caseGlowIndicator.classList.remove('active');
      void caseGlowIndicator.offsetWidth; // Trigger reflow only occasionally
      caseGlowIndicator.classList.add('active');
    }
  }

  function addCustomBuildToCart() {
    const cpuName = cpuSelect.options[cpuSelect.selectedIndex].getAttribute('data-name');
    const gpuName = gpuSelect.options[gpuSelect.selectedIndex].getAttribute('data-name');
    const ramName = ramSelect.options[ramSelect.selectedIndex].getAttribute('data-name');
    const psuName = psuSelect.options[psuSelect.selectedIndex].getAttribute('data-name');
    const ssdName = ssdSelect.options[ssdSelect.selectedIndex].getAttribute('data-name');
    
    const cpuVal = parseInt(cpuSelect.value);
    const gpuVal = parseInt(gpuSelect.value);
    const ramVal = parseInt(ramSelect.value);
    const psuVal = parseInt(psuSelect.value);
    const ssdVal = parseInt(ssdSelect.value);
    
    const customPrice = 1500000 + cpuVal + gpuVal + ramVal + psuVal + ssdVal;
    
    customPcIdCounter++;
    
    const customRig = {
      id: customPcIdCounter,
      name: `PC Custom Apex (CPU: ${cpuName.split(' ')[0]}, GPU: ${gpuName.split(' ')[1] || 'RTX'}, PSU: ${psuName.split(' ')[1] || 'Thor'}, SSD: ${ssdName.split(' ')[1] || '990'})`,
      price: customPrice,
      image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?auto=format&fit=crop&w=600&q=80",
      quantity: 1
    };

    addToCart(customRig);
    showToast("Cấu hình máy tính Custom đã được tự dựng thành công và thêm vào giỏ!", "success");
    
    // Smooth scroll to cart drawer opening
    setTimeout(() => {
      toggleCartDrawer();
    }, 500);
  }


  // --- COUNTDOWN SALE TIMER MODULE ---

  function startFlashSaleCountdown() {
    let hours = 2;
    let minutes = 45;
    let seconds = 12;

    const interval = setInterval(() => {
      if (seconds > 0) {
        seconds--;
      } else {
        if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else {
          if (hours > 0) {
            hours--;
            minutes = 59;
            seconds = 59;
          } else {
            // Countdown ended. Reset back to a fresh 3 hours for perpetual demo wow factor
            hours = 3;
            minutes = 0;
            seconds = 0;
            showToast("Ưu đãi Flash Sale đã được luân chuyển! Khám phá linh kiện mới.", "success");
          }
        }
      }

      // Update UI elements with leading zeros
      tHours.textContent = String(hours).padStart(2, '0');
      tMins.textContent = String(minutes).padStart(2, '0');
      tSecs.textContent = String(seconds).padStart(2, '0');

    }, 1000);

    // Stock level depletion simulation
    let stockLevel = 14;
    const stockInterval = setInterval(() => {
      if (stockLevel > 2) {
        // Deplete randomly
        if (Math.random() > 0.6) {
          stockLevel--;
          remainingStockText.textContent = `còn ${stockLevel} chiếc`;
          
          // Calculate progress percentage
          const percent = (stockLevel / 20) * 100;
          stockProgressBar.style.width = `${percent}%`;
          
          if (stockLevel <= 3) {
            remainingStockText.style.color = 'var(--danger)';
            remainingStockText.style.fontWeight = 'bold';
            stockProgressBar.style.background = 'var(--danger)';
            showToast("Sản phẩm Flash Sale sắp hết hàng! Nhanh tay lên!", "warning");
          }
        }
      } else {
        clearInterval(stockInterval);
      }
    }, 15000);
  }


  // --- DEDICATED CHECKOUT VIEW ACTIONS MODULE ---

  function initiateCheckoutView() {
    // 1. Clear summary grid
    chkItemsList.innerHTML = '';

    // 2. Compute Invoice sums
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    chkSubtotal.textContent = `${total.toLocaleString('vi-VN')}₫`;
    chkTotal.textContent = `${total.toLocaleString('vi-VN')}₫`;

    // Setup dynamic Bank Transfer fields
    qrBankAmount.textContent = `${total.toLocaleString('vi-VN')}đ`;
    const randomOrderNumber = Math.floor(100000 + Math.random() * 900000);
    qrBankCode.textContent = `APEXBYTE_ORDER_${randomOrderNumber}`;

    // Render purchased items list using fragment
    const fragment = document.createDocumentFragment();

    cart.forEach(item => {
      const itemRow = document.createElement('div');
      itemRow.className = 'checkout-item-row';
      
      itemRow.innerHTML = `
        <div class="chk-item-info">
          <div class="chk-item-img">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div>
            <div class="chk-item-name">${item.name}</div>
            <div class="chk-item-qty">Số lượng: ${item.quantity}</div>
          </div>
        </div>
        <div class="chk-item-total">${(item.price * item.quantity).toLocaleString('vi-VN')}₫</div>
      `;

      fragment.appendChild(itemRow);
    });

    chkItemsList.appendChild(fragment);

    // Reset checkout form fields and success states
    checkoutSuccessPane.style.display = 'none';
    checkoutFormGrid.style.display = 'grid';
  }

  function submitFinalOrder() {
    // Form validations
    const fullname = document.getElementById('chk-fullname').value;
    const phone = document.getElementById('chk-phone').value;
    const email = document.getElementById('chk-email').value;
    const address = document.getElementById('chk-address').value;
    const notes = document.getElementById('chk-notes').value;

    if (!fullname || !phone || !email || !address) {
      showToast("Vui lòng điền đầy đủ tất cả các thông tin giao hàng.", "warning");
      // Trigger HTML5 validations
      checkoutShippingForm.reportValidity();
      return;
    }

    const payMethod = document.querySelector('input[name="payment-method"]:checked').value;
    const orderTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderId = `APB-${Math.floor(100000 + Math.random() * 900000)}`;

    // Populate dynamic receipt values
    receiptOrderId.textContent = `#${orderId}`;
    receiptFullname.textContent = fullname;
    receiptPhone.textContent = phone;
    receiptAddress.textContent = address;
    receiptPayment.textContent = payMethod === 'COD' ? 'Thanh toán tiền mặt khi nhận hàng (COD)' : 'Chuyển khoản Ngân hàng (Mã QR)';
    receiptTotal.textContent = `${orderTotal.toLocaleString('vi-VN')}₫`;

    showToast("Đơn hàng đã được thiết lập! Đang truyền dữ liệu...", "success");

    // Simulate database network delay
    setTimeout(() => {
      checkoutFormGrid.style.display = 'none';
      checkoutSuccessPane.style.display = 'block';
      showToast("Đơn hàng của bạn đã đặt thành công!", "success");
      
      // Auto clear input form
      checkoutShippingForm.reset();
    }, 1200);
  }


  // --- SMART VIRTUAL TECH CHATBOT ASSISTANT ---

  function handleChatbotMessage() {
    const query = chatInputField.value.trim();
    if (query === '') return;

    // Render User Message
    appendChatMessage(query, 'user');
    chatInputField.value = '';

    // Thinking loader animation simulator
    setTimeout(() => {
      const response = getBotResponse(query.toLowerCase());
      appendChatMessage(response, 'bot');
    }, 800);
  }

  function appendChatMessage(msg, sender) {
    const bubble = document.createElement('div');
    bubble.className = `chat-msg ${sender}`;
    bubble.textContent = msg;
    
    chatMessagesBox.appendChild(bubble);
    chatMessagesBox.scrollTop = chatMessagesBox.scrollHeight;
  }

  function getBotResponse(query) {
    if (query.includes('xin chào') || query.includes('hello') || query.includes('hi') || query.includes('chào')) {
      return "Xin chào quý khách! Tôi có thể hỗ trợ gì cho bạn hôm nay? Tôi có thể tư vấn về lắp ráp PC, các dòng Laptop Gaming, chuột, phím cơ hoặc cấu hình đồ họa chuyên sâu.";
    }
    if (query.includes('gpu') || query.includes('card') || query.includes('4090') || query.includes('đồ họa')) {
      return "Chúng tôi cung cấp các cấu hình mạnh mẽ nhất với card đồ họa NVIDIA RTX 4090 (24GB VRAM) chuyên dụng cho chơi game 4K, đồ họa 3D. Bạn có thể thay đổi card đồ họa tùy thích trong mục 'Xây Dựng PC' nhé!";
    }
    if (query.includes('cpu') || query.includes('chip') || query.includes('intel') || query.includes('ryzen') || query.includes('bộ vi xử lý')) {
      return "Sản phẩm của ApexByte sử dụng các chip xử lý cao cấp như Intel Core Ultra 9 thế hệ mới và AMD Ryzen 9 7950X3D tối ưu hóa hiệu năng render 3D lẫn xử lý đa tác vụ.";
    }
    if (query.includes('bàn phím') || query.includes('phím cơ') || query.includes('chuột') || query.includes('keyboard') || query.includes('mouse') || query.includes('phụ kiện')) {
      return "Hãy khám phá ngay góc phụ kiện! Bàn phím cơ Apex KeyForge (switches linear đã lubed) hiện đang được ưu đãi Flash Sale cực sốc chỉ 3.150.000đ (tiết kiệm 30%).";
    }
    if (query.includes('tự build') || query.includes('lắp ráp') || query.includes('build pc') || query.includes('dựng pc')) {
      return "Hãy kéo màn hình lên phần 'Bộ Tự Dựng PC ApexCustom'. Tại đây bạn có thể chọn các thành phần CPU, GPU, RAM để thiết kế chiếc máy mơ ước, chi phí dự tính sẽ hiển thị ngay lập tức.";
    }
    if (query.includes('giá') || query.includes('bao nhiêu') || query.includes('đắt') || query.includes('tiền')) {
      return "Phụ kiện cao cấp của chúng tôi có giá từ 1.850.000đ. Các dòng Laptop bắt đầu từ 24.990.000đ và các bộ máy tính Desktop tản nhiệt nước flagship cấu hình cực mạnh lên tới 109.990.000đ.";
    }
    if (query.includes('ship') || query.includes('giao hàng') || query.includes('vận chuyển')) {
      return "ApexByte miễn phí vận chuyển hỏa tốc toàn quốc cho tất cả các cấu hình máy tính lắp ráp và Laptop Gaming. Thời gian nhận hàng từ 1-3 ngày làm việc.";
    }
    if (query.includes('bảo hành') || query.includes('hỏng') || query.includes('lỗi')) {
      return "Tất cả các bộ PC Custom và Laptop tại ApexByte đều được đi kèm chính sách bảo hành phần cứng cao cấp trong vòng 3 năm (bao gồm bảo hành rò rỉ chất lỏng đối với tản custom).";
    }

    // Default response
    return "Câu hỏi của bạn rất thú vị! Để có thông tin chi tiết hơn, bạn có thể tham khảo tính năng 'Tự Dựng PC' thông minh của chúng tôi hoặc nhắn trực tiếp email liên hệ tới support@apexbyte.tech nhé!";
  }

  // --- CORE SCROLL REVEAL ANIMATOR (AOS STYLING) ---
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target); // Trigger once
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

  // --- SCROLLSPY ACTIVE MENU UNDERLINE JUMP ---
  window.addEventListener('scroll', () => {
    // If we are not in store view (e.g. checkout or landing), don't run scrollspy
    if (storeView.style.display === 'none') return;

    let currentActive = 'home';
    const triggerOffset = 250; 

    // Bottom-to-Top Order using cached elements to prevent Layout Thrashing
    if (cachedCatalogSection && cachedCatalogSection.getBoundingClientRect().top <= triggerOffset) {
      currentActive = 'catalog';
    } else if (cachedWidgetsSection && cachedWidgetsSection.getBoundingClientRect().top <= triggerOffset) {
      currentActive = 'widgets';
    } else {
      currentActive = 'home';
    }

    // Sync active class on cached nav-items and dropdown-items
    let hasActiveCategory = false;

    cachedScrollspyItems.forEach(item => {
      const type = item.getAttribute('data-type');
      if (type === 'scroll') {
        const target = item.getAttribute('data-target');
        if (target === 'home' && currentActive === 'home') {
          item.classList.add('active');
        } else if (target === 'widgets-section' && currentActive === 'widgets') {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      } else if (type === 'category') {
        // If we are scrolling inside products-catalog, highlight the active category in the dropdown menu!
        if (currentActive === 'catalog') {
          const filter = item.getAttribute('data-filter');
          if (filter === activeCategoryFilter) {
            item.classList.add('active');
            hasActiveCategory = true;
          } else {
            item.classList.remove('active');
          }
        } else {
          item.classList.remove('active');
        }
      }
    });

    // Control parent dropdown trigger active highlight state
    if (cachedDropdownTrigger) {
      if (currentActive === 'catalog' && hasActiveCategory) {
        cachedDropdownTrigger.classList.add('active');
      } else {
        cachedDropdownTrigger.classList.remove('active');
      }
    }
  });


  // --- DEDICATED PRODUCT DETAILS VIEW ACTIONS ---
  function initiateProductDetailsView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const detailsView = document.getElementById('product-details-view');
    detailsView.setAttribute('data-active-id', productId);

    // Reset details qty
    document.getElementById('det-qty-num').textContent = "1";
    currentDetailQty = 1; 
    
    // Populate elements
    const detBadge = document.getElementById('det-badge');
    const detImage = document.getElementById('det-image');
    const detRating = document.getElementById('det-rating');
    const detReviews = document.getElementById('det-reviews');
    const detName = document.getElementById('det-name');
    const detPrice = document.getElementById('det-price');
    const detDescription = document.getElementById('det-description');

    if (detBadge) detBadge.textContent = product.badge || "Sản phẩm";
    if (detImage) detImage.src = product.image;
    if (detRating) detRating.textContent = product.rating.toFixed(1);
    if (detReviews) detReviews.textContent = `(${product.reviews} đánh giá)`;
    if (detName) detName.textContent = product.name;
    if (detPrice) detPrice.textContent = `${product.price.toLocaleString('vi-VN')}₫`;
    if (detDescription) detDescription.textContent = product.description;

    // Load specs list with custom premium Vietnamese translation
    const specsList = document.getElementById('det-specs-list');
    if (specsList) {
      specsList.innerHTML = '';
      if (product.specs) {
        Object.entries(product.specs).forEach(([key, val]) => {
          let label = key.toUpperCase();
          if (key === 'cpu') label = 'Bộ vi xử lý';
          else if (key === 'gpu') label = 'Card đồ họa';
          else if (key === 'ram') label = 'Bộ nhớ RAM';
          else if (key === 'storage') label = 'Lưu trữ SSD';
          else if (key === 'switches') label = 'Loại Switches';
          else if (key === 'layout') label = 'Bố cục phím';
          else if (key === 'connectivity') label = 'Kết nối';
          else if (key === 'keycaps') label = 'Loại Keycaps';
          else if (key === 'weight') label = 'Trọng lượng';
          else if (key === 'sensor') label = 'Cảm biến';
          else if (key === 'polling') label = 'Tần số quét';
          else if (key === 'drivers') label = 'Màng loa';
          else if (key === 'anc') label = 'Khử ồn ANC';
          else if (key === 'mic') label = 'Microphone';
          else if (key === 'battery') label = 'Thời lượng pin';
          else if (key === 'panel') label = 'Công nghệ màn hình';
          else if (key === 'refresh') label = 'Tần số quét';
          else if (key === 'response') label = 'Tốc độ phản hồi';
          else if (key === 'hdr') label = 'Chứng nhận HDR';
          else if (key === 'keys') label = 'Số phím LCD';
          else if (key === 'stand') label = 'Chân đế';
          else if (key === 'connection') label = 'Kết nối cáp';
          else if (key === 'software') label = 'Phần mềm hỗ trợ';
          else if (key === 'rotation') label = 'Góc xoay';
          else if (key === 'power') label = 'Nguồn điện';
          else if (key === 'capacity') label = 'Dung lượng';
          else if (key === 'speed') label = 'Tốc độ Bus';
          else if (key === 'ic') label = 'Chip nhớ (IC)';
          else if (key === 'lighting') label = 'Hệ thống LED';
          else if (key === 'vram') label = 'Bộ nhớ VRAM';
          else if (key === 'fans') label = 'Số lượng quạt';
          else if (key === 'clock') label = 'Xung nhịp OC';
          else if (key === 'backplate') label = 'Thiết kế mặt sau';
          else if (key === 'radiator') label = 'Két tản nhiệt';
          else if (key === 'pump') label = 'Hệ thống bơm';
          else if (key === 'screen') label = 'Màn hình LCD';
          else if (key === 'frame') label = 'Khung chịu lực';
          else if (key === 'material') label = 'Chất liệu da';
          else if (key === 'recline') label = 'Góc ngả lưng';
          else if (key === 'armrests') label = 'Bệ kê tay';

          const specCard = document.createElement('div');
          specCard.className = 'det-spec-item';
          specCard.innerHTML = `
            <label>${label}</label>
            <span title="${val}">${val}</span>
          `;
          specsList.appendChild(specCard);
        });
      }
    }

    // Render related products (same category, slice up to 3)
    const relatedProductsGrid = document.getElementById('related-products-grid');
    if (relatedProductsGrid) {
      relatedProductsGrid.innerHTML = '';
      
      const related = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 3);

      const fragment = document.createDocumentFragment();

      related.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        let specsHtml = '';
        if (p.specs) {
          specsHtml = '<div class="product-specs">';
          Object.entries(p.specs).slice(0, 4).forEach(([key, val]) => {
            let icon = 'fa-cog';
            if (key === 'cpu' || key === 'cores' || key === 'clock') icon = 'fa-microchip';
            if (key === 'gpu') icon = 'fa-microchip';
            if (key === 'ram' || key === 'vram' || key === 'capacity' || key === 'speed') icon = 'fa-memory';
            if (key === 'storage') icon = 'fa-hdd';
            if (key === 'psu' || key === 'power' || key === 'efficiency') icon = 'fa-bolt';
            
            specsHtml += `
              <div class="product-spec-item" title="${key.toUpperCase()}: ${val}">
                <i class="fas ${icon}"></i>
                <span>${val}</span>
              </div>
            `;
          });
          specsHtml += '</div>';
        }

        card.innerHTML = `
          <span class="product-badge">${p.badge}</span>
          <div class="product-img-wrapper">
            <img src="${p.image}" alt="${p.name}">
          </div>
          <div class="product-card-body">
            <div class="product-rating">
              <i class="fas fa-star"></i>
              <strong>${p.rating.toFixed(1)}</strong>
              <span>(${p.reviews} đánh giá)</span>
            </div>
            <h3 class="product-card-title">${p.name}</h3>
            ${specsHtml}
            <div class="product-card-footer">
              <span class="product-price">${p.price.toLocaleString('vi-VN')}₫</span>
              <button class="add-cart-btn" data-id="${p.id}">
                <i class="fas fa-plus"></i>
              </button>
            </div>
          </div>
        `;

        // Switch to the other details page smoothly when clicking related card
        card.addEventListener('click', () => {
          switchView('details', p.id);
        });

        card.querySelector('.add-cart-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          addToCart(p);
        });

        fragment.appendChild(card);
      });

      relatedProductsGrid.appendChild(fragment);
    }
  }


  // --- HIGH-FIDELITY 3D INTERACTIVE STARFIELD ANIMATION ---
  function initLanderStarfield() {
    const canvas = document.getElementById('landing-starfield');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    let stars = [];
    const numStars = 250;
    let baseSpeed = 1.5;
    let currentSpeed = baseSpeed;
    let targetSpeed = baseSpeed;
    let warpAcceleration = 0.08;
    
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let isWarping = false;

    // Resize canvas to window
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track mouse on Lander View for dynamic inertia hover/drag parallax
    const lander = document.getElementById('landing-view');
    if (lander) {
      lander.addEventListener('mousemove', (e) => {
        const rect = lander.getBoundingClientRect();
        targetMouseX = (e.clientX - rect.left - rect.width / 2) * 0.15;
        targetMouseY = (e.clientY - rect.top - rect.height / 2) * 0.15;
      });
      
      lander.addEventListener('mouseleave', () => {
        targetMouseX = 0;
        targetMouseY = 0;
      });
    }

    // Star constructor / factory
    const createStar = (resetZ = false) => {
      return {
        x: (Math.random() - 0.5) * canvas.width * 2,
        y: (Math.random() - 0.5) * canvas.height * 2,
        z: resetZ ? 1000 : Math.random() * 1000,
        px: 0,
        py: 0,
        color: Math.random() > 0.6 
          ? (Math.random() > 0.5 ? '#00f0ff' : '#d000ff') // Neon cyan / purple theme
          : '#ffffff' // Warm white stars
      };
    };

    // Initialize stars array
    for (let i = 0; i < numStars; i++) {
      stars.push(createStar(false));
    }

    // Decoupled trigger exposed to DOMContentLoaded scope
    triggerStarfieldWarp = () => {
      isWarping = true;
      targetSpeed = 55; // Accelerate to warp hyperdrive speed!
      warpAcceleration = 1.8;
      
      // Gradually change star colors to glowing neon streaks
      stars.forEach(star => {
        star.color = Math.random() > 0.4 ? '#00f0ff' : '#d000ff';
      });
    };

    // Animation loop
    const animate = () => {
      // If lander is hidden, stop drawing to maximize browser tab performance
      if (lander && lander.style.display === 'none') {
        requestAnimationFrame(animate);
        return;
      }

      // Smooth inertia mouse tracking
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Accelerate speed smoothly
      currentSpeed += (targetSpeed - currentSpeed) * warpAcceleration;

      // In warp speed, clear canvas with slight opacity trail to draw glowing hyperspace speed line streaks!
      if (isWarping) {
        ctx.fillStyle = 'rgba(4, 4, 7, 0.25)'; // High-end streak tail persistence
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      const cx = canvas.width / 2 + mouseX;
      const cy = canvas.height / 2 + mouseY;

      stars.forEach(star => {
        // Move star closer to observer (decreasing z depth)
        star.z -= currentSpeed;

        // Reset stars that went past the screen observer
        if (star.z <= 0) {
          Object.assign(star, createStar(true));
        }

        // Project 3D coordinate onto 2D viewport
        const k = 128 / star.z;
        const sx = star.x * k + cx;
        const sy = star.y * k + cy;

        // Draw star
        if (sx >= 0 && sx < canvas.width && sy >= 0 && sy < canvas.height) {
          // If warping, draw streaks from previous coordinates
          if (isWarping && star.px > 0 && star.py > 0) {
            ctx.beginPath();
            ctx.strokeStyle = star.color;
            ctx.lineWidth = Math.min(2.5, k * 1.5);
            ctx.moveTo(star.px, star.py);
            ctx.lineTo(sx, sy);
            ctx.stroke();
          } else {
            // Regular floating star
            const size = Math.max(0.5, (1 - star.z / 1000) * 3);
            ctx.beginPath();
            ctx.fillStyle = star.color;
            ctx.arc(sx, sy, size, 0, Math.PI * 2);
            ctx.fill();
          }

          // Save current projected coordinates for previous values (streaking)
          star.px = sx;
          star.py = sy;
        } else {
          star.px = 0;
          star.py = 0;
        }
      });

      requestAnimationFrame(animate);
    };

    animate();
  }


  // --- 3D INTERACTIVE PARALLAX CARD TILT & GLARE EFFECT ---
  function applyPremiumTiltEffect() {
    const tiltElements = document.querySelectorAll('.product-card, .category-card, .landing-feature-card, .hero-image-wrapper');
    
    tiltElements.forEach(el => {
      if (el.classList.contains('tilt-enabled')) return;
      el.classList.add('tilt-enabled');

      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;  
        
        const width = rect.width;
        const height = rect.height;
        
        // Dynamic tilt calculation
        const tiltX = ((y / height) - 0.5) * -12; 
        const tiltY = ((x / width) - 0.5) * 12;   
        
        // 3D Tilt transformation
        el.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        el.style.transition = 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)';
        
        // Dynamic Reflection Glare Highlight
        const glareX = (x / width) * 100;
        const glareY = (y / height) * 100;
        el.style.backgroundImage = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.08) 0%, transparent 65%), var(--bg-card, rgba(18, 18, 29, 0.65))`;
      });
      
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        el.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        el.style.backgroundImage = '';
      });
    });
  }

});
