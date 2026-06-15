// OUR NURSERY - MAIN BOOTSTRAPPER & ROUTER
import { storeEvents, getCart, getWishlist, getCurrentUser, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotals, toggleWishlist, loginUser, registerUser, logoutUser, createOrder, showToast } from './store.js';
import { PLANTS, BLOG_POSTS, MEGA_MENU } from './data.js?v=1.3.0';
import { CONFIG } from './config.js';


// Import Page views — home is always needed immediately
import renderHome from './pages/home.js';
// Module-level reference to renderPlantGridItems — populated when shop module is dynamically loaded
let _renderPlantGridItems = null;

// All other pages: dynamically imported on-demand to reduce initial JS bundle
const pageModules = {
  'shop': async () => {
    const mod = await import('./pages/shop.js');
    _renderPlantGridItems = mod.renderPlantGridItems; // capture named export
    return mod;
  },
  'categories': () => import('./pages/categories.js'),
  'details':    () => import('./pages/details.js'),
  'cart':       () => import('./pages/cart.js'),
  'checkout':   () => import('./pages/checkout.js'),
  'tracking':   () => import('./pages/tracking.js'),
  'blog':       () => import('./pages/blog.js'),
  'contact':    () => import('./pages/contact.js'),
  'auth':       () => import('./pages/auth.js'),
  'dashboard':  () => import('./pages/dashboard.js'),
};

// --- SVG SPRITE CONVERTER (Font Awesome replacement) ---
let isReplacing = false;
export function convertFaToSvg(root = document) {
  if (isReplacing) return;

  let faElements = [];
  if (root.querySelectorAll) {
    faElements = Array.from(root.querySelectorAll('i[class*="fa-"], span[class*="fa-"]'));
  }
  if (root.matches && (root.matches('i[class*="fa-"]') || root.matches('span[class*="fa-"]'))) {
    faElements.push(root);
  }
  
  if (!faElements.length) return;
  
  isReplacing = true;
  
  faElements.forEach(el => {
    const iconClass = [...el.classList].find(c => c.startsWith('fa-') && !['fa-solid', 'fa-regular', 'fa-brands', 'fa-lg', 'fa-2x', 'fa-3x', 'fa-fw', 'fa-spin'].includes(c));
    if (!iconClass) return;
    
    const iconName = iconClass.substring(3);
    let spriteId = `icon-${iconName}`;
    
    // Map regular variants if present
    if (el.classList.contains('fa-regular')) {
      const regulars = ['heart', 'credit-card', 'trash-can', 'star', 'thumbs-up', 'thumbs-down', 'user', 'id-card'];
      if (regulars.includes(iconName)) {
        spriteId = `icon-${iconName}-regular`;
      }
    }
    
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const otherClasses = [...el.classList].filter(c => !c.startsWith('fa-') && c !== 'fa-solid' && c !== 'fa-regular' && c !== 'fa-brands');
    svg.setAttribute('class', `svg-icon ${otherClasses.join(' ')}`);
    svg.setAttribute('aria-hidden', 'true');
    
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#${spriteId}`);
    svg.appendChild(use);
    
    el.parentNode.replaceChild(svg, el);
  });
  
  isReplacing = false;
}

// Observe DOM changes to dynamically convert new icons
const observer = new MutationObserver((mutations) => {
  mutations.forEach(mutation => {
    mutation.addedNodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        convertFaToSvg(node);
      }
    });
  });
});
observer.observe(document.documentElement, { childList: true, subtree: true });

// Convert initial icons immediately
if (document.body) {
  convertFaToSvg(document.body);
} else {
  document.addEventListener('DOMContentLoaded', () => convertFaToSvg(document.body));
}

// Parse current URL hash
function parseLocation() {
  const hash = window.location.hash || '#home';
  const cleanHash = hash.replace(/^#/, '');
  
  // Split hash and search parameters if any
  const parts = cleanHash.split('?');
  const route = parts[0] || 'home';
  const queryString = parts[1] || '';
  
  // Parse query string parameters into object
  const params = {};
  if (queryString) {
    const pairs = queryString.split('&');
    pairs.forEach(pair => {
      const [key, val] = pair.split('=');
      params[decodeURIComponent(key)] = decodeURIComponent(val || '');
    });
  }

  return { route, params };
}

// Router main execution — async to support dynamic page imports
async function router() {
  const { route, params } = parseLocation();

  // Resolve renderer: home is static, others are dynamic imports
  let renderer;
  if (route === 'home' || route === '') {
    renderer = renderHome;
  } else if (pageModules[route]) {
    try {
      const mod = await pageModules[route]();
      // Support both default export and named export patterns
      renderer = mod.default || mod;
    } catch (e) {
      console.warn(`Failed to load page module: ${route}`, e);
      renderer = renderHome;
    }
  } else {
    renderer = renderHome;
  }

  // Mount page content
  const appContainer = document.getElementById('app');
  appContainer.innerHTML = renderer(params);

  // Scroll smoothly to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update active status on Desktop navigation items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${route}`) {
      item.classList.add('active');
    }
  });

  // Close Mobile Drawer if open on navigating
  closeMobileMenu();

  // Run Page-Specific event binding initialization
  initPageLifecycle(route, params);
}

// --- GLOBAL STATE SYNCHRONIZATION ---
function syncUI() {
  const cart = getCart();
  const wishlist = getWishlist();
  const user = getCurrentUser();

  // Update Cart Badges
  const cartBadge = document.getElementById('cart-badge');
  const cartDrawerCount = document.getElementById('cart-drawer-count');
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartBadge) cartBadge.innerText = cartCount;
  if (cartDrawerCount) cartDrawerCount.innerText = cartCount;

  // Update Wishlist Badges
  const wishlistBadge = document.getElementById('wishlist-badge');
  if (wishlistBadge) wishlistBadge.innerText = wishlist.length;

  // Render Cart Side Drawer Items
  renderCartDrawerItems();

  // Update User Dropdown elements
  const userGuest = document.getElementById('user-menu-guest');
  const userRegistered = document.getElementById('user-menu-user');
  const welcomeText = document.getElementById('menu-user-welcome');
  const mobileGuest = document.getElementById('mobile-auth-guest');
  const mobileUser = document.getElementById('mobile-auth-user');
  const mobileProfileWelcome = document.getElementById('mobile-profile-welcome');
  const mobileProfileSub = document.getElementById('mobile-profile-sub');

  if (user.isLoggedIn) {
    if (userGuest) userGuest.classList.add('hidden');
    if (userRegistered) userRegistered.classList.remove('hidden');
    if (welcomeText) welcomeText.innerText = `Hello, ${user.name.split(' ')[0]}`;
    if (mobileGuest) mobileGuest.classList.add('hidden');
    if (mobileUser) mobileUser.classList.remove('hidden');
    if (mobileProfileWelcome) mobileProfileWelcome.innerText = `Hello, ${user.name.split(' ')[0]}`;
    if (mobileProfileSub) mobileProfileSub.innerText = user.email || 'Plant Parent Member';
  } else {
    if (userGuest) userGuest.classList.remove('hidden');
    if (userRegistered) userRegistered.classList.add('hidden');
    if (mobileGuest) mobileGuest.classList.remove('hidden');
    if (mobileUser) mobileUser.classList.add('hidden');
    if (mobileProfileWelcome) mobileProfileWelcome.innerText = 'Welcome, Guest';
    if (mobileProfileSub) mobileProfileSub.innerText = 'Log in to track orders';
  }
}

