// THAI GREEN NURSERY - CATEGORIES PAGE VIEW
import { CATEGORIES } from '../data.js?v=1.1.2';

export default function renderCategories() {
  const cardsHtml = CATEGORIES.map(cat => `
    <div class="plant-card" style="box-shadow: var(--shadow-md); border-radius: var(--border-radius); overflow: hidden;">
      <div class="plant-card-media" style="aspect-ratio: 16/10;">
        <img src="${cat.image}" alt="${cat.name}" class="plant-card-img" style="height: 100%; object-fit: cover;" width="400" height="250">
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
    <section class="categories-hero" style="padding: 80px 0; text-align: center; color: white;">
      <div class="container">
        <h1 style="font-size: 3rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">Plant Categories</h1>
        <p style="font-size: 1.2rem; max-width: 600px; margin: 10px auto 0; text-shadow: 1px 1px 3px rgba(0,0,0,0.5);">Explore our greenhouse spaces organized by botanical attributes and plant preferences.</p>
      </div>
    </section>
    <div class="container" style="padding: 50px 0;">
      <div class="plant-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
        ${cardsHtml}
      </div>
    </div>
  `;
}
