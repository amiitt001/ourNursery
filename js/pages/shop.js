// THAI GREEN NURSERY - SHOP PAGE VIEW
import { PLANTS, CATEGORIES } from '../data.js?v=1.1.2';
import { isWishlisted } from '../store.js';

// Helper to render the plant cards inside the grid
export function renderPlantGridItems(filteredPlants) {
  if (filteredPlants.length === 0) {
    return `
      <div class="empty-results-message text-center" style="grid-column: 1 / -1; padding: 60px 0; color: var(--sage);">
        <i class="fa-solid fa-seedling" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.5;"></i>
        <h3>No Plants Match Your Filters</h3>
        <p>Try clearing your checkboxes or expanding your budget range.</p>
      </div>
    `;
  }

  return filteredPlants.map(plant => {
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
            <img src="${plant.image}" alt="${plant.name}" class="plant-card-img" loading="lazy" width="400" height="500">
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
}

export default function renderShop(urlParams = {}) {
  // Extract initial filters from URL params if any
  const preselectedCategory = urlParams.category || '';
  const searchKeyword = urlParams.search || '';

  // Generate Category Checkbox Widgets
  const categoriesCheckboxesHtml = CATEGORIES.map(cat => {
    const checked = preselectedCategory === cat.id ? 'checked' : '';
    return `
      <label class="checkbox-label">
        <input type="checkbox" name="category" value="${cat.id}" ${checked}>
        <span>${cat.name} (${cat.count})</span>
      </label>
    `;
  }).join('');

  return `
    <div class="container w-full max-w-full overflow-x-hidden" style="padding-left: 16px; padding-right: 16px; box-sizing: border-box;">
      <div class="shop-layout">
        
        <!-- Filters Sidebar -->
        <aside class="shop-sidebar">
          
          <!-- Category Filter -->
          <div class="filter-widget">
            <h4>Category</h4>
            <div class="checkbox-group">
              ${categoriesCheckboxesHtml}
            </div>
          </div>

          <!-- Price Range Filter -->
          <div class="filter-widget">
            <h4>Price Range</h4>
            <div class="range-inputs">
              <input type="range" class="price-range-slider" id="price-slider" min="0" max="6000" step="100" value="6000">
              <div class="range-values">
                <span>₹0</span>
                <span id="price-slider-val">₹6000</span>
              </div>
            </div>
          </div>

          <!-- Sun Light Filter -->
          <div class="filter-widget">
            <h4>Sunlight Needs</h4>
            <div class="checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" name="light" value="Low Light">
                <span>Low Light</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" name="light" value="Medium">
                <span>Medium Light</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" name="light" value="Bright Indirect">
                <span>Bright Indirect</span>
              </label>
            </div>
          </div>

          <!-- Water Filter -->
          <div class="filter-widget">
            <h4>Watering Interval</h4>
            <div class="checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" name="water" value="Dry out completely">
                <span>Drought Tolerant</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" name="water" value="Weekly">
                <span>Weekly Moisture</span>
              </label>
            </div>
          </div>

          <!-- Difficulty Filter -->
          <div class="filter-widget">
            <h4>Care Level</h4>
            <div class="checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" name="difficulty" value="Beginner-friendly">
                <span>Beginner-friendly</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" name="difficulty" value="Moderate">
                <span>Moderate</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" name="difficulty" value="Advanced">
                <span>Advanced Diva</span>
              </label>
            </div>
          </div>

          <!-- Safety / Toxicity -->
          <div class="filter-widget">
            <h4>Toxicity</h4>
            <div class="checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" name="petSafe" value="true">
                <span>Pet-Safe Only <i class="fa-solid fa-shield-cat" style="color: var(--primary-light);"></i></span>
              </label>
            </div>
          </div>
        </aside>

        <!-- Main Products Grid Pane -->
        <section class="shop-main">
          
          <!-- Shop Sorting Headers -->
          <div class="shop-main-header">
            <span class="results-count"><strong id="results-count-num">${PLANTS.length}</strong> beautiful species found</span>
            
            <div class="shop-controls">
              <!-- Search Bar inside Shop -->
              <div class="shop-search-bar w-full" style="margin-right: 12px; display: flex; border: 1px solid var(--border-light); border-radius: 20px; overflow: hidden; background-color: var(--sand-warm);">
                <input type="text" id="shop-search-input" class="w-full" placeholder="Search shop..." value="${searchKeyword}" style="border: none; padding: 6px 14px; font-size: 0.85rem; background: transparent; width: 160px;">
                <span style="padding: 6px 12px; background-color: var(--border-light); display: flex; align-items: center;"><i class="fa-solid fa-magnifying-glass" style="font-size: 0.8rem; color: var(--sage);"></i></span>
              </div>

              <!-- Sorting select -->
              <select class="shop-sort-select" id="sort-select" aria-label="Sort products by">
                <option value="popular">Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-asc">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>

          <!-- Dynamic Products Grid -->
          <div class="plant-grid" id="shop-plant-grid">
            ${renderPlantGridItems(PLANTS)}
          </div>
        </section>

      </div>
    </div>
  `;
}
