// THEME-BASED HOME PAGE VIEW (Generic Premium Design)
import { PLANTS, CATEGORIES, TESTIMONIALS } from '../data.js?v=1.3.0';
import { isWishlisted } from '../store.js';
import { CONFIG } from '../config.js';

export default function renderHome() {
  // Get trending/popular plants for featured section
  const trendingPlants = PLANTS.slice(0, 8);

  // Quick category chips for horizontal scroll
  const quickCats = [
    { label: 'Indoor', id: 'Indoor' },
    { label: 'Outdoor', id: 'Outdoor' },
    { label: 'Pots', id: 'Pots' },
    { label: 'Rare Plants', id: 'Rare Plants' },
    { label: 'Gifts', id: 'Gifts' },
    { label: 'Seeds', id: 'Seeds' }
  ];

  const categoryChipsHtml = quickCats.map(cat => `
    <a href="#shop?category=${encodeURIComponent(cat.id)}" class="theme-cat-chip">
      <span>${cat.label}</span>
    </a>
  `).join('');

  // Generate Plant Cards
  const plantCardsHtml = trendingPlants.map(plant => {
    const activeWish = isWishlisted(plant.id) ? 'active' : '';
    const heartIcon = isWishlisted(plant.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart';

    let badgesHtml = '';
    if (plant.badges && plant.badges.length > 0) {
      badgesHtml = plant.badges.slice(0, 2).map(b => `<span class="theme-badge theme-badge-${b}">${b}</span>`).join('');
    }

    const priceHtml = plant.oldPrice
      ? `<span class="theme-price-current">₹${plant.price}</span><span class="theme-price-old">₹${plant.oldPrice}</span>`
      : `<span class="theme-price-current">₹${plant.price}</span>`;

    const discountHtml = plant.oldPrice
      ? `<span class="theme-discount">${Math.round((1 - plant.price / plant.oldPrice) * 100)}% OFF</span>`
      : '';

    return `
      <div class="theme-plant-card" data-id="${plant.id}">
        <div class="theme-card-media">
          <div class="theme-card-badges">${badgesHtml}${discountHtml}</div>
          <button class="theme-wishlist-btn ${activeWish}" data-id="${plant.id}" aria-label="Add to Wishlist">
            <i class="${heartIcon}"></i>
          </button>
          <a href="#details?id=${plant.id}">
            <img src="${plant.image}" alt="${plant.name}" class="theme-card-img" loading="lazy" width="400" height="400">
          </a>
          <div class="theme-card-hover-overlay">
            <button class="theme-quick-add add-to-cart-btn" data-id="${plant.id}">
              <i class="fa-solid fa-bag-shopping"></i> Quick Add
            </button>
          </div>
        </div>
        <div class="theme-card-body">
          <span class="theme-card-category">${plant.category}</span>
          <a href="#details?id=${plant.id}" class="theme-card-title">${plant.name}</a>
          <span class="theme-card-scientific">${plant.scientificName}</span>
          <div class="theme-card-rating">
            <div class="theme-stars">
              ${Array(Math.round(plant.rating)).fill('<i class="fa-solid fa-star"></i>').join('')}
            </div>
            <span class="theme-rating-count">(${plant.reviewCount})</span>
          </div>
          <div class="theme-card-footer">
            <div class="theme-prices">${priceHtml}</div>
            <button class="theme-add-btn add-to-cart-btn" data-id="${plant.id}" aria-label="Add to Cart">
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
          <div class="theme-card-tags">
            <span class="theme-tag"><i class="fa-solid fa-sun"></i> ${plant.light}</span>
            <span class="theme-tag"><i class="fa-solid fa-droplet"></i> ${plant.water}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Testimonials
  const testimonialsHtml = TESTIMONIALS.slice(0, 3).map(t => {
    const starsHtml = Array(t.rating).fill('<i class="fa-solid fa-star"></i>').join('');
    return `
      <div class="theme-review-card">
        <div class="theme-review-stars">${starsHtml}</div>
        <p class="theme-review-text">"${t.text}"</p>
        <div class="theme-review-author">
          <img src="${t.avatar}" alt="${t.user}" class="theme-review-avatar" loading="lazy" width="44" height="44">
          <div>
            <h4>${t.user}</h4>
            <p>${t.date}</p>
          </div>
        </div>
      </div>
    `;
  }).join('');

  return `
    <!-- HERO SLIDER -->
    <section class="theme-hero-slider">
      <div class="hero-slides-container">
        <!-- Slide 1 -->
        <div class="hero-slide active" data-desktop-img="assets/hero-banner-1.webp" data-mobile-img="assets/phonebg1.webp">
          <a href="#shop" class="hero-slide-link">
            <div class="hero-slide-overlay"></div>
            <div class="hero-slide-content">
              <span class="slide-eyebrow"><i class="fa-solid fa-seedling"></i> India's Premium Nursery</span>
              <h1>Bring Nature <br> Home</h1>
              <p>Fresh hand-nurtured plants <br> delivered straight to your door.</p>
              <span class="slide-btn">Shop Plants <i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </a>
        </div>
        <!-- Slide 2 -->
        <div class="hero-slide" data-desktop-img="assets/hero-banner-2.webp" data-mobile-img="assets/phone_banner4.webp">
          <a href="#shop" class="hero-slide-link">
            <div class="hero-slide-overlay"></div>
            <div class="hero-slide-content">
              <span class="slide-eyebrow"><i class="fa-solid fa-gift"></i> Botanical Gifting</span>
              <h2>Gift Greenery <br> & Joy</h2>
              <p>Premium hand-potted plants <br> in luxury ceramic planters.</p>
              <span class="slide-btn">Explore Gifts <i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </a>
        </div>
        <!-- Slide 3 -->
        <div class="hero-slide" data-desktop-img="assets/hero-banner-3.webp" data-mobile-img="assets/phone_banner3.webp">
          <a href="#blog" class="hero-slide-link">
            <div class="hero-slide-overlay"></div>
            <div class="hero-slide-content">
              <span class="slide-eyebrow"><i class="fa-solid fa-book-open-reader"></i> Expert Care Blog</span>
              <h2>Master <br> Plant Care</h2>
              <p>Expert tips, watering guides, <br> and plant care secrets.</p>
              <span class="slide-btn">Read Care Blog <i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </a>
        </div>
        <!-- Slide 4 -->
        <div class="hero-slide" data-desktop-img="assets/hero-banner-4.webp" data-mobile-img="assets/phonebg5.webp">
          <a href="#shop" class="hero-slide-link">
            <div class="hero-slide-overlay"></div>
            <div class="hero-slide-content">
              <span class="slide-eyebrow"><i class="fa-solid fa-house-chimney-window"></i> Balcony Makeovers</span>
              <h2>Transform <br> Your Balcony</h2>
              <p>Turn small spaces into <br> lush green sanctuaries.</p>
              <span class="slide-btn">Shop Balcony Plants <i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </a>
        </div>
        <!-- Slide 5 -->
        <div class="hero-slide" data-desktop-img="assets/hero-banner-5.webp" data-mobile-img="assets/phone_banner2.webp">
          <a href="#shop" class="hero-slide-link">
            <div class="hero-slide-overlay"></div>
            <div class="hero-slide-content">
              <span class="slide-eyebrow"><i class="fa-solid fa-sun"></i> Rare & Exotic</span>
              <h2>Exotic Garden <br> & Fruits</h2>
              <p>Rare exotic fruits, citrus, <br> and premium collectors' items.</p>
              <span class="slide-btn">Shop Exotics <i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </a>
        </div>
      </div>
      
      <!-- Slider Navigation Dots -->
      <div class="slider-dots">
        <span class="dot active" data-index="0"></span>
        <span class="dot" data-index="1"></span>
        <span class="dot" data-index="2"></span>
        <span class="dot" data-index="3"></span>
        <span class="dot" data-index="4"></span>
      </div>

      <!-- Arrow Controls -->
      <button class="slider-arrow prev-arrow" aria-label="Previous Slide"><i class="fa-solid fa-chevron-left"></i></button>
      <button class="slider-arrow next-arrow" aria-label="Next Slide"><i class="fa-solid fa-chevron-right"></i></button>
    </section>

    <!-- SOCIAL PROOF STRIP -->
    <div class="theme-social-proof-strip">
      <div class="social-proof-inner">
        <div class="stars-col">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star-half-stroke"></i>
          <span><strong>4.8/5 Rating</strong></span>
        </div>
        <div class="divider-dot">•</div>
        <div class="parents-col">
          <i class="fa-solid fa-heart"></i>
          <span><strong>50,000+</strong> Happy Plant Parents</span>
        </div>
      </div>
    </div>

    <!-- ANNOUNCEMENT / TRUST BAR -->
    <div class="theme-trust-bar">
      <div class="theme-trust-bar-inner">
        <div class="theme-trust-bar-item">
          <i class="fa-solid fa-truck-fast"></i>
          <span><strong>Free Delivery</strong> on orders above ₹1499</span>
        </div>
        <div class="theme-trust-bar-divider"></div>
        <div class="theme-trust-bar-item">
          <i class="fa-solid fa-box-open"></i>
          <span><strong>Safe Packaging</strong> — sturdy transit boxes</span>
        </div>
        <div class="theme-trust-bar-divider"></div>
        <div class="theme-trust-bar-item">
          <i class="fa-solid fa-leaf"></i>
          <span><strong>100% Organic</strong> soil & fertilizers</span>
        </div>
        <div class="theme-trust-bar-divider"></div>
        <div class="theme-trust-bar-item">
          <i class="fa-solid fa-headset"></i>
          <span><strong>Expert Care</strong> support via WhatsApp</span>
        </div>
      </div>
    </div>

    <!-- CATEGORY QUICK CHIPS -->
    <section class="theme-chips-section">
      <div class="theme-section-container">
        <div class="theme-chips-scroll">
          ${categoryChipsHtml}
        </div>
      </div>
    </section>

    <!-- FEATURED COLLECTION BANNER (Luxury Aesthetic) -->
    <section class="theme-featured-banner" style="background-image: url('assets/background3.webp');">
      <div class="theme-featured-overlay"></div>
      <div class="theme-featured-inner">
        <span class="featured-eyebrow">🌿 Rare Plants Collection</span>
        <h2>Discover Our Most <br> Unique Plants</h2>
        <p>Curated exotic specimens, hand-nurtured for collectors and design enthusiasts.</p>
        <a href="#shop?category=Rare%20Plants" class="theme-btn-primary featured-cta">
          Shop Collection <i class="fa-solid fa-leaf"></i>
        </a>
      </div>
    </section>

    <!-- FEATURED BANNER (Promo Banner) -->
    <section class="theme-promo-banner">
      <div class="theme-promo-inner">
        <div class="theme-promo-text">
          <span class="theme-promo-eyebrow">🌱 Limited Time</span>
          <h2>Get 4 Plants for just ₹999!</h2>
          <p>Hand-pick any 4 plants from our beginner-friendly collection and grow your indoor jungle for less.</p>
          <a href="#shop" class="theme-btn-primary">
            <i class="fa-solid fa-bag-shopping"></i> Grab the Bundle
          </a>
        </div>
        <div class="theme-promo-img">
          <img 
            src="assets/plant_p20.webp" 
            alt="Plant Bundle Offer" 
            width="480" 
            height="320"
            loading="lazy"
            decoding="async"
          >
        </div>
      </div>
    </section>

    <!-- TRENDING PLANTS -->
    <section class="theme-section">
      <div class="theme-section-container">
        <div class="theme-section-header">
          <div>
            <span class="theme-section-label">Best Sellers</span>
            <h2 class="theme-section-title">Trending Right Now</h2>
            <p class="theme-section-subtitle">Best-selling plants loved by customers</p>
          </div>
          <a href="#shop" class="theme-view-all">View All <i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div class="theme-plant-grid">
          ${plantCardsHtml}
        </div>
      </div>
    </section>

    <!-- WHY US / USP STRIP -->
    <section class="theme-usp-section">
      <div class="theme-section-container">
        <div class="theme-usp-grid">
          <div class="theme-usp-card">
            <div class="theme-usp-icon" style="background: #ecfdf5; color: #059669;">
              <i class="fa-solid fa-hand-holding-heart"></i>
            </div>
            <h3>Greenhouse Raised</h3>
            <p>Every plant is hand-nurtured in our greenhouse estate with organic substrates and expert care protocols.</p>
          </div>
          <div class="theme-usp-card">
            <div class="theme-usp-icon" style="background: #eff6ff; color: #2563eb;">
              <i class="fa-solid fa-truck-ramp-box"></i>
            </div>
            <h3>Safe Transit Packaging</h3>
            <p>Custom-engineered boxes insulate roots and protect delicate leaves during shipping — zero transit damage.</p>
          </div>
          <div class="theme-usp-card">
            <div class="theme-usp-icon" style="background: #fef3c7; color: #d97706;">
              <i class="fa-solid fa-seedling"></i>
            </div>
            <h3>100% Organic</h3>
            <p>All plants are grown in certified organic soil with zero synthetic pesticides. Safe for your family & pets.</p>
          </div>
          <div class="theme-usp-card">
            <div class="theme-usp-icon" style="background: #fdf4ff; color: #9333ea;">
              <i class="fa-solid fa-comments"></i>
            </div>
            <h3>Lifelong Support</h3>
            <p>Get free plant care advice via WhatsApp from our botanical experts — forever, not just on delivery day.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- AI RECOMMENDATION CTA BANNER -->
    <section class="theme-ai-section">
      <div class="theme-section-container">
        <div class="theme-ai-card">
          <div class="theme-ai-left">
            <div class="theme-ai-icon">🤖</div>
            <div class="theme-ai-text">
              <h2>Not Sure Which Plant is Right For You?</h2>
              <p>Our AI plant advisor asks about your space, sunlight, and lifestyle — then recommends the perfect plants from our collection.</p>
              <a href="#dashboard?tab=ai-rec" class="theme-btn-primary" style="margin-top: 20px;">
                <i class="fa-solid fa-wand-magic-sparkles"></i> Try AI Advisor — Free
              </a>
            </div>
          </div>
          <div class="theme-ai-badges">
            <div class="theme-ai-badge"><i class="fa-solid fa-sun"></i><span>Sunlight<br>Preference</span></div>
            <div class="theme-ai-badge"><i class="fa-solid fa-paw"></i><span>Pet<br>Safety</span></div>
            <div class="theme-ai-badge"><i class="fa-solid fa-droplet"></i><span>Watering<br>Habits</span></div>
            <div class="theme-ai-badge"><i class="fa-solid fa-home"></i><span>Your<br>Space</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- COMMUNITY / SOCIAL PROOF -->
    <section class="theme-section theme-reviews-section">
      <div class="theme-section-container">
        <div class="theme-section-header">
          <div>
            <span class="theme-section-label">Community</span>
            <h2 class="theme-section-title">What Our Plant Parents Say</h2>
          </div>
          <div class="theme-rating-summary">
            <div class="theme-big-rating">4.8</div>
            <div>
              <div class="theme-stars-row">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star-half-stroke"></i>
              </div>
              <span>Based on 800+ reviews</span>
            </div>
          </div>
        </div>
        <div class="theme-reviews-grid">
          ${testimonialsHtml}
        </div>
      </div>
    </section>

    <!-- CONNECT WITH US -->
    <section class="theme-connect-section">
      <div class="theme-section-container">
        <div class="theme-connect-grid">
          <a href="${CONFIG.whatsappLink}" target="_blank" rel="noopener noreferrer" class="theme-connect-card theme-connect-wa">
            <i class="fa-brands fa-whatsapp"></i>
            <div>
              <h3>WhatsApp Catalog</h3>
              <p>Browse & order directly on WhatsApp. Real-time stock updates & instant replies.</p>
              <span class="theme-connect-cta">Chat Now <i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </a>
          <a href="${CONFIG.instagramLink}" target="_blank" rel="noopener noreferrer" class="theme-connect-card theme-connect-ig">
            <i class="fa-brands fa-instagram"></i>
            <div>
              <h3>Instagram Feed</h3>
              <p>Follow our Instagram feed for daily plant aesthetics, care tips, and new arrivals.</p>
              <span class="theme-connect-cta">Follow Us <i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </a>
          <a href="${CONFIG.youtubeLink}" target="_blank" rel="noopener noreferrer" class="theme-connect-card theme-connect-yt">
            <i class="fa-brands fa-youtube"></i>
            <div>
              <h3>YouTube Channel</h3>
              <p>Watch propagation tutorials, nursery walkthroughs & expert care guides.</p>
              <span class="theme-connect-cta">Watch Now <i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- NEWSLETTER SIGNUP -->
    <section class="theme-newsletter-section">
      <div class="theme-section-container">
        <div class="theme-newsletter-inner">
          <div class="theme-newsletter-text">
            <span>🌿 Join the Nursery Club</span>
            <h2>Get 10% Off Your First Order</h2>
            <p>Subscribe for rare plant drop alerts, seasonal care guides, and exclusive member discounts.</p>
          </div>
          <form class="theme-newsletter-form" id="newsletter-subscribe-form" onsubmit="event.preventDefault(); this.querySelector('.theme-nl-success').classList.remove('hidden');">
            <div class="theme-nl-input-wrap">
              <input type="email" placeholder="Enter your email address" aria-label="Email for newsletter" required>
              <button type="submit">Subscribe <i class="fa-solid fa-paper-plane"></i></button>
            </div>
            <p class="theme-nl-success hidden">🎉 Welcome to our Nursery family! Check your inbox.</p>
            <p class="theme-nl-note">No spam, unsubscribe anytime. By subscribing you agree to our privacy policy.</p>
          </form>
        </div>
      </div>
    </section>
  `;
}
