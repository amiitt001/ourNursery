// THAI GREEN NURSERY - PLANT DETAILS PAGE VIEW
import { PLANTS } from '../data.js?v=1.1.2';
import { isWishlisted } from '../store.js';

export default function renderDetails(urlParams = {}) {
  const plantId = urlParams.id;
  const plant = PLANTS.find(p => p.id === plantId) || PLANTS[0]; // fallback to first plant if not found

  // Find related plants (same category, excluding current)
  let related = PLANTS.filter(p => p.category === plant.category && p.id !== plant.id).slice(0, 3);
  if (related.length < 3) {
    // Fill up with other plants if not enough in same category
    related = [...related, ...PLANTS.filter(p => p.id !== plant.id)].slice(0, 3);
  }

  // Generate related plants cards HTML
  const relatedHtml = related.map(p => {
    const activeWish = isWishlisted(p.id) ? 'active' : '';
    const heartIcon = isWishlisted(p.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
    const priceHtml = p.oldPrice 
      ? `<span class="price-current">₹${p.price}</span><span class="price-old">₹${p.oldPrice}</span>` 
      : `<span class="price-current">₹${p.price}</span>`;
      
    return `
      <div class="plant-card" data-id="${p.id}">
        <div class="plant-card-media">
          <button class="plant-card-wishlist-btn ${activeWish}" data-id="${p.id}" aria-label="Add to Wishlist">
            <i class="${heartIcon}"></i>
          </button>
          <a href="#details?id=${p.id}">
            <img src="${p.image}" alt="${p.name}" class="plant-card-img" loading="lazy" width="400" height="500">
          </a>
        </div>
        <div class="plant-card-content">
          <span class="plant-card-category">${p.category}</span>
          <a href="#details?id=${p.id}" class="plant-card-title">${p.name}</a>
          <div class="plant-card-rating">
            <i class="fa-solid fa-star"></i>
            <span>${p.rating} (${p.reviewCount} reviews)</span>
          </div>
          <div class="plant-card-price-row">
            <div class="plant-card-prices">
              ${priceHtml}
            </div>
            <button class="plant-card-cart-btn add-to-cart-btn" data-id="${p.id}" aria-label="Add to Cart">
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Wishlist state
  const wishActive = isWishlisted(plant.id) ? 'active' : '';
  const heartIconMain = isWishlisted(plant.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart';

  // Pet Safe badge details
  const petIcon = plant.petSafe ? 'fa-solid fa-shield-cat' : 'fa-solid fa-triangle-exclamation';
  const petText = plant.petSafe ? 'Pet Safe' : 'Toxic to Pets';

  // Average Rating Stars
  const avgStarsHtml = Array(Math.round(plant.rating)).fill('<i class="fa-solid fa-star"></i>').join('');

  // Generate Review List HTML
  const reviewsListHtml = plant.reviews.map(rev => {
    const revStars = Array(rev.rating).fill('<i class="fa-solid fa-star"></i>').join('');
    return `
      <div class="review-entry">
        <div class="review-entry-header">
          <div class="review-user-info">
            <span class="review-user-name">${rev.user}</span>
            <div style="color: #F8B400; font-size: 0.8rem; display: inline-block; margin-left: 8px;">
              ${revStars}
            </div>
          </div>
          <span class="review-date">${rev.date}</span>
        </div>
        <p style="font-size: 0.9rem; color: #55625D;">"${rev.comment}"</p>
      </div>
    `;
  }).join('');

  return `
    <div class="container" style="padding-top: 30px;">
      <!-- Breadcrumbs -->
      <nav style="font-size: 0.85rem; color: var(--sage); margin-bottom: 24px;">
        <a href="#home">Home</a> &nbsp;/&nbsp; <a href="#shop">Shop</a> &nbsp;/&nbsp; <a href="#shop?category=${encodeURIComponent(plant.category)}">${plant.category}</a> &nbsp;/&nbsp; <span style="color: var(--charcoal);">${plant.name}</span>
      </nav>

      <!-- Main Layout Details Grid -->
      <div class="detail-layout">
        
        <!-- Left: Image Gallery -->
        <div class="detail-gallery">
          <div class="gallery-main">
            <img id="main-detail-img" src="${plant.image}" alt="${plant.name}" width="600" height="600">
          </div>
          <div class="gallery-thumbs">
            <div class="gallery-thumb active" onclick="document.getElementById('main-detail-img').src='${plant.image}'; document.querySelectorAll('.gallery-thumb').forEach(t=>t.classList.remove('active')); this.classList.add('active');">
              <img src="${plant.image}" alt="${plant.name} view 1" width="70" height="70">
            </div>
            <div class="gallery-thumb" onclick="document.getElementById('main-detail-img').src='assets/plant_p3.webp'; document.querySelectorAll('.gallery-thumb').forEach(t=>t.classList.remove('active')); this.classList.add('active');">
              <img src="assets/plant_p3.webp" alt="Plant alternative view" width="70" height="70">
            </div>
          </div>
        </div>

        <!-- Right: Info Panel -->
        <div class="detail-info">
          <span class="detail-category">${plant.category}</span>
          <h1 class="detail-title">${plant.name}</h1>
          <p style="font-style: italic; color: var(--sage); margin-bottom: 12px; font-size: 1.1rem;">${plant.scientificName}</p>
          
          <div class="detail-rating">
            <div style="color: #F8B400; display: inline-flex; gap: 2px;">
              ${avgStarsHtml}
            </div>
            <span>${plant.rating} / 5.0 (${plant.reviewCount} customer reviews)</span>
          </div>

          <div class="detail-price">
            ₹${plant.price}
            ${plant.oldPrice ? `<span class="price-old">₹${plant.oldPrice}</span>` : ''}
          </div>

          <p class="detail-summary">${plant.description}</p>

          <!-- Care summary card list -->
          <div class="care-summary-grid">
            <div class="care-summary-card">
              <i class="fa-solid fa-sun"></i>
              <div class="care-card-text">
                <p>Sunlight</p>
                <p>${plant.light}</p>
              </div>
            </div>
            <div class="care-summary-card">
              <i class="fa-solid fa-droplet"></i>
              <div class="care-card-text">
                <p>Water</p>
                <p>${plant.water}</p>
              </div>
            </div>
            <div class="care-summary-card">
              <i class="${petIcon}"></i>
              <div class="care-card-text">
                <p>Toxicity</p>
                <p>${petText}</p>
              </div>
            </div>
            <div class="care-summary-card">
              <i class="fa-solid fa-gauge-high"></i>
              <div class="care-card-text">
                <p>Difficulty</p>
                <p>${plant.difficulty}</p>
              </div>
            </div>
          </div>

          <!-- Add to Cart / Actions Row -->
          <div class="detail-actions-row">
            <div class="quantity-selector">
              <button class="qty-btn" id="detail-qty-minus"><i class="fa-solid fa-minus"></i></button>
              <span id="detail-qty-val">1</span>
              <button class="qty-btn" id="detail-qty-plus"><i class="fa-solid fa-plus"></i></button>
            </div>
            <button class="btn btn-primary" id="detail-add-to-cart" data-id="${plant.id}" style="flex: 1;">
              Add to Garden Cart <i class="fa-solid fa-bag-shopping"></i>
            </button>
            <button class="wishlist-toggle-btn ${wishActive}" id="detail-wishlist-toggle" data-id="${plant.id}" aria-label="Wishlist">
              <i class="${heartIconMain}"></i>
            </button>
          </div>

          <!-- Metadata Specifications table -->
          <ul class="detail-meta-list">
            <li>
              <span class="meta-label">Scientific Origin:</span>
              <span class="meta-value">${plant.specifications.origin}</span>
            </li>
            <li>
              <span class="meta-label">Potential Height:</span>
              <span class="meta-value">${plant.specifications.height}</span>
            </li>
            <li>
              <span class="meta-label">Toxic Warnings:</span>
              <span class="meta-value" style="color: ${plant.petSafe ? 'inherit' : 'var(--danger)'}; font-weight: ${plant.petSafe ? 'normal' : '600'};">${plant.specifications.toxic}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Tabbed Care & Review Section -->
      <section class="detail-tabs-section">
        <div class="detail-tabs-headers">
          <div class="tab-header active" data-tab="care-guide">Greenhouse Care Guide</div>
          <div class="tab-header" data-tab="reviews-tab">Reviews (${plant.reviews.length})</div>
        </div>

        <!-- Tab 1: Detailed Care Guide -->
        <div class="tab-pane active" id="tab-care-guide">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
            <div style="background-color: var(--white); border-radius: var(--border-radius); padding: 24px; border: 1px solid var(--border-light);">
              <h2 style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px; color: var(--primary-deep); font-size: 1.1rem; font-weight: 700;"><i class="fa-solid fa-sun"></i> Light Requirements</h2>
              <p style="font-size: 0.9rem; color: #55625D;">${plant.careInstructions.light}</p>
            </div>
            <div style="background-color: var(--white); border-radius: var(--border-radius); padding: 24px; border: 1px solid var(--border-light);">
              <h2 style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px; color: var(--primary-deep); font-size: 1.1rem; font-weight: 700;"><i class="fa-solid fa-droplet"></i> Watering Guide</h2>
              <p style="font-size: 0.9rem; color: #55625D;">${plant.careInstructions.water}</p>
            </div>
            <div style="background-color: var(--white); border-radius: var(--border-radius); padding: 24px; border: 1px solid var(--border-light);">
              <h2 style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px; color: var(--primary-deep); font-size: 1.1rem; font-weight: 700;"><i class="fa-solid fa-temperature-half"></i> Climate & Temp</h2>
              <p style="font-size: 0.9rem; color: #55625D;">${plant.careInstructions.temp}</p>
            </div>
            <div style="background-color: var(--white); border-radius: var(--border-radius); padding: 24px; border: 1px solid var(--border-light);">
              <h2 style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px; color: var(--primary-deep); font-size: 1.1rem; font-weight: 700;"><i class="fa-solid fa-mountain"></i> Soil & Potting</h2>
              <p style="font-size: 0.9rem; color: #55625D;">${plant.careInstructions.soil}</p>
            </div>
          </div>
        </div>

        <!-- Tab 2: Reviews -->
        <div class="tab-pane" id="tab-reviews-tab">
          <div class="reviews-grid-pane">
            <!-- Summary stats -->
            <div class="reviews-summary-card">
              <p>Average Rating</p>
              <h3>${plant.rating}</h3>
              <div style="color: #F8B400; font-size: 1.1rem; margin-bottom: 8px;">
                ${avgStarsHtml}
              </div>
              <p>${plant.reviewCount} customer ratings</p>
              
              <!-- Star distribution -->
              <div class="rating-bar-row">
                <span class="bar-label">5 Star</span>
                <div class="bar-track"><div class="bar-fill" style="width: 82%;"></div></div>
                <span>82%</span>
              </div>
              <div class="rating-bar-row">
                <span class="bar-label">4 Star</span>
                <div class="bar-track"><div class="bar-fill" style="width: 14%;"></div></div>
                <span>14%</span>
              </div>
              <div class="rating-bar-row">
                <span class="bar-label">3 Star</span>
                <div class="bar-track"><div class="bar-fill" style="width: 4%;"></div></div>
                <span>4%</span>
              </div>
            </div>

            <!-- Review entries -->
            <div>
              <div class="reviews-list">
                ${reviewsListHtml}
              </div>
              
              <!-- Review writer form -->
              <div class="write-review-widget">
                <h2>Write a review for this plant</h2>
                <form id="plant-review-form" onsubmit="event.preventDefault();">
                  <div class="rating-select-row">
                    <span>Your Rating:</span>
                    <div class="rating-stars-interactive" id="review-stars-selector">
                      <i class="fa-regular fa-star star-input-btn" data-val="1"></i>
                      <i class="fa-regular fa-star star-input-btn" data-val="2"></i>
                      <i class="fa-regular fa-star star-input-btn" data-val="3"></i>
                      <i class="fa-regular fa-star star-input-btn" data-val="4"></i>
                      <i class="fa-regular fa-star star-input-btn" data-val="5"></i>
                    </div>
                  </div>
                  <div class="form-group" style="margin-bottom: 16px;">
                    <label>Review Comment</label>
                    <textarea class="form-control" id="review-comment-input" rows="4" placeholder="Tell other plant lovers about your experience..." required></textarea>
                  </div>
                  <div class="form-grid" style="margin-bottom: 16px;">
                    <div class="form-group">
                      <label>Your Name</label>
                      <input type="text" class="form-control" id="review-name-input" placeholder="e.g. John D." required>
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary btn-sm">Submit Review</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Suggested Related Plants -->
      <section class="section-padding" style="border-top: 1px solid var(--border-light); margin-top: 40px;">
        <div class="section-header">
          <h2>Companion Suggestions</h2>
          <p>These plants pair beautifully with the ${plant.name} and share similar watering preferences.</p>
        </div>
        <div class="plant-grid">
          ${relatedHtml}
        </div>
      </section>
    </div>
  `;
}
