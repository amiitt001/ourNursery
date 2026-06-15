// THAI GREEN NURSERY - PLANT CARE BLOG VIEW
import { BLOG_POSTS } from '../data.js?v=1.1.2';

export default function renderBlog(urlParams = {}) {
  const articleId = urlParams.id || '';

  // If a specific article is requested, render the detailed reading view
  if (articleId) {
    const article = BLOG_POSTS.find(b => b.id === articleId);
    
    if (article) {
      return `
        <div class="container" style="padding-top: 30px;">
          <!-- Back button -->
          <a href="#blog" class="btn btn-outline btn-sm" style="margin-bottom: 24px;"><i class="fa-solid fa-arrow-left"></i> Back to Care Blog</a>

          <article class="blog-reader-container">
            <span class="plant-badge popular" style="margin-bottom: 12px; display: inline-block;">${article.category}</span>
            <h1 style="font-size: 2.8rem; margin-bottom: 14px; line-height: 1.2;">${article.title}</h1>
            
            <div style="display: flex; gap: 16px; font-size: 0.85rem; color: var(--sage); font-weight: 600; text-transform: uppercase; margin-bottom: 30px; border-bottom: 1px solid var(--border-light); padding-bottom: 16px;">
              <span>By ${article.author}</span>
              <span>&bull;</span>
              <span>Published: ${article.date}</span>
            </div>

            <div class="blog-reader-hero">
              <img src="${article.image}" alt="${article.title}" width="800" height="400">
            </div>

            <div class="blog-reader-body">
              ${article.content}
            </div>

            <div style="margin-top: 40px; padding: 24px; border-top: 1px solid var(--border-light); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
              <div>
                <h4 style="font-family: var(--font-sans); font-size: 1rem; margin-bottom: 4px;">Was this guide helpful?</h4>
                <p style="font-size: 0.85rem; color: var(--sage);">Help us improve our botanical resources database.</p>
              </div>
              <div style="display: flex; gap: 10px;">
                <button class="btn btn-outline btn-sm" onclick="alert('Thank you for your feedback! Happy planting.');" style="padding: 6px 14px;"><i class="fa-regular fa-thumbs-up"></i> Yes, very helpful</button>
                <button class="btn btn-outline btn-sm" onclick="alert('We appreciate your feedback and will update this article.');" style="padding: 6px 14px;"><i class="fa-regular fa-thumbs-down"></i> Needs clarity</button>
              </div>
            </div>
          </article>
        </div>
      `;
    }
  }

  // Otherwise, render the Blog list page with filters
  const blogCardsHtml = BLOG_POSTS.map(post => `
    <div class="blog-card">
      <div class="blog-card-media">
        <a href="#blog?id=${post.id}">
          <img src="${post.image}" alt="${post.title}" class="blog-card-img" loading="lazy" width="400" height="250">
        </a>
      </div>
      <div class="blog-card-content">
        <div class="blog-card-meta">
          <span>${post.category}</span>
          <span>&bull;</span>
          <span>${post.date}</span>
        </div>
        <h3 class="blog-card-title"><a href="#blog?id=${post.id}">${post.title}</a></h3>
        <p class="blog-card-excerpt">${post.excerpt}</p>
        <a href="#blog?id=${post.id}" class="blog-card-link">Read Guide <i class="fa-solid fa-arrow-right-long"></i></a>
      </div>
    </div>
  `).join('');

  return `
    <div class="container" style="padding: 50px 0;">
      <div class="section-header">
        <h2>Greenhouse Knowledge Base</h2>
        <p>Expert articles and tutorials curated by our greenhouse horticulturists to help your plants flourish.</p>
      </div>

      <!-- Categories filter pills row -->
      <div class="blog-filters-row">
        <span class="blog-filter-pill active" data-cat="all">All Care Guides</span>
        <span class="blog-filter-pill" data-cat="Watering">Watering 101</span>
        <span class="blog-filter-pill" data-cat="Propagation">Propagation</span>
        <span class="blog-filter-pill" data-cat="Pests">Pest Control</span>
      </div>

      <!-- Grid list -->
      <div class="blog-grid" id="blog-posts-grid">
        ${blogCardsHtml}
      </div>
    </div>
  `;
}