// Render Cart Drawer list
function renderCartDrawerItems() {
  const cart = getCart();
  const container = document.getElementById('cart-drawer-items-container');
  const footer = document.getElementById('cart-drawer-footer');
  
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-message">
        <i class="fa-solid fa-basket-shopping"></i>
        <p>Your garden cart is empty.</p>
        <a href="#shop" class="btn btn-primary btn-sm">Start Shopping</a>
      </div>
    `;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';

  // Construct items HTML
  const itemsHtml = cart.map(item => `
    <div class="cart-item-card" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" width="70" height="70">
      <div class="cart-item-details">
        <div class="cart-item-title-row">
          <span class="cart-item-title">${item.name}</span>
          <button class="cart-item-remove-btn drawer-item-remove" data-id="${item.id}"><i class="fa-regular fa-trash-can"></i></button>
        </div>
        <span class="cart-item-meta">${item.category}</span>
        
        <div class="cart-item-action-row">
          <div class="quantity-selector">
            <button class="drawer-qty-minus" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
            <span>${item.quantity}</span>
            <button class="drawer-qty-plus" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
          </div>
          <span class="cart-item-price">₹${item.price * item.quantity}</span>
        </div>
      </div>
    </div>
  `).join('');

  container.innerHTML = itemsHtml;

  // Update subtotal
  const totals = getCartTotals();
  const subtotalLabel = document.getElementById('cart-drawer-subtotal');
  if (subtotalLabel) subtotalLabel.innerText = `₹${totals.subtotal}`;
}

// --- DRAWER TOGGLE UTILITIES ---
function openCartDrawer() {
  document.getElementById('cart-drawer').classList.add('active');
  document.getElementById('drawer-backdrop').classList.add('active');
}

function closeCartDrawer() {
  document.getElementById('cart-drawer').classList.remove('active');
  document.getElementById('drawer-backdrop').classList.remove('active');
}

function openMobileMenu() {
  document.getElementById('mobile-drawer').classList.add('active');
  document.getElementById('drawer-backdrop').classList.add('active');
}

function closeMobileMenu() {
  document.getElementById('mobile-drawer').classList.remove('active');
  if (!document.getElementById('cart-drawer').classList.contains('active')) {
    document.getElementById('drawer-backdrop').classList.remove('active');
  }
}

function initMegaMenu() {
  const header = document.querySelector('.main-header');
  const menu = document.getElementById('mega-menu');
  const categoryList = document.getElementById('mega-menu-categories');
  const promo = document.getElementById('mega-menu-promo');
  const mobileContainer = document.getElementById('mobile-mega-menu-item');
  const triggers = [...document.querySelectorAll('.mega-menu-trigger')];
  const categories = MEGA_MENU.categories || [];
  let activeIndex = 0;
  let closeTimer = null;

  if (!header || !menu || !categoryList || !promo || !categories.length) return;

  categoryList.innerHTML = categories.map((category, index) => `
    <button class="mega-category-button ${index === 0 ? 'active' : ''}" type="button" role="tab"
      id="mega-category-${index}" aria-selected="${index === 0}" aria-controls="mega-menu-promo" tabindex="${index === 0 ? '0' : '-1'}" data-index="${index}">
      <span>${category.label}</span>
      <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
    </button>
  `).join('');

  function renderPromo(index) {
    const category = categories[index];
    activeIndex = index;
    promo.classList.remove('is-changing');
    void promo.offsetWidth;
    promo.innerHTML = `
      <img src="${category.image}" alt="" loading="lazy" decoding="async" class="mega-promo-image">
      <div class="mega-promo-overlay"></div>
      <div class="mega-promo-content">
        <span class="mega-promo-eyebrow">${MEGA_MENU.eyebrow}</span>
        <h2>${category.label}</h2>
        <p>${category.description}</p>
        <a href="${category.href}" class="mega-promo-cta">${category.ctaLabel}<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </div>
    `;
    promo.setAttribute('aria-labelledby', `mega-category-${index}`);
    promo.classList.add('is-changing');

    categoryList.querySelectorAll('.mega-category-button').forEach((button, buttonIndex) => {
      const isActive = buttonIndex === index;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-selected', String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });
  }

  function openMenu() {
    if (window.innerWidth <= 768) return;
    clearTimeout(closeTimer);
    menu.classList.add('active');
    menu.setAttribute('aria-hidden', 'false');
    triggers.forEach(trigger => trigger.setAttribute('aria-expanded', 'true'));
  }

  function closeMenu(immediate = false) {
    clearTimeout(closeTimer);
    const close = () => {
      menu.classList.remove('active');
      menu.setAttribute('aria-hidden', 'true');
      triggers.forEach(trigger => trigger.setAttribute('aria-expanded', 'false'));
    };
    if (immediate) close();
    else closeTimer = setTimeout(close, 200);
  }

  categoryList.addEventListener('mouseover', event => {
    const button = event.target.closest('.mega-category-button');
    const index = Number(button?.dataset.index);
    if (button && index !== activeIndex) renderPromo(index);
  });

  categoryList.addEventListener('focusin', event => {
    const button = event.target.closest('.mega-category-button');
    const index = Number(button?.dataset.index);
    if (button && index !== activeIndex) renderPromo(index);
  });

  categoryList.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowRight') {
      promo.querySelector('a')?.focus();
      return;
    }
    const nextIndex = event.key === 'Home' ? 0 :
      event.key === 'End' ? categories.length - 1 :
      (activeIndex + (event.key === 'ArrowDown' ? 1 : -1) + categories.length) % categories.length;
    renderPromo(nextIndex);
    categoryList.querySelector(`[data-index="${nextIndex}"]`)?.focus();
  });

  triggers.forEach(trigger => {
    trigger.addEventListener('mouseenter', openMenu);
    trigger.addEventListener('focus', openMenu);
    trigger.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        openMenu();
        categoryList.querySelector('.mega-category-button.active')?.focus();
      }
    });
  });

  header.addEventListener('mouseenter', event => {
    if (event.target.closest('.mega-menu, .mega-menu-trigger')) openMenu();
  });
  header.addEventListener('mouseleave', () => closeMenu());
  menu.addEventListener('focusin', openMenu);
  menu.addEventListener('focusout', event => {
    if (!header.contains(event.relatedTarget)) closeMenu();
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu(true);
  });
  triggers.forEach(trigger => trigger.addEventListener('click', () => closeMenu(true)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('active')) {
      closeMenu(true);
      triggers[0]?.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) closeMenu(true);
  });

  renderPromo(0);

  if (mobileContainer) {
    mobileContainer.innerHTML = `
      <button class="mobile-mega-toggle" type="button" aria-expanded="false" aria-controls="mobile-mega-panel">
        <span>${MEGA_MENU.label}</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
      </button>
      <div class="mobile-mega-panel" id="mobile-mega-panel" hidden>
        ${categories.map(category => `
          <a href="${category.href}" class="mobile-mega-category">
            <img src="${category.image}" alt="" loading="lazy" decoding="async" width="48" height="48">
            <span><strong>${category.label}</strong><small>${category.description}</small></span>
            <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
        `).join('')}
        <a href="#categories" class="mobile-mega-all">View all plant categories</a>
      </div>
    `;
    const toggle = mobileContainer.querySelector('.mobile-mega-toggle');
    const panel = mobileContainer.querySelector('.mobile-mega-panel');
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
      mobileContainer.classList.toggle('active', !expanded);
    });
  }
}

// --- GLOBAL EVENT LISTENERS & SETUP ---
function initGlobalEventListeners() {
  // Hash Change routing
  window.addEventListener('hashchange', router);
  window.addEventListener('load', router);

  // Cart Drawer open/close
  document.getElementById('cart-drawer-trigger').addEventListener('click', openCartDrawer);
  document.getElementById('cart-drawer-close').addEventListener('click', closeCartDrawer);
  document.getElementById('drawer-backdrop').addEventListener('click', () => {
    closeCartDrawer();
    closeMobileMenu();
  });

  // Mobile navigation drawer triggers
  document.getElementById('mobile-menu-btn').addEventListener('click', openMobileMenu);
  document.getElementById('mobile-drawer-close').addEventListener('click', closeMobileMenu);

  // Global search dropdown forms toggle
  const searchToggle = document.getElementById('search-toggle-btn');
  const searchDropdown = document.getElementById('search-dropdown');
  if (searchToggle && searchDropdown) {
    searchToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      searchDropdown.classList.toggle('active');
    });
    
    // Close search dropdown on click outside
    document.addEventListener('click', (e) => {
      if (!searchDropdown.contains(e.target) && e.target !== searchToggle) {
        searchDropdown.classList.remove('active');
      }
    });
  }

  // Global search submission
  const globalSearchForm = document.getElementById('global-search-form');
  if (globalSearchForm) {
    globalSearchForm.addEventListener('submit', () => {
      const query = document.getElementById('global-search-input').value.trim();
      searchDropdown.classList.remove('active');
      window.location.hash = `#shop?search=${encodeURIComponent(query)}`;
    });
  }

  // User Dropdown toggler
  const userTrigger = document.getElementById('user-menu-trigger');
  const userDropdown = document.getElementById('user-dropdown');
  if (userTrigger && userDropdown) {
    userTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      userDropdown.classList.toggle('active');
    });
    document.addEventListener('click', (e) => {
      if (!userDropdown.contains(e.target) && e.target !== userTrigger) {
        userDropdown.classList.remove('active');
      }
    });
  }

  // Logouts
  const logoutBtn = document.getElementById('logout-btn');
  const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', () => { logoutUser(); userDropdown.classList.remove('active'); window.location.hash = '#home'; });
  if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', () => { logoutUser(); closeMobileMenu(); window.location.hash = '#home'; });

  // Store Event Subscriptions
  storeEvents.subscribe('cart_updated', syncUI);
  storeEvents.subscribe('wishlist_updated', syncUI);
  storeEvents.subscribe('auth_updated', syncUI);

  // Global Event Delegation for Cart drawer inputs
  const cartDrawerItems = document.getElementById('cart-drawer-items-container');
  if (cartDrawerItems) {
    cartDrawerItems.addEventListener('click', (e) => {
      const target = e.target.closest('button');
      if (!target) return;

      const plantId = target.dataset.id;
      if (target.classList.contains('drawer-item-remove')) {
        removeFromCart(plantId);
      } else if (target.classList.contains('drawer-qty-plus')) {
        const item = getCart().find(i => i.id === plantId);
        if (item) updateQuantity(plantId, item.quantity + 1);
      } else if (target.classList.contains('drawer-qty-minus')) {
        const item = getCart().find(i => i.id === plantId);
        if (item && item.quantity > 1) updateQuantity(plantId, item.quantity - 1);
      }
    });
  }

  // General add-to-cart clicks delegation on #app
  document.getElementById('app').addEventListener('click', (e) => {
    const targetButton = e.target.closest('.add-to-cart-btn');
    if (targetButton) {
      const plantId = targetButton.dataset.id;
      const plant = PLANTS.find(p => p.id === plantId);
      if (plant) {
        addToCart(plant, 1);
        openCartDrawer();
      }
    }

    const wishlistButton = e.target.closest('.plant-card-wishlist-btn');
    if (wishlistButton) {
      const plantId = wishlistButton.dataset.id;
      const plant = PLANTS.find(p => p.id === plantId);
      if (plant) {
        toggleWishlist(plant);
        
        // Toggle active heart graphics
        const isNowWish = wishlistButton.classList.toggle('active');
        const heartIcon = wishlistButton.querySelector('i');
        if (heartIcon) {
          heartIcon.className = isNowWish ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
        }
      }
    }
  });

  // Newsletter form submission
  const newsletterForm = document.getElementById('newsletter-subscribe-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', () => {
      showToast("Subscribed! Welcome to the Greenhouse Club.");
      newsletterForm.reset();
    });
  }
}

