// THAI GREEN NURSERY - USER DASHBOARD PAGE VIEW
import { getCurrentUser, getWishlist } from '../store.js';
import { PLANTS } from '../data.js?v=1.1.2';

export default function renderDashboard(urlParams = {}) {
  const user = getCurrentUser();
  const activeTab = urlParams.tab || 'profile'; // profile, orders, wishlist, ai-rec

  if (!user.isLoggedIn) {
    return `
      <div class="container" style="padding: 80px 0; text-align: center;">
        <div style="max-width: 460px; margin: 0 auto; color: var(--sage);">
          <i class="fa-solid fa-lock" style="font-size: 4.5rem; margin-bottom: 20px; opacity: 0.3;"></i>
          <h2>Access Restricted</h2>
          <p style="margin: 14px 0 28px 0;">Please log in or register a new account to view your botanical dashboard, track orders, and save your wishlist.</p>
          <a href="#auth?mode=login" class="btn btn-primary">Login / Register</a>
        </div>
      </div>
    `;
  }

  // Helper to determine tab class
  const getTabClass = (tabName) => activeTab === tabName ? 'active' : '';

  // Generate Tab Content HTML
  let tabContentHtml = '';

  if (activeTab === 'profile') {
    tabContentHtml = `
      <div style="animation: fadeIn 0.3s ease;">
        <div class="dashboard-welcome-banner">
          <div>
            <h2>Hello, ${user.name}!</h2>
            <p>Welcome to your personal botanical space. Nurture your home, one leaf at a time.</p>
          </div>
          <i class="fa-solid fa-leaf" style="font-size: 3.5rem; color: var(--primary-emerald); opacity: 0.4;"></i>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
          <div style="background-color: var(--white); border: 1px solid var(--border-light); border-radius: var(--border-radius); padding: 24px;">
            <h4 style="margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;"><i class="fa-regular fa-id-card"></i> Profile Details</h4>
            <p style="font-size: 0.9rem; margin-bottom: 8px;"><strong>Name:</strong> ${user.name}</p>
            <p style="font-size: 0.9rem; margin-bottom: 16px;"><strong>Email:</strong> ${user.email}</p>
            <a href="#dashboard?tab=profile" onclick="alert('Profile updates are simulated in mock session.');" class="btn btn-outline btn-sm">Edit Details</a>
          </div>
          <div style="background-color: var(--white); border: 1px solid var(--border-light); border-radius: var(--border-radius); padding: 24px;">
            <h4 style="margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;"><i class="fa-solid fa-seedling"></i> Garden Club Tier</h4>
            <p style="font-size: 0.9rem; margin-bottom: 8px;"><strong>Level:</strong> Sprouts Member</p>
            <p style="font-size: 0.9rem; margin-bottom: 16px;"><strong>Points Accumulation:</strong> 340 points</p>
            <span class="badge-payment" style="background-color: #d1fae5; color: #065f46; font-size: 0.7rem;">5% Off Active discount</span>
          </div>
        </div>
      </div>
    `;
  } 
  
  else if (activeTab === 'orders') {
    if (user.orders.length === 0) {
      tabContentHtml = `
        <div class="text-center" style="padding: 40px; color: var(--sage); animation: fadeIn 0.3s ease;">
          <i class="fa-solid fa-box-open" style="font-size: 3rem; margin-bottom: 14px; opacity: 0.5;"></i>
          <h3>No Orders Placed Yet</h3>
          <p style="margin: 8px 0 20px 0;">Your botanical shopping list is clear. Add plants to your cart and make your first order!</p>
          <a href="#shop" class="btn btn-primary btn-sm">Start Shopping</a>
        </div>
      `;
    } else {
      const ordersRows = user.orders.map(order => `
        <tr>
          <td style="font-weight: 700; color: var(--primary-emerald);">${order.id}</td>
          <td>${order.date}</td>
          <td style="font-weight: 600;">₹${order.total}</td>
          <td><span class="status-tag ${order.status}">${order.status}</span></td>
          <td>
            <a href="#tracking?orderId=${order.id}" class="btn btn-outline btn-sm" style="padding: 4px 12px; font-size: 0.7rem;">Track <i class="fa-solid fa-map-location-dot"></i></a>
          </td>
        </tr>
      `).join('');

      tabContentHtml = `
        <div style="background-color: var(--white); border: 1px solid var(--border-light); border-radius: var(--border-radius); overflow: hidden; animation: fadeIn 0.3s ease;">
          <table class="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Placement Date</th>
                <th>Total Paid</th>
                <th>Shipment Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${ordersRows}
            </tbody>
          </table>
        </div>
      `;
    }
  } 
  
  else if (activeTab === 'wishlist') {
    const wishlist = getWishlist();

    if (wishlist.length === 0) {
      tabContentHtml = `
        <div class="text-center" style="padding: 40px; color: var(--sage); animation: fadeIn 0.3s ease;">
          <i class="fa-regular fa-heart" style="font-size: 3rem; margin-bottom: 14px; opacity: 0.5;"></i>
          <h3>Wishlist is Empty</h3>
          <p style="margin: 8px 0 20px 0;">Bookmark plants while browsing the shop to keep tabs on them here.</p>
          <a href="#shop" class="btn btn-primary btn-sm">Browse Catalog</a>
        </div>
      `;
    } else {
      const wishlistCardsHtml = wishlist.map(item => `
        <div class="plant-card" data-id="${item.id}" style="animation: fadeIn 0.3s ease;">
          <div class="plant-card-media">
            <button class="plant-card-wishlist-btn active" data-id="${item.id}" aria-label="Remove from Wishlist">
              <i class="fa-solid fa-heart"></i>
            </button>
            <a href="#details?id=${item.id}">
              <img src="${item.image}" alt="${item.name}" class="plant-card-img" loading="lazy" width="400" height="500">
            </a>
          </div>
          <div class="plant-card-content">
            <span class="plant-card-category">${item.category}</span>
            <a href="#details?id=${item.id}" class="plant-card-title">${item.name}</a>
            <div class="plant-card-price-row">
              <span class="price-current">₹${item.price}</span>
              <button class="plant-card-cart-btn add-to-cart-btn" data-id="${item.id}" aria-label="Add to Cart">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        </div>
      `).join('');

      tabContentHtml = `
        <div class="plant-grid" style="grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));">
          ${wishlistCardsHtml}
        </div>
      `;
    }
  } 
  
  else if (activeTab === 'ai-rec') {
    // Renders the AI Plant Recommendation multi-step Quiz
    tabContentHtml = `
      <div class="ai-quiz-wizard" id="ai-quiz-wizard" style="animation: fadeIn 0.3s ease;">
        <div class="text-center" style="margin-bottom: 24px;">
          <h3 style="font-family: var(--font-sans); font-size: 1.5rem; font-weight: 700; margin-bottom: 6px;">AI Botanical Recommendation Advisor</h3>
          <p style="color: var(--sage); font-size: 0.9rem;">Answer 4 simple greenhouse questions and discover your perfect plant companions.</p>
        </div>

        <!-- Progress bar indicator -->
        <div class="progress-bar-container">
          <div class="progress-bar-fill" id="quiz-progress-fill" style="width: 25%;"></div>
        </div>

        <!-- Step 1 Pane: Placement -->
        <div class="quiz-step-pane active" id="quiz-step-1" data-step="1">
          <h4 class="text-center" style="font-family: var(--font-sans); font-size: 1.15rem; font-weight: 700;">Question 1: Where will your plant live?</h4>
          <div class="quiz-options-grid">
            <div class="quiz-option-card" data-key="placement" data-val="Indoor">
              <i class="fa-solid fa-house-laptop"></i>
              <h4>Indoor Room</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">Living rooms, offices, bedrooms with standard windows</p>
            </div>
            <div class="quiz-option-card" data-key="placement" data-val="Outdoor">
              <i class="fa-solid fa-cloud-sun"></i>
              <h4>Outdoor / Balcony</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">Open balconies, yards, patios exposed to fresh air</p>
            </div>
          </div>
        </div>

        <!-- Step 2 Pane: Sunlight -->
        <div class="quiz-step-pane" id="quiz-step-2" data-step="2">
          <h4 class="text-center" style="font-family: var(--font-sans); font-size: 1.15rem; font-weight: 700;">Question 2: How much sunlight does that spot receive?</h4>
          <div class="quiz-options-grid">
            <div class="quiz-option-card" data-key="light" data-val="Low Light">
              <i class="fa-solid fa-moon"></i>
              <h4>Low Light</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">North-facing windows, corners, moderate artificial bulbs</p>
            </div>
            <div class="quiz-option-card" data-key="light" data-val="Medium">
              <i class="fa-solid fa-cloud-sun"></i>
              <h4>Medium / Indirect</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">Dappled window shade, east-facing light, bright ambient rooms</p>
            </div>
            <div class="quiz-option-card" data-key="light" data-val="Bright Indirect">
              <i class="fa-solid fa-sun"></i>
              <h4>Bright Indirect / Direct</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">South or west windows, balconies receiving hot morning sun</p>
            </div>
          </div>
        </div>

        <!-- Step 3 Pane: Pets -->
        <div class="quiz-step-pane" id="quiz-step-3" data-step="3">
          <h4 class="text-center" style="font-family: var(--font-sans); font-size: 1.15rem; font-weight: 700;">Question 3: Do you have pets (dogs or cats)?</h4>
          <div class="quiz-options-grid">
            <div class="quiz-option-card" data-key="pets" data-val="safe">
              <i class="fa-solid fa-paw"></i>
              <h4>Yes, I need Pet-Safe Plants</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">Non-toxic species if accidentally chewed or ingested</p>
            </div>
            <div class="quiz-option-card" data-key="pets" data-val="any">
              <i class="fa-solid fa-shield-cat" style="opacity: 0.5;"></i>
              <h4>No / Toxicity is not an issue</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">Any plants, will place out of reach of pets if needed</p>
            </div>
          </div>
        </div>

        <!-- Step 4 Pane: Difficulty -->
        <div class="quiz-step-pane" id="quiz-step-4" data-step="4">
          <h4 class="text-center" style="font-family: var(--font-sans); font-size: 1.15rem; font-weight: 700;">Question 4: What is your level of plant experience?</h4>
          <div class="quiz-options-grid">
            <div class="quiz-option-card" data-key="difficulty" data-val="Beginner-friendly">
              <i class="fa-solid fa-seedling"></i>
              <h4>Beginner Parent</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">Resilient plants that tolerate occasional forgotten waterings</p>
            </div>
            <div class="quiz-option-card" data-key="difficulty" data-val="Moderate">
              <i class="fa-solid fa-hands-holding"></i>
              <h4>Moderate Hobbyist</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">Can manage basic rules (humidity checks, weekly water)</p>
            </div>
            <div class="quiz-option-card" data-key="difficulty" data-val="Advanced">
              <i class="fa-solid fa-wand-magic-sparkles"></i>
              <h4>Advanced Collector</h4>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 8px;">Ready to manage picky rare species requiring fine control</p>
            </div>
          </div>
        </div>

        <!-- Step 5 Panel: Loading recommendations state -->
        <div class="quiz-step-pane text-center" id="quiz-step-loading" style="padding: 40px 0;">
          <div class="spinner" style="margin: 0 auto 16px auto;"></div>
          <h3>AI Engine Analyzing Greenhouse Catalog...</h3>
          <p style="color: var(--sage);">Matching botanical requirements and soil properties...</p>
        </div>

        <!-- Step 6 Panel: Results -->
        <div class="quiz-step-pane" id="quiz-step-results">
          <h4 style="font-family: var(--font-sans); font-size: 1.2rem; font-weight: 700; margin-bottom: 20px; text-align: center;"><i class="fa-solid fa-wand-magic-sparkles" style="color: var(--primary-emerald);"></i> Match Results For Your Space</h4>
          
          <div class="plant-grid" id="ai-rec-results-grid" style="grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); margin-bottom: 24px;">
            <!-- Matches injected dynamically by app.js/quiz-engine -->
          </div>

          <div style="text-align: center; border-top: 1px solid var(--border-light); padding-top: 24px;">
            <button class="btn btn-outline btn-sm" id="quiz-retake-btn"><i class="fa-solid fa-rotate-left"></i> Retake Advisor Quiz</button>
          </div>
        </div>

        <!-- Controls buttons -->
        <div class="quiz-controls-row" id="quiz-controls-panel">
          <button class="btn btn-outline btn-sm" id="quiz-back-btn" disabled>Back</button>
          <button class="btn btn-primary btn-sm" id="quiz-next-btn">Next Step <i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </div>
    `;
  }

  return `
    <div class="container" style="padding-top: 30px;">
      <h1 style="margin-bottom: 30px;">Botanical Dashboard</h1>

      <div class="dashboard-layout">
        
        <!-- Sidebar Navigation Menu -->
        <aside class="dashboard-sidebar-menu">
          <nav>
            <a href="#dashboard?tab=profile" class="dashboard-menu-link ${getTabClass('profile')}"><i class="fa-regular fa-user"></i> My Profile</a>
            <a href="#dashboard?tab=orders" class="dashboard-menu-link ${getTabClass('orders')}"><i class="fa-solid fa-box"></i> Order History</a>
            <a href="#dashboard?tab=wishlist" class="dashboard-menu-link ${getTabClass('wishlist')}"><i class="fa-regular fa-heart"></i> My Wishlist</a>
            <a href="#dashboard?tab=ai-rec" class="dashboard-menu-link ${getTabClass('ai-rec')}"><i class="fa-solid fa-robot"></i> AI Advisor Quiz</a>
            <button id="dashboard-logout-trigger" class="dashboard-menu-link" style="width: 100%; border: none; background: none; text-align: left; color: var(--danger); cursor: pointer; border-top: 1px solid var(--border-light); margin-top: 12px; padding-top: 12px;"><i class="fa-solid fa-arrow-right-from-bracket"></i> Logout</button>
          </nav>
        </aside>

        <!-- Main Dashboard content pane -->
        <section class="dashboard-content-main" id="dashboard-content-pane">
          ${tabContentHtml}
        </section>

      </div>
    </div>
  `;
}
