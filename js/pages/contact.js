// THAI GREEN NURSERY - CONTACT US PAGE VIEW

export default function renderContact() {
  return `
    <div class="container" style="padding: 50px 0;">
      <div class="section-header">
        <h2>Get In Touch</h2>
        <p>Do you have inquiries about care, corporate orders, or rare species drops? Send us a message.</p>
      </div>

      <div class="contact-layout">
        
        <!-- Contact Information Cards -->
        <div class="contact-info-panel">
          <div class="contact-card">
            <i class="fa-solid fa-phone"></i>
            <div>
              <h4>Greenhouse Phone Helpline</h4>
              <p>+91 76796 00147</p>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 4px;">Available Mon - Sat, 9:00 AM - 6:00 PM</p>
            </div>
          </div>

          <a href="https://wa.me/c/917679600147" target="_blank" rel="noopener noreferrer" style="text-decoration: none; color: inherit; display: block;">
            <div class="contact-card" style="border: 1px solid rgba(37, 211, 102, 0.4); background-color: rgba(37, 211, 102, 0.03); cursor: pointer; transition: all 0.3s ease;">
              <i class="fa-brands fa-whatsapp" style="color: #25d366;"></i>
              <div>
                <h4 style="color: #128c7e;">Browse WhatsApp Catalog</h4>
                <p>Chat & order directly via WhatsApp</p>
                <p style="font-size: 0.8rem; color: var(--sage); margin-top: 4px;">Tap here to open our official digital catalog</p>
              </div>
            </div>
          </a>

          <div class="contact-card">
            <i class="fa-solid fa-envelope"></i>
            <div>
              <h4>Email Inquiries</h4>
              <p>care@thaigreennursery.in</p>
              <p style="font-size: 0.8rem; color: var(--sage); margin-top: 4px;">General support replies within 24 hours</p>
            </div>
          </div>

          <div class="contact-card">
            <i class="fa-solid fa-location-dot"></i>
            <div>
              <h4>Main Greenhouse Location</h4>
              <p>Thai Green Nursery, Vill: Boheragachi, P.O.- Prithiba, P.S.- Habra, West Bengal, Pin: 743704</p>
            </div>
          </div>

          <!-- Stylized Map Placeholder -->
          <div style="background-color: var(--white); border: 1px solid var(--border-light); border-radius: var(--border-radius); overflow: hidden; height: 180px; position: relative;">
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(rgba(45, 106, 79, 0.08), rgba(45, 106, 79, 0.04)), url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80') center/cover;"></div>
            <div style="position: absolute; z-index: 2; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; width: 80%;">
              <i class="fa-solid fa-map-location-dot" style="font-size: 2rem; color: var(--primary-emerald);"></i>
              <h4 style="margin: 8px 0 4px 0; font-family: var(--font-sans); font-size: 0.95rem; font-weight: 700;">Habra Greenhouse Hub</h4>
              <p style="font-size: 0.75rem; color: var(--primary-deep); font-weight: 600;">Open for public visits on Sundays (10 AM - 4 PM)</p>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="contact-form-card">
          <h3>Write Us a Message</h3>
          <p>Fill out the form below. Our horticulturists will review your queries and get back to you shortly.</p>
          
          <form id="contact-inquiry-form" onsubmit="event.preventDefault();">
            <div class="form-grid" style="margin-bottom: 20px;">
              <div class="form-group">
                <label>Your Full Name</label>
                <input type="text" class="form-control" id="contact-name" placeholder="e.g. Maya Roy" required>
              </div>
              <div class="form-group">
                <label>Email Address</label>
                <input type="email" class="form-control" id="contact-email" placeholder="e.g. maya@example.com" required>
              </div>
            </div>
            
            <div class="form-group" style="margin-bottom: 20px;">
              <label>Subject Topic</label>
              <select class="form-control" id="contact-subject" required>
                <option value="care">Plant Care Advice</option>
                <option value="orders">Online Order Status</option>
                <option value="rare">Rare Plant Restock Requests</option>
                <option value="corporate">Corporate & Bulk Gifting</option>
              </select>
            </div>

            <div class="form-group" style="margin-bottom: 24px;">
              <label>Message details</label>
              <textarea class="form-control" id="contact-message" rows="5" placeholder="Explain your inquiry in detail..." required></textarea>
            </div>

            <button type="submit" class="btn btn-primary btn-full">Send Inquiry Message <i class="fa-solid fa-paper-plane"></i></button>
          </form>

          <!-- Success banner hidden by default -->
          <div id="contact-success-panel" class="hidden text-center" style="animation: fadeIn 0.4s ease; padding: 20px 0;">
            <i class="fa-solid fa-circle-check" style="font-size: 3.5rem; color: var(--primary-emerald); margin-bottom: 16px;"></i>
            <h3>Message Sent Successfully!</h3>
            <p style="font-size: 0.95rem; color: var(--sage); margin-top: 8px;">Thank you for writing. Our botanical team has logged your inquiry. Check your email inbox shortly for a confirmation ticket.</p>
          </div>
        </div>

      </div>
    </div>
  `;
}