// --- PAGE LIFECYCLE ROUTING LOGIC ---
function initPageLifecycle(route, params) {
  switch (route) {
    case 'home':
    case '':
      initHomeSlider();
      initCollectionsCarousel();
      break;
    case 'shop':
      bindShopFilters(params);
      break;
    case 'details':
      bindDetailsControls(params);
      break;
    case 'cart':
      bindCartControls();
      break;
    case 'checkout':
      bindCheckoutControls();
      break;
    case 'tracking':
      bindTrackingControls();
      break;
    case 'blog':
      bindBlogFilters();
      break;
    case 'auth':
      bindAuthToggles();
      break;
    case 'dashboard':
      bindDashboardControls(params);
      break;
    default:
      initHomeSlider(); // Default fallback also initializes home slider
      initCollectionsCarousel();
      break;
  }
}

// --- HOME HERO SLIDER LIFECYCLE ---
let homeSliderInterval = null;

function initHomeSlider() {
  // Clear any existing interval to prevent multiple running timers
  if (homeSliderInterval) {
    clearInterval(homeSliderInterval);
    homeSliderInterval = null;
  }

  if (window.homeSliderResizeHandler) {
    window.removeEventListener('resize', window.homeSliderResizeHandler);
    window.homeSliderResizeHandler = null;
  }

  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dots .dot');
  const prevBtn = document.querySelector('.prev-arrow');
  const nextBtn = document.querySelector('.next-arrow');

  if (!slides.length) return;

  // Track which slides have already had their background set
  const loadedSlides = new Set();

  // Load background for a specific slide index (lazy)
  const loadSlideBg = (index) => {
    if (loadedSlides.has(index)) return;
    const slide = slides[index];
    if (!slide) return;
    const isMobile = window.innerWidth <= 768;
    const imgUrl = isMobile
      ? slide.getAttribute('data-mobile-img')
      : slide.getAttribute('data-desktop-img');
    if (imgUrl) {
      slide.style.backgroundImage = `url('${imgUrl}')`;
      loadedSlides.add(index);
    }
  };

  // Immediately load slide 0 (LCP element) — critical path
  loadSlideBg(0);

  // Preload slide 1 after a short delay so it doesn't compete with LCP
  setTimeout(() => loadSlideBg(1), 1500);

  // On resize: reload already-loaded slides with the correct breakpoint image
  const handleResize = () => {
    loadedSlides.forEach(index => {
      const slide = slides[index];
      if (!slide) return;
      const isMobile = window.innerWidth <= 768;
      const imgUrl = isMobile
        ? slide.getAttribute('data-mobile-img')
        : slide.getAttribute('data-desktop-img');
      if (imgUrl) slide.style.backgroundImage = `url('${imgUrl}')`;
    });
  };
  window.homeSliderResizeHandler = handleResize;
  window.addEventListener('resize', handleResize);

  let currentIndex = 0;
  const slideDuration = 5000; // 5 seconds per slide

  function showSlide(index) {
    // Wrap around index
    if (index >= slides.length) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = slides.length - 1;
    } else {
      currentIndex = index;
    }

    // Lazy-load the slide being shown + preload the next one
    loadSlideBg(currentIndex);
    const nextIdx = (currentIndex + 1) % slides.length;
    loadSlideBg(nextIdx);

    // Update active class on slides
    slides.forEach((slide, i) => {
      if (i === currentIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update active class on dots
    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function startAutoplay() {
    if (homeSliderInterval) clearInterval(homeSliderInterval);
    homeSliderInterval = setInterval(() => {
      showSlide(currentIndex + 1);
    }, slideDuration);
  }

  // Event listener for dots
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.target.getAttribute('data-index'));
      showSlide(index);
      startAutoplay(); // Reset timer on manual navigation
    });
  });

  // Event listeners for arrows
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showSlide(currentIndex - 1);
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showSlide(currentIndex + 1);
      startAutoplay();
    });
  }

  // Start autoplay immediately
  startAutoplay();
}

