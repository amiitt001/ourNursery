// THAI GREEN NURSERY - HOME PAGE VIEW
import { PLANTS, CATEGORIES, TESTIMONIALS } from '../data.js';
import { isWishlisted } from '../store.js';
import { CONFIG } from '../config.js';

export default function renderHome() {
  // Get trending/popular plants for the grid
  const trendingPlants = PLANTS.slice(0, 4);

  // Generate Categories HTML
  const categoriesHtml = CATEGORIES.map(cat => `
    <a href="#shop?category=${encodeURIComponent(cat.id)}" class="category-card">
      <img src="${cat.image}" alt="${cat.name}" class="category-bg-img" loading="lazy">
      <div class="category-overlay"></div>
      <div class="category-info">
        <span>${cat.count} Species</span>
        <h3>${cat.name}</h3>
      </div>
    </a>
  `).join('');

  // Generate Trending Plants HTML
  const plantCardsHtml = trendingPlants.map(plant => {
    const activeWish = isWishlisted(plant.id) ? 'active' : '';
    const heartIcon = isWishlisted(plant.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
    
    // Check badges
    let badgesHtml = '';
    if (plant.badges && plant.badges.length > 0) {
      badgesHtml = `<div class="plant-card-badges">` + 
        plant.badges.map(b => `<span class="plant-badge ${b}">${b}</span>`).join('') + 
        `</div>`;
    }

    // Price formatting
    const priceHtml = plant.oldPrice 
      ? `<span class="price-current">₹${plant.price}</span><span class="price-old">₹${plant.oldPrice}</span>` 
      : `<span class="price-current">₹${plant.price}</span>`;

    return `
      <div class="plant-card" data-id="${plant.id}">
        <div class="plant-card-media">
          ${badgesHtml}
          <button class="plant-card-wishlist-btn ${activeWish}" data-id="${plant.id}" aria-label="Add to Wishlist">
            <i class="${heartIcon}"></i>
          </button>
          <a href="#details?id=${plant.id}">
            <img src="${plant.image}" alt="${plant.name}" class="plant-card-img" loading="lazy">
          </a>
        </div>
        <div class="plant-card-content">
          <span class="plant-card-category">${plant.category}</span>
          <a href="#details?id=${plant.id}" class="plant-card-title">${plant.name}</a>
          <div class="plant-card-rating">
            <i class="fa-solid fa-star"></i>
            <span>${plant.rating} (${plant.reviewCount} reviews)</span>
          </div>
          <div class="plant-card-price-row">
            <div class="plant-card-prices">
              ${priceHtml}
            </div>
            <button class="plant-card-cart-btn add-to-cart-btn" data-id="${plant.id}" aria-label="Add to Cart">
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Generate Testimonials HTML
  const testimonialsHtml = TESTIMONIALS.map(t => {
    const starsHtml = Array(t.rating).fill('<i class="fa-solid fa-star"></i>').join('');
    return `
      <div class="review-item">
        <div class="review-stars">
          ${starsHtml}
        </div>
        <p class="review-text">"${t.text}"</p>
        <div class="review-author">
          <img src="${t.avatar}" alt="${t.user}" class="review-avatar" loading="lazy">
          <div class="author-info">
            <h4>${t.user}</h4>
            <p>${t.date}</p>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Generate Social Cards dynamically based on defined links in CONFIG
  const socialCards = [];
  
  if (CONFIG.instagramLink) {
    socialCards.push(`
      <a href="${CONFIG.instagramLink}" target="_blank" rel="noopener noreferrer" class="nursery-card-link">
        <div class="contact-card" style="padding: 30px; border-radius: 16px; align-items: center; gap: 20px; height: 100%;">
          <div style="background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); width: 60px; height: 60px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: var(--white); font-size: 2rem; flex-shrink: 0;">
            <i class="fa-brands fa-instagram" style="background: transparent; width: auto; height: auto; border-radius: 0; color: white;"></i>
          </div>
          <div style="text-align: left;">
            <h4 style="margin: 0 0 6px 0;">Instagram Feed</h4>
            <p style="margin: 0; font-size: 0.85rem; color: var(--sage); line-height: 1.4;">Follow our Instagram feed for beautiful plant aesthetics, setup ideas, and daily growth updates.</p>
          </div>
        </div>
      </a>
    `);
  }

  if (CONFIG.whatsappLink) {
    socialCards.push(`
      <a href="${CONFIG.whatsappLink}" target="_blank" rel="noopener noreferrer" class="nursery-card-link">
        <div class="contact-card" style="padding: 30px; border-radius: 16px; align-items: center; gap: 20px; height: 100%; border: 1px solid rgba(37, 211, 102, 0.3);">
          <div style="background: #25D366; width: 60px; height: 60px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: var(--white); font-size: 2rem; flex-shrink: 0;">
            <i class="fa-brands fa-whatsapp" style="background: transparent; width: auto; height: auto; border-radius: 0; color: white;"></i>
          </div>
          <div style="text-align: left;">
            <h4 style="margin: 0 0 6px 0;">WhatsApp Catalog</h4>
            <p style="margin: 0; font-size: 0.85rem; color: var(--sage); line-height: 1.4;">Browse our extensive botanical collection, check real-time stock, and order directly on WhatsApp.</p>
          </div>
        </div>
      </a>
    `);
  }

  if (CONFIG.youtubeLink) {
    socialCards.push(`
      <a href="${CONFIG.youtubeLink}" target="_blank" rel="noopener noreferrer" class="nursery-card-link">
        <div class="contact-card" style="padding: 30px; border-radius: 16px; align-items: center; gap: 20px; height: 100%;">
          <div style="background: #ff0000; width: 60px; height: 60px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: var(--white); font-size: 2rem; flex-shrink: 0;">
            <i class="fa-brands fa-youtube" style="background: transparent; width: auto; height: auto; border-radius: 0; color: white;"></i>
          </div>
          <div style="text-align: left;">
            <h4 style="margin: 0 0 6px 0;">YouTube Channel</h4>
            <p style="margin: 0; font-size: 0.85rem; color: var(--sage); line-height: 1.4;">Subscribe to our channel for nursery walkthroughs, plant propagation tutorials, and expert horticultural guides.</p>
          </div>
        </div>
      </a>
    `);
  }

  if (CONFIG.facebookLink) {
    socialCards.push(`
      <a href="${CONFIG.facebookLink}" target="_blank" rel="noopener noreferrer" class="nursery-card-link">
        <div class="contact-card" style="padding: 30px; border-radius: 16px; align-items: center; gap: 20px; height: 100%;">
          <div style="background: #1877F2; width: 60px; height: 60px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: var(--white); font-size: 2rem; flex-shrink: 0;">
            <i class="fa-brands fa-facebook-f" style="background: transparent; width: auto; height: auto; border-radius: 0; color: white;"></i>
          </div>
          <div style="text-align: left;">
            <h4 style="margin: 0 0 6px 0;">Facebook Page</h4>
            <p style="margin: 0; font-size: 0.85rem; color: var(--sage); line-height: 1.4;">Join our Facebook community for news updates, sales events, and interactive plant discussions.</p>
          </div>
        </div>
      </a>
    `);
  }

  if (CONFIG.pinterestLink) {
    socialCards.push(`
      <a href="${CONFIG.pinterestLink}" target="_blank" rel="noopener noreferrer" class="nursery-card-link">
        <div class="contact-card" style="padding: 30px; border-radius: 16px; align-items: center; gap: 20px; height: 100%;">
          <div style="background: #BD081C; width: 60px; height: 60px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: var(--white); font-size: 2rem; flex-shrink: 0;">
            <i class="fa-brands fa-pinterest-p" style="background: transparent; width: auto; height: auto; border-radius: 0; color: white;"></i>
          </div>
          <div style="text-align: left;">
            <h4 style="margin: 0 0 6px 0;">Pinterest Boards</h4>
            <p style="margin: 0; font-size: 0.85rem; color: var(--sage); line-height: 1.4;">Pin and save our beautiful plant collections, landscape designs, and propagation boards.</p>
          </div>
        </div>
      </a>
    `);
  }

  const socialCardsHtml = socialCards.join('');

  return `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-bg-blob"></div>
      <div class="hero-content">
        <span class="hero-tagline"><i class="fa-solid fa-leaf"></i> Cultivating Premium Botanical Spaces</span>
        <h1>Nurture Your Home With Living Art</h1>
        <p>Explore our carefully curated collection of healthy, nursery-grown houseplants, rare foliage, and custom care accessories delivered directly to your doorstep.</p>
        <div class="hero-buttons">
          <a href="#shop" class="btn btn-primary">Shop Our Plants</a>
          <a href="#dashboard?tab=ai-rec" class="btn btn-outline" style="border-color: var(--white); color: var(--white);">AI Recommendation Quiz</a>
        </div>
      </div>
      <div class="hero-image-container">
        <!-- Floating Glassmorphic Details Card -->
        <div style="background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 20px; padding: 30px; box-shadow: var(--shadow-lg); color: var(--white); max-width: 380px; width: 100%; animation: float 6s ease-in-out infinite;">
          <h3 style="font-family: var(--font-sans); color: var(--white); font-size: 1.4rem; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;"><i class="fa-solid fa-award" style="color: #a7f3d0;"></i> Care Guarantee</h3>
          <p style="font-size: 0.9rem; color: var(--sand-warm); margin-bottom: 20px; line-height: 1.5; text-align: left;">${CONFIG.locationDescription}</p>
          
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 20px;">
            <div style="text-align: center;">
              <span style="font-size: 1.5rem; font-weight: 700; color: #a7f3d0; display: block;">100%</span>
              <span style="font-size: 0.75rem; color: var(--sage-light); font-weight: 600; text-transform: uppercase;">Organic Soil</span>
            </div>
            <div style="text-align: center;">
              <span style="font-size: 1.5rem; font-weight: 700; color: #a7f3d0; display: block;">Secure</span>
              <span style="font-size: 0.75rem; color: var(--sage-light); font-weight: 600; text-transform: uppercase;">Transit Box</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Curated Categories -->
    <section class="section-padding">
      <div class="container">
        <div class="section-header">
          <h2>Browse By Botanical Family</h2>
          <p>Carefully selected categories tailored to match your specific home architecture and styling needs.</p>
        </div>
        <div class="category-grid">
          ${categoriesHtml}
        </div>
      </div>
    </section>

    <!-- AI Recommendation Banner CTA -->
    <section class="container">
      <div class="ai-rec-banner">
        <div class="ai-rec-text">
          <h2>Confused About Which Plant Suits Your Space?</h2>
          <p>Answer a few simple questions about your sunlight conditions, pet ownership, and watering habits, and our smart recommendation assistant will construct your ideal botanical roadmap.</p>
          <a href="#dashboard?tab=ai-rec" class="btn btn-outline" style="border-color: var(--sand-warm); color: var(--sand-warm);">Start AI Advisor <i class="fa-solid fa-robot"></i></a>
        </div>
        <div class="ai-rec-icon">
          <i class="fa-solid fa-microchip"></i>
        </div>
      </div>
    </section>

    <!-- Featured Trending Plants -->
    <section class="section-padding">
      <div class="container">
        <div class="section-header">
          <h2>Trending Botanical Additions</h2>
          <p>Nursery favorites and collector items currently flying off our greenhouse shelves.</p>
        </div>
        <div class="plant-grid">
          ${plantCardsHtml}
        </div>
        <div class="text-center" style="margin-top: 48px;">
          <a href="#shop" class="btn btn-outline">Explore All Products <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    </section>

    <!-- Why Choose Thai Green Nursery (Value Propositions) -->
    <section class="section-padding" style="background-color: var(--sage-light);">
      <div class="container">
        <div class="section-header">
          <h2>The Greenhouse Standard</h2>
          <p>We pride ourselves on offering a premium purchasing experience from soil selection to safe packaging.</p>
        </div>
        <div class="category-grid" style="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));">
          <div class="contact-card" style="flex-direction: column; text-align: center; align-items: center;">
            <i class="fa-solid fa-truck-ramp-box"></i>
            <h4 style="margin: 14px 0 8px 0;">Sturdy Transit Box</h4>
            <p style="font-size: 0.9rem;">Custom-engineered boxes insulate root structures and prevent leaves from bruising during shipping.</p>
          </div>
          <div class="contact-card" style="flex-direction: column; text-align: center; align-items: center;">
            <i class="fa-solid fa-hand-holding-heart"></i>
            <h4 style="margin: 14px 0 8px 0;">Greenhouse Raised</h4>
            <p style="font-size: 0.9rem;">Every single plant is nurtured by hand using premium, nutrient-packed organic substrates.</p>
          </div>
          <div class="contact-card" style="flex-direction: column; text-align: center; align-items: center;">
            <i class="fa-solid fa-briefcase-medical"></i>
            <h4 style="margin: 14px 0 8px 0;">Lifelong Botanical Help</h4>
            <p style="font-size: 0.9rem;">Purchase includes continuous digital consultation access with our care experts.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Social Community Links Section -->
    <section class="section-padding" style="background-color: var(--white); border-top: 1px solid var(--border-light); border-bottom: 1px solid var(--border-light);">
      <div class="container">
        <div class="section-header">
          <h2>Grow With Us Online</h2>
          <p>Join our thriving botanical family on social media for daily care tips, nursery walkthroughs, and first access to rare plant restocks.</p>
        </div>
        <div class="category-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; max-width: 1200px; margin: 0 auto;">
          ${socialCardsHtml}
        </div>
      </div>
    </section>

    <!-- Testimonials / Customer Reviews -->
    <section class="section-padding reviews-section">
      <div class="container">
        <div class="section-header">
          <h2>Whispers From The Garden</h2>
          <p>Read review stories from plant parents who transformed their apartments with our collections.</p>
        </div>
        <div class="reviews-carousel">
          ${testimonialsHtml}
        </div>
      </div>
    </section>
  `;
}
