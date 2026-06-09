import { CONFIG } from './config.js';

export function initChatbot() {
  // Create and inject chatbot HTML elements
  const chatbotContainer = document.createElement('div');
  chatbotContainer.id = 'chatbot-integration-container';
  chatbotContainer.innerHTML = `
    <!-- Floating Chatbot Button -->
    <div class="chatbot-float-btn" id="chatbot-float-btn">
      <i class="fa-solid fa-robot"></i>
      <span class="chatbot-tooltip">Garden Assistant</span>
    </div>

    <!-- Chatbot Window -->
    <div class="chatbot-window" id="chatbot-window">
      <div class="chatbot-header">
        <div class="chatbot-header-info">
          <div class="chatbot-avatar">
            <i class="fa-solid fa-robot"></i>
          </div>
          <div>
            <h4>${CONFIG.nurseryShortName} Assistant</h4>
            <span class="chatbot-status"><span class="status-dot"></span> Online</span>
          </div>
        </div>
        <button class="chatbot-close-btn" id="chatbot-close-btn">&times;</button>
      </div>
      <div class="chatbot-messages" id="chatbot-messages"></div>
      <div class="chatbot-quick-replies" id="chatbot-quick-replies"></div>
      <div class="chatbot-input-container">
        <input type="text" id="chatbot-input" placeholder="Ask about plant care, location..." autocomplete="off">
        <button id="chatbot-send-btn" aria-label="Send message"><i class="fa-solid fa-paper-plane"></i></button>
      </div>
    </div>
  `;
  document.body.appendChild(chatbotContainer);

  const floatBtn = document.getElementById('chatbot-float-btn');
  const windowEl = document.getElementById('chatbot-window');
  const closeBtn = document.getElementById('chatbot-close-btn');
  const messagesContainer = document.getElementById('chatbot-messages');
  const inputEl = document.getElementById('chatbot-input');
  const sendBtn = document.getElementById('chatbot-send-btn');
  const quickRepliesContainer = document.getElementById('chatbot-quick-replies');

  // Toggle chatbot visibility
  floatBtn.addEventListener('click', () => {
    windowEl.classList.toggle('active');
    if (windowEl.classList.contains('active')) {
      inputEl.focus();
      if (messagesContainer.children.length === 0) {
        sendBotGreeting();
      }
    }
  });

  closeBtn.addEventListener('click', () => {
    windowEl.classList.remove('active');
  });

  // Handle send actions
  sendBtn.addEventListener('click', handleUserSend);
  inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleUserSend();
    }
  });

  // Setup initial quick replies
  const defaultQuickReplies = [
    { label: 'Recommend a plant', query: 'Recommend a plant' },
    { label: 'Greenhouse location', query: 'Where is your greenhouse?' },
    { label: 'Order tracking info', query: 'How do I track my order?' },
    { label: 'Talk to human expert', query: 'Contact support' }
  ];

  function renderQuickReplies(replies) {
    quickRepliesContainer.innerHTML = '';
    replies.forEach(reply => {
      const chip = document.createElement('button');
      chip.className = 'quick-reply-chip';
      chip.textContent = reply.label;
      chip.addEventListener('click', () => {
        addMessage(reply.query, 'user');
        quickRepliesContainer.style.display = 'none'; // Temporarily hide replies
        setTimeout(() => {
          respondToUser(reply.query);
        }, 600);
      });
      quickRepliesContainer.appendChild(chip);
    });
    quickRepliesContainer.style.display = 'flex';
  }

  function addMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `chatbot-msg ${sender}`;
    // Support simple line breaks and markdown links
    let formattedText = text
      .replace(/\n/g, '<br>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    
    msg.innerHTML = formattedText;
    messagesContainer.appendChild(msg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function sendBotGreeting() {
    addMessage(`Namaste! Welcome to ${CONFIG.nurseryName}. I am your botanical assistant. How can I help you beautify your space today?`, 'bot');
    renderQuickReplies(defaultQuickReplies);
  }

  function handleUserSend() {
    const text = inputEl.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    inputEl.value = '';
    quickRepliesContainer.style.display = 'none';

    // Simulate thinking and reply
    setTimeout(() => {
      respondToUser(text);
    }, 800);
  }

  function respondToUser(query) {
    const text = query.toLowerCase();
    let reply = '';

    if (text.includes('hello') || text.includes('hi') || text.includes('hey') || text.includes('namaste')) {
      reply = `Hello! How can I help you today? You can ask me about our greenhouse location, how to track your order, or check out our premium plant recommendations.`;
    } else if (text.includes('recommend') || text.includes('suggest') || text.includes('buy') || text.includes('shop') || text.includes('plant')) {
      reply = `We grow a beautiful selection of acclimated plants! \n\nCheck out our [Shop Catalog](#shop) to view all plants, or select [Plant Categories](#categories) to browse by groups (such as Air Purifiers, Flowering, Fruit, and Succulents).\n\nIf you tell me if this is for indoor/low-light or outdoor/bright-sun, I can give you custom suggestions!`;
    } else if (text.includes('indoor') || text.includes('low-light') || text.includes('room') || text.includes('office')) {
      reply = `For indoor and low-light spaces, I highly recommend:\n🍀 **Snake Plant** (super hardy & air-purifying)\n🍀 **Monstera Deliciosa** (gorgeous split leaves)\n🍀 **Zanzibar Gem (ZZ Plant)** (very low maintenance)\n\nYou can order these directly in our [Shop](#shop)!`;
    } else if (text.includes('outdoor') || text.includes('sun') || text.includes('garden') || text.includes('terrace')) {
      reply = `For outdoor and sunny locations, check out:\n☀️ **Miyazaki Mango** (rare, sweet, high-yield)\n☀️ **Black Diamond Guava** (unique black foliage, delicious fruit)\n☀️ **Ganesh Anar** (sweet pomegranate, thrives in sun)\n\nBrowse fruits under [Plant Categories](#categories)!`;
    } else if (text.includes('location') || text.includes('address') || text.includes('where') || text.includes('estate') || text.includes('noida')) {
      reply = `Our main greenhouse and experience center is located at:\n📍 **${CONFIG.address}**\n\nWe are open from 9:00 AM to 6:00 PM daily. Drop by to see our botanical collection!`;
    } else if (text.includes('contact') || text.includes('phone') || text.includes('support') || text.includes('human') || text.includes('expert') || text.includes('whatsapp') || text.includes('number') || text.includes('call')) {
      reply = `You can connect with us directly:\n📞 Call us: **${CONFIG.phone}**\n✉️ Email: **${CONFIG.email}**\n🟢 Chat directly with a support expert on [WhatsApp](${CONFIG.whatsappLink}).`;
    } else if (text.includes('track') || text.includes('order') || text.includes('status') || text.includes('delivery')) {
      reply = `You can easily track your plants! Head over to our [Order Tracking page](#tracking), enter your email address and Order ID to see real-time updates on your shipment.`;
    } else if (text.includes('price') || text.includes('cost') || text.includes('payment') || text.includes('pay')) {
      reply = `All plant prices are transparently listed in our [Shop catalog](#shop). We accept all major cards, UPI, and netbanking securely via Razorpay at checkout!`;
    } else {
      reply = `Thank you for your message! For detailed inquiries about wholesale orders, rare plants, or special care advice, feel free to speak directly with our horticultural expert on [WhatsApp](${CONFIG.whatsappLink}) or email us at **${CONFIG.email}**.`;
    }

    addMessage(reply, 'bot');
    
    // Re-render quick replies to help user continue
    setTimeout(() => {
      renderQuickReplies(defaultQuickReplies);
    }, 300);
  }
}