// --- HOME COLLECTIONS CAROUSEL LIFECYCLE ---
let collectionsCarouselInterval = null;

function initCollectionsCarousel() {
  if (collectionsCarouselInterval) {
    clearInterval(collectionsCarouselInterval);
    collectionsCarouselInterval = null;
  }

  if (window.collectionsCarouselResizeHandler) {
    window.removeEventListener('resize', window.collectionsCarouselResizeHandler);
    window.collectionsCarouselResizeHandler = null;
  }

  const viewport = document.querySelector('.carousel-track-viewport');
  const track = document.getElementById('collections-carousel-track');
  const prevBtn = document.querySelector('.prev-carousel-arrow');
  const nextBtn = document.querySelector('.next-carousel-arrow');

  if (!viewport || !track) return;

  const originalCards = Array.from(track.children);
  if (originalCards.length < 3) return; // Need at least 3 cards to loop nicely

  // Clean up any previously cloned elements to avoid duplication on re-init
  const existingClones = track.querySelectorAll('.cloned-card');
  existingClones.forEach(clone => clone.remove());

  // Re-fetch original cards after clean up
  const cleanOriginalCards = Array.from(track.children);
  const N = cleanOriginalCards.length;

  // Clone 4 items from start and append them
  cleanOriginalCards.slice(0, 4).forEach(card => {
    const clone = card.cloneNode(true);
    clone.classList.add('cloned-card');
    track.appendChild(clone);
  });
  // Clone 4 items from end and prepend them
  cleanOriginalCards.slice(-4).reverse().forEach(card => {
    const clone = card.cloneNode(true);
    clone.classList.add('cloned-card');
    track.insertBefore(clone, track.firstChild);
  });

  let cardWidth = cleanOriginalCards[0].offsetWidth || 290;
  let gap = 24; // Matches CSS gap
  
  function getTranslateX(index) {
    const cardPlusGap = cardWidth + gap;
    return -(index * cardPlusGap);
  }

  let currentIndex = 4;
  let isTransitioning = false;

  // Set initial position
  track.style.transition = 'none';
  track.style.transform = `translateX(${getTranslateX(currentIndex)}px)`;

  // Recalculate card width on resize
  const handleResize = () => {
    const trackCheck = document.getElementById('collections-carousel-track');
    if (!trackCheck) {
      window.removeEventListener('resize', handleResize);
      return;
    }
    cardWidth = cleanOriginalCards[0].offsetWidth || 290;
    track.style.transition = 'none';
    track.style.transform = `translateX(${getTranslateX(currentIndex)}px)`;
  };
  window.collectionsCarouselResizeHandler = handleResize;
  window.addEventListener('resize', handleResize);

  function moveToSlide(index, withTransition = true) {
    if (isTransitioning && withTransition) return;
    if (withTransition) {
      isTransitioning = true;
      track.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    } else {
      track.style.transition = 'none';
    }

    currentIndex = index;
    track.style.transform = `translateX(${getTranslateX(currentIndex)}px)`;
  }

  // Listen to transitionend to check boundary and reset instantly
  const handleTransitionEnd = () => {
    isTransitioning = false;
    if (currentIndex >= N + 4) {
      moveToSlide(4, false);
    } else if (currentIndex <= 3) {
      moveToSlide(N + 3, false);
    }
  };
  track.addEventListener('transitionend', handleTransitionEnd);

  function startAutoplay() {
    if (collectionsCarouselInterval) clearInterval(collectionsCarouselInterval);
    collectionsCarouselInterval = setInterval(() => {
      moveToSlide(currentIndex + 1);
    }, 4000); // Auto scroll every 4 seconds
  }

  // Next / Prev click handlers
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      moveToSlide(currentIndex + 1);
      startAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      moveToSlide(currentIndex - 1);
      startAutoplay();
    });
  }

  // Desktop Mouse Drag Support
  let isDragging = false;
  let startX = 0;

  const handleMouseDown = (e) => {
    if (window.innerWidth <= 768) return;
    isDragging = true;
    startX = e.pageX;
    track.style.transition = 'none';
    clearInterval(collectionsCarouselInterval);
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const currentX = e.pageX;
    const diff = currentX - startX;
    const baseTranslate = getTranslateX(currentIndex);
    track.style.transform = `translateX(${baseTranslate + diff}px)`;
  };

  const handleDragEnd = (e) => {
    if (!isDragging) return;
    isDragging = false;
    const endX = e.pageX || startX;
    const diff = endX - startX;
    
    const threshold = 80;
    if (diff < -threshold) {
      moveToSlide(currentIndex + 1);
    } else if (diff > threshold) {
      moveToSlide(currentIndex - 1);
    } else {
      moveToSlide(currentIndex);
    }
    startAutoplay();
  };

  viewport.addEventListener('mousedown', handleMouseDown);
  viewport.addEventListener('mousemove', handleMouseMove);
  viewport.addEventListener('mouseup', handleDragEnd);
  viewport.addEventListener('mouseleave', handleDragEnd);

  // Mobile Touch Swipe Support
  let touchStartX = 0;
  viewport.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    clearInterval(collectionsCarouselInterval);
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - touchStartX;
    const threshold = 50;

    if (diff < -threshold) {
      moveToSlide(currentIndex + 1);
    } else if (diff > threshold) {
      moveToSlide(currentIndex - 1);
    } else {
      moveToSlide(currentIndex);
    }
    startAutoplay();
  }, { passive: true });

  startAutoplay();
}

