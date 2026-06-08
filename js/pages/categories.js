// THAI GREEN NURSERY - CATEGORIES PAGE VIEW
import { CATEGORIES } from '../data.js';

export default function renderCategories() {
  const cardsHtml = CATEGORIES.map(cat => `
    <div class="plant-card" style="box-shadow: var(--shadow-md); border-radius: var(--border-radius); overflow: hidden;">
      <div class="plant-card-media" style="aspect-ratio: 16/10;">
        <img src="${cat.image}" alt="${cat.name}" class="plant-card-img" style="height: 100%; object-fit: cover;">
      </div>
      <div class="plant-card-content" style="padding: 24px; text-align: center;">
        <h3 style="font-size: 1.5rem; margin-bottom: 8px;">${cat.name}</h3>
        <span class="plant-badge popular" style="margin: 0 auto 12px auto; display: inline-block; float: none;">${cat.count} Species</span>
        <p style="font-size: 0.9rem; color: #55625D; margin-bottom: 20px; min-height: 50px;">${cat.description}</p>
        <a href="#shop?category=${encodeURIComponent(cat.id)}" class="btn btn-primary btn-sm btn-full">Browse Species</a>
      </div>
    </div>
  `).join('');

  return `
    <div class="container" style="padding: 50px 0;">
      <div class="section-header">
        <h2>Plant Categories</h2>
        <p>Explore our greenhouse spaces organized by botanical attributes and plant preferences.</p>
      </div>
      <div class="plant-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
        ${cardsHtml}
      </div>
    </div>
  `;
}
