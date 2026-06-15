// THAI GREEN NURSERY - CART PAGE VIEW
import { getCart, getCartTotals } from '../store.js';

export default function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    return `
      <div class="container" style="padding: 80px 0; text-align: center;">
        <div style="max-width: 500px; margin: 0 auto; color: var(--sage);">
          <i class="fa-solid fa-basket-shopping" style="font-size: 5rem; margin-bottom: 24px; opacity: 0.3;"></i>
          <h2>Your Garden Cart is Empty</h2>
          <p style="margin: 16px 0 32px 0;">It looks like you haven't selected any botanical additions yet. Visit our shop and bring some green vibes to your workspace!</p>
          <a href="#shop" class="btn btn-primary">Start Shopping</a>
        </div>
      </div>
    `;
  }

  // Generate Cart Table rows
  const tableRowsHtml = cart.map(item => {
    const itemTotal = item.price * item.quantity;
    return `
      <tr data-id="${item.id}">
        <td class="cart-product-cell">
          <img src="${item.image}" alt="${item.name}" class="cart-prod-img" width="64" height="64">
          <div class="cart-prod-info">
            <a href="#details?id=${item.id}"><h4>${item.name}</h4></a>
            <p>${item.category}</p>
          </div>
        </td>
        <td style="font-weight: 600;">₹${item.price}</td>
        <td>
          <div class="quantity-selector" style="display: inline-flex;">
            <button class="cart-qty-btn-minus" data-id="${item.id}"><i class="fa-solid fa-minus" style="font-size: 0.75rem;"></i></button>
            <span style="width: 28px; text-align: center; font-weight: 600;">${item.quantity}</span>
            <button class="cart-qty-btn-plus" data-id="${item.id}"><i class="fa-solid fa-plus" style="font-size: 0.75rem;"></i></button>
          </div>
        </td>
        <td style="font-weight: 700; color: var(--primary-emerald);">₹${itemTotal}</td>
        <td>
          <button class="cart-remove-row-btn" data-id="${item.id}" aria-label="Remove item" style="color: var(--sage); font-size: 1.1rem;"><i class="fa-regular fa-trash-can"></i></button>
        </td>
      </tr>
    `;
  }).join('');

  const totals = getCartTotals();
  const taxHtml = totals.tax > 0 ? `₹${totals.tax}` : '₹0';
  const shippingHtml = totals.shipping === 0 ? 'FREE' : `₹${totals.shipping}`;

  return `
    <div class="container" style="padding-top: 30px;">
      <h1 style="margin-bottom: 30px;">Your Garden Cart</h1>
      
      <div class="cart-layout">
        
        <!-- Cart Table List -->
        <div class="cart-table-card">
          <table class="cart-table">
            <thead>
              <tr>
                <th>Plant</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${tableRowsHtml}
            </tbody>
          </table>
          
          <div style="display: flex; justify-content: space-between; margin-top: 24px;">
            <a href="#shop" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-left"></i> Continue Shopping</a>
            <button class="btn btn-danger btn-sm" id="cart-clear-btn"><i class="fa-solid fa-xmark"></i> Clear Cart</button>
          </div>
        </div>

        <!-- Checkout Summary Card -->
        <aside class="cart-summary-card">
          <h3>Order Subtotal</h3>
          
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
            <span style="color: ${totals.shipping === 0 ? 'var(--primary-emerald)' : 'inherit'}; font-weight: 600;">${shippingHtml}</span>
          </div>
          
          <!-- Promo code entry -->
          <div class="coupon-widget">
            <input type="text" id="cart-coupon-input" placeholder="Promocode: WELCOME10">
            <button id="cart-coupon-apply">Apply</button>
          </div>
          
          <!-- Coupon Success/Error indicator -->
          <div id="coupon-feedback" style="font-size: 0.8rem; font-weight: 600; margin-bottom: 12px; display: none;"></div>

          <div class="summary-row total">
            <span>Total Cost:</span>
            <span id="cart-total-cost">₹${totals.total}</span>
          </div>

          <div style="margin-top: 24px;">
            <a href="#checkout" class="btn btn-primary btn-full">Proceed to Checkout <i class="fa-solid fa-arrow-right"></i></a>
          </div>

          <div style="margin-top: 16px; text-align: center; font-size: 0.75rem; color: var(--sage);">
            <p><i class="fa-solid fa-lock"></i> SSL Secured checkout verified by Razorpay</p>
          </div>
        </aside>

      </div>
    </div>
  `;
}