// --- 1. SHOP FILTER LIFECYCLE ---
function bindShopFilters(params) {
  const sidebar = document.querySelector('.shop-sidebar');
  if (!sidebar) return;

  const priceSlider = document.getElementById('price-slider');
  const priceSliderVal = document.getElementById('price-slider-val');
  const sortSelect = document.getElementById('sort-select');
  const shopSearchInput = document.getElementById('shop-search-input');
  
  // Realtime Filter function
  const applyFilters = () => {
    let filtered = [...PLANTS];

    // Category check
    const checkedCats = Array.from(sidebar.querySelectorAll('input[name="category"]:checked')).map(c => c.value);
    if (checkedCats.length > 0) {
      filtered = filtered.filter(p => checkedCats.includes(p.category));
    }

    // Sunlight check
    const checkedLights = Array.from(sidebar.querySelectorAll('input[name="light"]:checked')).map(c => c.value);
    if (checkedLights.length > 0) {
      filtered = filtered.filter(p => checkedLights.includes(p.light));
    }

    // Water interval check
    const checkedWater = Array.from(sidebar.querySelectorAll('input[name="water"]:checked')).map(c => c.value);
    if (checkedWater.length > 0) {
      filtered = filtered.filter(p => checkedWater.includes(p.water));
    }

    // Difficulty level check
    const checkedDiffs = Array.from(sidebar.querySelectorAll('input[name="difficulty"]:checked')).map(c => c.value);
    if (checkedDiffs.length > 0) {
      filtered = filtered.filter(p => checkedDiffs.includes(p.difficulty));
    }

    // Toxicity check
    const petSafeChecked = sidebar.querySelector('input[name="petSafe"]:checked');
    if (petSafeChecked) {
      filtered = filtered.filter(p => p.petSafe === true);
    }

    // Price check
    const maxPrice = parseFloat(priceSlider.value);
    filtered = filtered.filter(p => p.price <= maxPrice);

    // Text Search check
    const query = shopSearchInput.value.trim().toLowerCase();
    if (query) {
      filtered = filtered.filter(p => p.name.toLowerCase().includes(query) || p.scientificName.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
    }

    // Apply Sorting
    const sortVal = sortSelect.value;
    if (sortVal === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // popular
      filtered.sort((a, b) => b.rating - a.rating);
    }

    // Re-render
    const grid = document.getElementById('shop-plant-grid');
    if (grid) grid.innerHTML = (_renderPlantGridItems || (() => ''))(filtered);

    // Update count labels
    const countNum = document.getElementById('results-count-num');
    if (countNum) countNum.innerText = filtered.length;
  };

  // Add listeners to price slider
  priceSlider.addEventListener('input', () => {
    priceSliderVal.innerText = `₹${priceSlider.value}`;
    applyFilters();
  });

  // Add listeners to all sidebar inputs
  sidebar.querySelectorAll('input').forEach(input => {
    input.addEventListener('change', applyFilters);
  });

  // Sorting and search inputs
  sortSelect.addEventListener('change', applyFilters);
  shopSearchInput.addEventListener('input', applyFilters);

  // If there's an initial search query in parameters, set search field value and run filter
  if (params.search) {
    shopSearchInput.value = params.search;
  }
  
  if (params.category || params.search) {
    applyFilters();
  }
}

// --- 2. DETAILS PAGE LIFECYCLE ---
function bindDetailsControls(params) {
  const detailContainer = document.querySelector('.detail-info');
  if (!detailContainer) return;

  const plantId = params.id || PLANTS[0].id;
  const plant = PLANTS.find(p => p.id === plantId);

  // Qty selectors
  const qtyMinus = document.getElementById('detail-qty-minus');
  const qtyPlus = document.getElementById('detail-qty-plus');
  const qtyVal = document.getElementById('detail-qty-val');
  
  if (qtyMinus && qtyPlus && qtyVal) {
    qtyMinus.addEventListener('click', () => {
      let current = parseInt(qtyVal.innerText);
      if (current > 1) qtyVal.innerText = current - 1;
    });
    qtyPlus.addEventListener('click', () => {
      let current = parseInt(qtyVal.innerText);
      qtyVal.innerText = current + 1;
    });
  }

  // Add to cart main click
  const addToCartBtn = document.getElementById('detail-add-to-cart');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const quantity = parseInt(qtyVal.innerText);
      addToCart(plant, quantity);
      openCartDrawer();
    });
  }

  // Wishlist toggle main click
  const wishBtn = document.getElementById('detail-wishlist-toggle');
  if (wishBtn) {
    wishBtn.addEventListener('click', () => {
      toggleWishlist(plant);
      const isNowWish = wishBtn.classList.toggle('active');
      const heartIcon = wishBtn.querySelector('i');
      if (heartIcon) {
        heartIcon.className = isNowWish ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      }
    });
  }

  // Review Stars selector
  const starsContainer = document.getElementById('review-stars-selector');
  let selectedRating = 5;
  if (starsContainer) {
    starsContainer.addEventListener('click', (e) => {
      const star = e.target.closest('.star-input-btn');
      if (!star) return;
      
      selectedRating = parseInt(star.dataset.val);
      const stars = Array.from(starsContainer.querySelectorAll('.star-input-btn'));
      stars.forEach((s, idx) => {
        if (idx < selectedRating) {
          s.className = 'fa-solid fa-star star-input-btn';
        } else {
          s.className = 'fa-regular fa-star star-input-btn';
        }
      });
    });
  }

  // Review Submission
  const reviewForm = document.getElementById('plant-review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', () => {
      const name = document.getElementById('review-name-input').value;
      const comment = document.getElementById('review-comment-input').value;
      
      const newReview = {
        user: name,
        rating: selectedRating,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        comment: comment
      };

      plant.reviews.unshift(newReview);
      plant.reviewCount += 1;
      
      // Recalculate average rating
      const sum = plant.reviews.reduce((s, r) => s + r.rating, 0);
      plant.rating = parseFloat((sum / plant.reviews.length).toFixed(1));

      showToast("Review submitted! Thank you for sharing your feedback.");
      
      // Reload details page
      router();
    });
  }

  // Tab switching
  const tabsSection = document.querySelector('.detail-tabs-section');
  if (tabsSection) {
    tabsSection.addEventListener('click', (e) => {
      const tabHeader = e.target.closest('.tab-header');
      if (!tabHeader) return;

      tabsSection.querySelectorAll('.tab-header').forEach(h => h.classList.remove('active'));
      tabsSection.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

      tabHeader.classList.add('active');
      const paneId = tabHeader.dataset.tab;
      document.getElementById(`tab-${paneId}`).classList.add('active');
    });
  }
}

