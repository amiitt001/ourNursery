// THAI GREEN NURSERY - ORDER TRACKING PAGE VIEW
import { getCurrentUser } from '../store.js';

export default function renderTracking(urlParams = {}) {
  const searchId = urlParams.orderId || '';

  let orderDataHtml = '';
  
  if (searchId) {
    const user = getCurrentUser();
    const foundOrder = user.orders.find(o => o.id.toLowerCase() === searchId.toLowerCase());

    if (foundOrder) {
      // Determine stepper progress classes and widths
      const stages = ["ordered", "processing", "shipped", "delivered"];
      const currentStageIndex = stages.indexOf(foundOrder.status);

      // Percentage widths for progress bar line
      let progressWidth = "0%";
      if (currentStageIndex === 0) progressWidth = "15%";
      else if (currentStageIndex === 1) progressWidth = "48%";
      else if (currentStageIndex === 2) progressWidth = "82%";
      else if (currentStageIndex === 3) progressWidth = "100%";

      // Helper to return node class
      const getNodeClass = (nodeIndex) => {
        if (currentStageIndex > nodeIndex) return "completed";
        if (currentStageIndex === nodeIndex) return "active";
        return "";
      };

      // Items list HTML
      const itemsListHtml = foundOrder.items.map(item => `
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-light); padding: 10px 0;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; border-radius: 6px; object-fit: cover;" width="40" height="40">
            <span><strong>${item.name}</strong> <span style="color: var(--sage);">x${item.quantity}</span></span>
          </div>
          <span style="font-weight: 600;">₹${item.price * item.quantity}</span>
        </div>
      `).join('');

      orderDataHtml = `
        <div style="margin-top: 30px; animation: fadeIn 0.4s ease;">
          <div style="border-bottom: 1px solid var(--border-light); padding-bottom: 16px; margin-bottom: 24px;">
            <span class="status-tag ${foundOrder.status}" style="float: right; text-transform: uppercase;">${foundOrder.status}</span>
            <h3>Order ID: <span style="color: var(--primary-emerald);">${foundOrder.id}</span></h3>
            <p style="font-size: 0.85rem; color: var(--sage); margin-top: 4px;">Placed on: ${foundOrder.date}</p>
          </div>

          <!-- Stepper Graphic -->
          <div class="tracker-stepper">
            <div class="stepper-progress-line" style="width: ${progressWidth};"></div>
            
            <div class="step-node ${getNodeClass(0)}">
              <div class="step-circle"><i class="fa-solid fa-receipt"></i></div>
              <span class="step-label">Ordered</span>
            </div>
            <div class="step-node ${getNodeClass(1)}">
              <div class="step-circle"><i class="fa-solid fa-spinner"></i></div>
              <span class="step-label">Processing</span>
            </div>
            <div class="step-node ${getNodeClass(2)}">
              <div class="step-circle"><i class="fa-solid fa-truck"></i></div>
              <span class="step-label">Shipped</span>
            </div>
            <div class="step-node ${getNodeClass(3)}">
              <div class="step-circle"><i class="fa-solid fa-house-chimney-user"></i></div>
              <span class="step-label">Delivered</span>
            </div>
          </div>

          <!-- Summary info grid -->
          <div class="tracking-info-details">
            <div>
              <h4 style="margin-bottom: 8px;"><i class="fa-solid fa-location-dot"></i> Delivery Address</h4>
              <p style="color: #55625D; font-size: 0.85rem;">${foundOrder.address}</p>
            </div>
            <div>
              <h4 style="margin-bottom: 8px;"><i class="fa-solid fa-truck-fast"></i> Shipment Updates</h4>
              <p style="color: #55625D; font-size: 0.85rem;">
                ${foundOrder.status === 'delivered' ? 'Your plant was delivered successfully by our carbon-neutral botanical logistics team.' : ''}
                ${foundOrder.status === 'shipped' ? 'Transit in progress. Plant roots insulated, damp-balanced, scheduled to arrive shortly.' : ''}
                ${foundOrder.status === 'processing' ? 'Greenhouse team is potting, checking roots, and preparing biodegradable transit box.' : ''}
                ${foundOrder.status === 'ordered' ? 'Payment authorized. Greenhouse awaiting packing slot.' : ''}
              </p>
            </div>
          </div>

          <div style="background-color: var(--sand-warm); padding: 20px; border-radius: 8px; margin-top: 30px;">
            <h4 style="margin-bottom: 12px; font-family: var(--font-sans); font-size: 1rem; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">Order Inventory</h4>
            ${itemsListHtml}
            <div style="display: flex; justify-content: space-between; margin-top: 14px; font-weight: 700; color: var(--primary-deep);">
              <span>Grand Total Paid:</span>
              <span>₹${foundOrder.total}</span>
            </div>
          </div>
        </div>
      `;
    } else {
      orderDataHtml = `
        <div class="text-center" style="margin-top: 40px; padding: 40px; color: var(--danger); background-color: #fdf2f2; border-radius: 8px; border: 1px solid #f8b4b4;">
          <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.5rem; margin-bottom: 12px;"></i>
          <h4>Order Registry Not Found</h4>
          <p style="font-size: 0.9rem; color: #7f1d1d; margin-top: 4px;">We couldn't locate any order matching ID **"${searchId}"**. Make sure the spelling is exact, e.g., **"TGN-98471-IN"**.</p>
        </div>
      `;
    }
  }

  return `
    <div class="container" style="padding-top: 30px;">
      <div class="tracking-card">
        <div class="text-center" style="margin-bottom: 30px;">
          <h2 style="font-size: 2rem; margin-bottom: 10px;">Botanical Order Tracker</h2>
          <p style="color: var(--sage); font-size: 0.95rem;">Check your shipment status and review packaging details from our greenhouse directly.</p>
        </div>

        <form id="tracking-search-form" class="tracking-search-form" onsubmit="event.preventDefault();">
          <input type="text" id="tracking-id-input" placeholder="Enter Order ID (e.g. TGN-98471-IN)" value="${searchId}" required>
          <button type="submit">Track Order</button>
        </form>

        ${orderDataHtml}

        ${!searchId ? `
          <div style="margin-top: 40px; border-top: 1px solid var(--border-light); padding-top: 24px; font-size: 0.85rem; color: var(--sage); text-align: center;">
            <p><i class="fa-solid fa-circle-question"></i> Can't find your Order ID? Check your confirmation SMS or your user dashboard under **Order History**.</p>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}
