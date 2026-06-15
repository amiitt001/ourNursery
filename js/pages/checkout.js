// THAI GREEN NURSERY - CHECKOUT PAGE VIEW
import { getCart, getCartTotals, getCurrentUser } from '../store.js';
import { CONFIG } from '../config.js';

export default function renderCheckout() {
  const cart = getCart();
  const user = getCurrentUser();

  if (cart.length === 0) {
    return `
      <div class="container" style="padding: 80px 0; text-align: center;">
        <div style="max-width: 500px; margin: 0 auto; color: var(--sage);">
          <i class="fa-solid fa-basket-shopping" style="font-size: 5rem; margin-bottom: 24px; opacity: 0.3;"></i>
          <h2>Your Cart is Empty</h2>
          <p style="margin: 16px 0 32px 0;">You need to add products to your cart before proceeding to the checkout wizard.</p>
          <a href="#shop" class="btn btn-primary">Go to Shop</a>
        </div>
      </div>
    `;
  }

  // Generate Items Summary HTML
  const itemsSummaryHtml = cart.map(item => `
    <div class="order-summary-item">
      <img src="${item.image}" alt="${item.name}" width="44" height="44">
      <div class="summary-item-details">
        <p class="summary-item-name">${item.name} <span style="color: var(--sage);">x${item.quantity}</span></p>
        <p class="summary-item-price">₹${item.price * item.quantity}</p>
      </div>
    </div>
  `).join('');

  const totals = getCartTotals();
  const taxHtml = totals.tax > 0 ? `₹${totals.tax}` : '₹0';
  const shippingHtml = totals.shipping === 0 ? 'FREE' : `₹${totals.shipping}`;

  return `
    <div class="container" style="padding-top: 30px;">
      <h1 style="margin-bottom: 30px;">Greenhouse Checkout</h1>
      
      <div class="checkout-layout">
        
        <!-- Shipping & Details Form -->
        <div class="checkout-wizard-card">
          <form id="checkout-form" onsubmit="event.preventDefault();">
            
            <div class="checkout-section-title">
              <span>1</span> Shipping Information
            </div>
            
            <div class="form-grid" style="margin-bottom: 32px;">
              <div class="form-group">
                <label>First Name</label>
                <input type="text" class="form-control" id="check-fname" value="${user.isLoggedIn ? user.name.split(' ')[0] : ''}" required>
              </div>
              <div class="form-group">
                <label>Last Name</label>
                <input type="text" class="form-control" id="check-lname" value="${user.isLoggedIn ? (user.name.split(' ')[1] || '') : ''}" required>
              </div>
              <div class="form-group col-span-2">
                <label>Email Address</label>
                <input type="email" class="form-control" id="check-email" value="${user.isLoggedIn ? user.email : ''}" required>
              </div>
              <div class="form-group col-span-2">
                <label>Contact Phone Number</label>
                <input type="tel" class="form-control" id="check-phone" placeholder="10-digit mobile number" pattern="[0-9]{10}" required>
              </div>
              <div class="form-group col-span-2">
                <label>Street Address</label>
                <input type="text" class="form-control" id="check-address" placeholder="Flat, Suite, Layout area details..." required>
              </div>
              <div class="form-group">
                <label>City</label>
                <input type="text" class="form-control" id="check-city" required>
              </div>
              <div class="form-group">
                <label>Pincode / Postal Code</label>
                <input type="text" class="form-control" id="check-pincode" pattern="[0-9]{6}" placeholder="e.g. 560103" required>
              </div>
            </div>

            <div class="checkout-section-title">
              <span>2</span> Payment Authorization
            </div>
            
            <p style="font-size: 0.9rem; color: #55625D; margin-bottom: 24px;">${CONFIG.nurseryName} conducts transactions safely in association with **Razorpay**. Press the button below to authorize payment and create your greenhouse order.</p>

            <button type="submit" class="btn btn-primary btn-full" id="place-order-btn">
              Authorize Payment (₹${totals.total}) &nbsp;<i class="fa-solid fa-credit-card"></i>
            </button>
          </form>
        </div>

        <!-- Sidebar Summary Panel -->
        <aside class="checkout-order-summary-card">
          <h3 style="font-family: var(--font-sans); font-size: 1.25rem; font-weight: 700; border-bottom: 1px solid var(--border-light); padding-bottom: 12px; margin-bottom: 20px;">Order Summary</h3>
          
          <!-- Summary items grid -->
          <div class="order-summary-items">
            ${itemsSummaryHtml}
          </div>

          <div style="border-top: 1px solid var(--border-light); padding-top: 16px; margin-top: 16px;">
            <div class="summary-row">
              <span>Items Subtotal:</span>
              <span style="font-weight: 600;">₹${totals.subtotal}</span>
            </div>
            <div class="summary-row">
              <span>GST Tax (18%):</span>
              <span>${taxHtml}</span>
            </div>
            <div class="summary-row">
              <span>Greenhouse Shipping:</span>
              <span style="font-weight: 600;">${shippingHtml}</span>
            </div>
            
            <div class="summary-row total" style="border-top: 1px solid var(--border-light); padding-top: 14px; font-weight: 700; font-size: 1.15rem; color: var(--primary-deep); margin-top: 12px;">
              <span>Total Bill:</span>
              <span>₹${totals.total}</span>
            </div>
          </div>

          <div style="margin-top: 24px; padding: 16px; background-color: var(--sage-light); border-radius: 8px; font-size: 0.8rem; color: var(--primary-deep); line-height: 1.4;">
            <p><i class="fa-solid fa-shield-check"></i> **Greenhouse Fresh Guarantee**</p>
            <p style="margin-top: 6px;">We guarantee safe delivery. If a plant arrives damaged or unhealthy, we will issue a replacement or refund immediately.</p>
          </div>
        </aside>

      </div>
    </div>
  `;
}