// --- 3. FULL CART PAGE LIFECYCLE ---
function bindCartControls() {
  const table = document.querySelector('.cart-table');
  if (!table) return;

  // Quantity changes & Row removals
  table.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const plantId = btn.dataset.id;
    if (btn.classList.contains('cart-qty-btn-plus')) {
      const item = getCart().find(i => i.id === plantId);
      if (item) {
        updateQuantity(plantId, item.quantity + 1);
        router();
      }
    } else if (btn.classList.contains('cart-qty-btn-minus')) {
      const item = getCart().find(i => i.id === plantId);
      if (item && item.quantity > 1) {
        updateQuantity(plantId, item.quantity - 1);
        router();
      }
    } else if (btn.classList.contains('cart-remove-row-btn')) {
      removeFromCart(plantId);
      router();
    }
  });

  // Clear Cart click
  const clearBtn = document.getElementById('cart-clear-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      clearCart();
      router();
    });
  }

  // Coupon apply logic
  const couponApplyBtn = document.getElementById('cart-coupon-apply');
  const couponInput = document.getElementById('cart-coupon-input');
  const couponFeedback = document.getElementById('coupon-feedback');
  
  if (couponApplyBtn) {
    couponApplyBtn.addEventListener('click', () => {
      const code = couponInput.value.trim().toUpperCase();
      if (code === 'WELCOME10' || code === 'PLANTPARENT') {
        const totals = getCartTotals();
        const discountAmount = Math.round(totals.subtotal * 0.1);
        const finalCost = totals.total - discountAmount;
        
        document.getElementById('cart-total-cost').innerText = `₹${finalCost}`;
        couponFeedback.style.display = 'block';
        couponFeedback.style.color = 'var(--primary-emerald)';
        couponFeedback.innerText = `Coupon Applied: 10% Discount (Save ₹${discountAmount})`;
        showToast("Coupon Applied! Save 10%.");
      } else {
        couponFeedback.style.display = 'block';
        couponFeedback.style.color = 'var(--danger)';
        couponFeedback.innerText = "Invalid Promo Code. Try using WELCOME10.";
      }
    });
  }
}

// --- 4. CHECKOUT PAGE LIFECYCLE (Razorpay Simulation) ---
function bindCheckoutControls() {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  form.addEventListener('submit', () => {
    // Collect shipping addresses
    const shippingDetails = {
      address: document.getElementById('check-address').value,
      city: document.getElementById('check-city').value,
      pincode: document.getElementById('check-pincode').value
    };

    // Open Simulated Razorpay payment Overlay
    const rzpOverlay = document.getElementById('razorpay-sim-modal');
    const rzpTotalText = document.getElementById('rzp-sim-amount');
    const totals = getCartTotals();

    if (rzpOverlay && rzpTotalText) {
      rzpTotalText.innerText = `Amount: ₹${totals.total}`;
      rzpOverlay.classList.add('active');
    }

    // Set up Razorpay simulated buttons listeners
    const rzpClose = document.getElementById('razorpay-sim-close');
    const rzpFailBtn = document.getElementById('rzp-sim-fail');
    const rzpSuccessBtn = document.getElementById('rzp-sim-success');

    // Remove previous listeners using replacement or clone
    const cleanCloseBtn = rzpClose.cloneNode(true);
    const cleanFailBtn = rzpFailBtn.cloneNode(true);
    const cleanSuccessBtn = rzpSuccessBtn.cloneNode(true);
    
    rzpClose.parentNode.replaceChild(cleanCloseBtn, rzpClose);
    rzpFailBtn.parentNode.replaceChild(cleanFailBtn, rzpFailBtn);
    rzpSuccessBtn.parentNode.replaceChild(cleanSuccessBtn, rzpSuccessBtn);

    // Close button
    cleanCloseBtn.addEventListener('click', () => {
      document.getElementById('razorpay-sim-modal').classList.remove('active');
      alert("Payment cancelled. You can change shipping fields or try paying again.");
    });

    // Simulate failure
    cleanFailBtn.addEventListener('click', () => {
      document.getElementById('razorpay-sim-modal').classList.remove('active');
      alert("Razorpay Error: Insufficient funds or bank network offline. Payment failed. Please try again.");
    });

    // Simulate success
    cleanSuccessBtn.addEventListener('click', () => {
      document.getElementById('razorpay-sim-modal').classList.remove('active');
      
      // Perform order creation in state
      const created = createOrder(shippingDetails);
      
      showToast("Payment Authorized! Awaiting root inspection.");
      
      // Redirect to User Dashboard Orders tab
      window.location.hash = `#dashboard?tab=orders`;
    });

    // Tab buttons inside Razorpay simulator
    const methodCard = document.getElementById('method-card');
    const methodUpi = document.getElementById('method-upi');
    const cardDetails = document.getElementById('payment-card-details');
    const upiDetails = document.getElementById('payment-upi-details');

    methodCard.onclick = () => {
      methodCard.classList.add('active');
      methodUpi.classList.remove('active');
      cardDetails.classList.remove('hidden');
      upiDetails.classList.add('hidden');
    };

    methodUpi.onclick = () => {
      methodUpi.classList.add('active');
      methodCard.classList.remove('active');
      upiDetails.classList.remove('hidden');
      cardDetails.classList.add('hidden');
    };
  });
}

// --- 5. ORDER TRACKING LIFECYCLE ---
function bindTrackingControls() {
  const form = document.getElementById('tracking-search-form');
  if (!form) return;

  form.addEventListener('submit', () => {
    const orderId = document.getElementById('tracking-id-input').value.trim();
    window.location.hash = `#tracking?orderId=${encodeURIComponent(orderId)}`;
  });
}

// --- 6. Care Blog Filters ---
function bindBlogFilters() {
  const pillsContainer = document.querySelector('.blog-filters-row');
  if (!pillsContainer) return;

  pillsContainer.addEventListener('click', (e) => {
    const pill = e.target.closest('.blog-filter-pill');
    if (!pill) return;

    pillsContainer.querySelectorAll('.blog-filter-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    const cat = pill.dataset.cat;
    
    // Perform blog items filter
    const cards = document.querySelectorAll('#blog-posts-grid .blog-card');
    cards.forEach(card => {
      const cardCat = card.querySelector('.blog-card-meta span:first-child').innerText;
      if (cat === 'all' || cardCat.toLowerCase().includes(cat.toLowerCase())) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
}

// --- 7. Login Register Toggle Forms ---
function bindAuthToggles() {
  const loginTab = document.getElementById('auth-tab-login');
  const regTab = document.getElementById('auth-tab-register');
  if (!loginTab || !regTab) return;

  const loginPane = document.getElementById('auth-form-login-pane');
  const regPane = document.getElementById('auth-form-register-pane');

  loginTab.onclick = () => {
    loginTab.classList.add('active');
    regTab.classList.remove('active');
    loginPane.classList.remove('hidden');
    regPane.classList.add('hidden');
  };

  regTab.onclick = () => {
    regTab.classList.add('active');
    loginTab.classList.remove('active');
    regPane.classList.remove('hidden');
    loginPane.classList.add('hidden');
  };

  // Password visibility triggers
  document.querySelectorAll('.password-toggle-btn').forEach(btn => {
    btn.onclick = () => {
      const input = btn.parentNode.querySelector('input');
      const icon = btn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fa-regular fa-eye-slash';
      } else {
        input.type = 'password';
        icon.className = 'fa-regular fa-eye';
      }
    };
  });

  // Submit Login
  const loginForm = document.getElementById('auth-login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', () => {
      const email = document.getElementById('login-email').value;
      const pass = document.getElementById('login-password').value;
      
      const success = loginUser(email, pass);
      if (success) window.location.hash = '#dashboard';
    });
  }

  // Submit Register
  const regForm = document.getElementById('auth-register-form');
  if (regForm) {
    regForm.addEventListener('submit', () => {
      const name = document.getElementById('register-name').value;
      const email = document.getElementById('register-email').value;
      const pass = document.getElementById('register-password').value;
      const confirm = document.getElementById('register-confirm').value;

      if (pass !== confirm) {
        alert("Register Error: Passwords do not match. Please verify.");
        return;
      }

      const success = registerUser(name, email, pass);
      if (success) window.location.hash = '#dashboard';
    });
  }
}

// --- 8. User Dashboard & AI Plant quiz ---
function bindDashboardControls(params) {
  const logoutTrigger = document.getElementById('dashboard-logout-trigger');
  if (logoutTrigger) {
    logoutTrigger.onclick = () => {
      logoutUser();
      window.location.hash = '#home';
    };
  }

  // Setup AI Recommendation Quiz flow if active
  if (params.tab === 'ai-rec') {
    const wizard = document.getElementById('ai-quiz-wizard');
    if (!wizard) return;

    let currentStep = 1;
    const quizState = {
      placement: '',
      light: '',
      pets: '',
      difficulty: ''
    };

    const nextBtn = document.getElementById('quiz-next-btn');
    const backBtn = document.getElementById('quiz-back-btn');
    const progressFill = document.getElementById('quiz-progress-fill');

    // Option cards selection click listeners
    wizard.addEventListener('click', (e) => {
      const optionCard = e.target.closest('.quiz-option-card');
      if (!optionCard) return;

      // Select active card
      const stepPane = optionCard.closest('.quiz-step-pane');
      stepPane.querySelectorAll('.quiz-option-card').forEach(c => c.classList.remove('selected'));
      optionCard.classList.add('selected');

      // Save option state
      const key = optionCard.dataset.key;
      const val = optionCard.dataset.val;
      quizState[key] = val;
    });

    const updateStepView = () => {
      // Hide all panes
      wizard.querySelectorAll('.quiz-step-pane').forEach(p => p.classList.remove('active'));

      // Show current step pane
      const currentPane = document.getElementById(`quiz-step-${currentStep}`);
      if (currentPane) currentPane.classList.add('active');

      // Update progress bar
      progressFill.style.width = `${currentStep * 25}%`;

      // Update button labels
      backBtn.disabled = currentStep === 1;
      
      if (currentStep === 4) {
        nextBtn.innerHTML = `Get AI Recommendations <i class="fa-solid fa-wand-magic-sparkles"></i>`;
      } else {
        nextBtn.innerHTML = `Next Step <i class="fa-solid fa-arrow-right"></i>`;
      }
    };

    nextBtn.addEventListener('click', () => {
      // Validate option selected for current step
      const activePane = wizard.querySelector(`.quiz-step-pane[data-step="${currentStep}"]`);
      const selected = activePane.querySelector('.quiz-option-card.selected');

      if (!selected) {
        alert("Please select one of the greenhouse options before proceeding.");
        return;
      }

      if (currentStep < 4) {
        currentStep++;
        updateStepView();
      } else {
        // Run AI match rules
        runRecommendationEngine();
      }
    });

    backBtn.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        updateStepView();
      }
    });

    // Recommendations processing engine
    const runRecommendationEngine = () => {
      // Hide controls and show loading
      document.getElementById('quiz-controls-panel').style.display = 'none';
      wizard.querySelectorAll('.quiz-step-pane').forEach(p => p.classList.remove('active'));
      document.getElementById('quiz-step-loading').classList.add('active');
      progressFill.style.width = '95%';

      setTimeout(() => {
        // Hide loading
        document.getElementById('quiz-step-loading').classList.remove('active');
        progressFill.style.width = '100%';

        // Filter algorithm matching catalog
        let matched = [...PLANTS];

        // Match Indoor/Outdoor placement
        if (quizState.placement === 'Indoor') {
          matched = matched.filter(p => p.category === 'Indoor' || p.category === 'Rare Plants');
        } else if (quizState.placement === 'Outdoor') {
          matched = matched.filter(p => p.category === 'Outdoor' || p.category === 'Succulents & Cacti');
        }

        // Match Sunlight level
        matched = matched.filter(p => p.light === quizState.light);

        // Match pet-safety
        if (quizState.pets === 'safe') {
          matched = matched.filter(p => p.petSafe === true);
        }

        // Match care difficulty level
        matched = matched.filter(p => p.difficulty === quizState.difficulty);

        // Fallback: If no strict matches exist, provide 2 general recommendations
        if (matched.length === 0) {
          matched = [
            PLANTS.find(p => p.id === 'snake-plant-laurentii'),
            PLANTS.find(p => p.id === 'zebra-haworthia')
          ].filter(Boolean);
        }

        // Construct recommendations HTML
        const resultsGrid = document.getElementById('ai-rec-results-grid');
        resultsGrid.innerHTML = matched.map(plant => `
          <div class="plant-card" data-id="${plant.id}">
            <div class="plant-card-media" style="aspect-ratio: 1/1;">
              <a href="#details?id=${plant.id}">
                <img src="${plant.image}" alt="${plant.name}" class="plant-card-img">
              </a>
            </div>
            <div class="plant-card-content" style="padding: 16px;">
              <span class="badge-payment" style="background-color: #e0f2fe; color: #0369a1; font-size: 0.65rem; margin-bottom: 6px; display: inline-block;">${plant.difficulty}</span>
              <a href="#details?id=${plant.id}" class="plant-card-title" style="font-size: 0.95rem; margin-bottom: 6px;">${plant.name}</a>
              <div class="plant-card-price-row">
                <span class="price-current" style="font-size: 1rem;">₹${plant.price}</span>
                <button class="plant-card-cart-btn add-to-cart-btn" data-id="${plant.id}" style="width: 30px; height: 30px;"><i class="fa-solid fa-plus" style="font-size: 0.75rem;"></i></button>
              </div>
            </div>
          </div>
        `).join('');

        // Show results pane
        document.getElementById('quiz-step-results').classList.add('active');
        
        // Retake listener
        document.getElementById('quiz-retake-btn').onclick = () => {
          currentStep = 1;
          // reset option selections
          wizard.querySelectorAll('.quiz-option-card').forEach(c => c.classList.remove('selected'));
          document.getElementById('quiz-step-results').classList.remove('active');
          document.getElementById('quiz-controls-panel').style.display = 'flex';
          updateStepView();
        };

      }, 1500); // 1.5 seconds mock computational delay
    };
  }
}

// --- 9. BOOTSTRAPPING APPLICATION ---
function applyBranding() {
  document.title = `${CONFIG.nurseryName} | Premium Plants & Botanical Sanctuary`;
  
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', `Shop premium indoor, outdoor, and rare plants at ${CONFIG.nurseryName}. Nature-inspired design, custom plant recommendations, expert care advice, and secure ordering.`);
  }
  const authorMeta = document.querySelector('meta[name="author"]');
  if (authorMeta) {
    authorMeta.setAttribute('content', CONFIG.nurseryName);
  }

  const headerLogoContainer = document.getElementById('header-logo-container');
  if (headerLogoContainer) {
    headerLogoContainer.innerHTML = `
      <img src="${CONFIG.logoPath}" alt="${CONFIG.nurseryName} Logo" class="header-logo-img" width="48" height="48">
      <div class="logo-text">
        <span class="brand-title">${CONFIG.nurseryShortName}</span>
        <span class="brand-subtitle">Nursery</span>
      </div>
    `;
  }

  const mobileLogo = document.querySelector('.mobile-logo-img');
  if (mobileLogo) {
    mobileLogo.src = CONFIG.logoPath;
    mobileLogo.alt = `${CONFIG.nurseryName} Logo`;
  }

  const rzpLogo = document.querySelector('.rzp-logo');
  if (rzpLogo) {
    rzpLogo.src = CONFIG.logoPath;
    rzpLogo.alt = `${CONFIG.nurseryName} logo`;
  }
  const rzpMerchantName = document.querySelector('.rzp-merchant-info h4');
  if (rzpMerchantName) {
    rzpMerchantName.textContent = CONFIG.nurseryName;
  }

  const footerLogo = document.querySelector('.footer-logo');
  if (footerLogo) {
    footerLogo.innerHTML = `
      <img src="${CONFIG.logoPath}" alt="${CONFIG.nurseryName} Logo" class="footer-logo-img" width="48" height="48" loading="lazy" decoding="async">
      <div>
        <h3>${CONFIG.nurseryName}</h3>
        <p>${CONFIG.tagline}</p>
      </div>
    `;
  }

  const brandPitch = document.querySelector('.brand-pitch');
  if (brandPitch) {
    brandPitch.textContent = `Bringing premium, hand-nurtured plants and nature-inspired aesthetics straight from our greenhouse to your living space. We cultivate green dreams.`;
  }

  const connectLinks = document.querySelector('.nursery-connect-links');
  if (connectLinks) {
    let linksHtml = '';
    if (CONFIG.whatsappLink) {
      linksHtml += `<a href="${CONFIG.whatsappLink}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Catalog"><i class="fa-brands fa-whatsapp"></i></a>`;
    }
    if (CONFIG.instagramLink) {
      linksHtml += `<a href="${CONFIG.instagramLink}" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>`;
    }
    if (CONFIG.youtubeLink) {
      linksHtml += `<a href="${CONFIG.youtubeLink}" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>`;
    }
    if (CONFIG.facebookLink) {
      linksHtml += `<a href="${CONFIG.facebookLink}" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fa-brands fa-facebook"></i></a>`;
    }
    if (CONFIG.pinterestLink) {
      linksHtml += `<a href="${CONFIG.pinterestLink}" target="_blank" rel="noopener noreferrer" aria-label="Pinterest"><i class="fa-brands fa-pinterest"></i></a>`;
    }
    connectLinks.innerHTML = linksHtml;
  }

  const footerCopyright = document.querySelector('.footer-bottom p:first-child');
  if (footerCopyright) {
    footerCopyright.innerHTML = `&copy; 2026 ${CONFIG.nurseryName}. All rights reserved. Hand-cultivated with love.`;
  }

  const whatsappFloat = document.querySelector('.whatsapp-float-btn');
  if (whatsappFloat) {
    whatsappFloat.href = CONFIG.whatsappLink;
  }
}

// Function to set hero slider images based on screen size
export function setHeroSliderImages() {
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length === 0) return; // Don't run if slides aren't on the page

  const isMobile = window.innerWidth <= 768;

  slides.forEach(slide => {
    const desktopImg = slide.dataset.desktopImg;
    const mobileImg = slide.dataset.mobileImg;

    if (isMobile && mobileImg) {
      slide.style.backgroundImage = `url('${mobileImg}')`;
    } else {
      slide.style.backgroundImage = `url('${desktopImg}')`;
    }
  });
}
  
// Initial call and event listener for window resize
// We will call setHeroSliderImages from the router after the page is rendered.
window.addEventListener('resize', setHeroSliderImages);

document.addEventListener('DOMContentLoaded', () => {
  // Apply brand identity from configuration
  applyBranding();

  // Setup global and page event listeners
  initGlobalEventListeners();
  initMegaMenu();
  
  // Initial sync UI
  syncUI();

  // Initialize interactive botanical chatbot after page loads
  window.addEventListener('load', () => {
    import('./chatbot.js').then(mod => {
      mod.initChatbot();
    });
  });
});
