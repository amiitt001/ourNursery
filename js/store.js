// THAI GREEN NURSERY - STATE MANAGEMENT STORE

// Simple Pub/Sub emitter for state changes
class EventEmitter {
  constructor() {
    this.events = {};
  }
  subscribe(event, callback) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(callback);
    return () => {
      this.events[event] = this.events[event].filter(cb => cb !== callback);
    };
  }
  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(callback => callback(data));
    }
  }
}

export const storeEvents = new EventEmitter();

// Initialize State from LocalStorage
const defaultUser = {
  name: "Aditya Verma",
  email: "aditya@example.com",
  isLoggedIn: true, // We start with a mock user logged in for immediate premium dashboard view
  orders: [
    {
      id: "TGN-98471-IN",
      date: "May 28, 2026",
      items: [
        { id: "snake-plant-laurentii", name: "Snake Plant Laurentii", price: 499, quantity: 1, image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=800&q=80" },
        { id: "zebra-haworthia", name: "Zebra Haworthia Succulent", price: 199, quantity: 2, image: "https://images.unsplash.com/photo-1613143323159-251f28b7e231?auto=format&fit=crop&w=800&q=80" }
      ],
      subtotal: 897,
      discount: 0,
      total: 897,
      status: "delivered", // ordered, processing, shipped, delivered
      address: "Flat 402, Green Glen Layout, Bellandur, Bengaluru - 560103"
    }
  ]
};

let currentUser = JSON.parse(localStorage.getItem("tgn_user"));
if (!currentUser) {
  currentUser = defaultUser;
  localStorage.setItem("tgn_user", JSON.stringify(currentUser));
}

let cart = JSON.parse(localStorage.getItem("tgn_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("tgn_wishlist")) || [];

// --- STORE ACTIONS & GETTERS ---

export const getCart = () => cart;
export const getWishlist = () => wishlist;
export const getCurrentUser = () => currentUser;

// CART ACTIONS
export const addToCart = (plant, quantity = 1) => {
  const existing = cart.find(item => item.id === plant.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: plant.id,
      name: plant.name,
      price: plant.price,
      image: plant.image,
      category: plant.category,
      quantity: quantity
    });
  }
  saveCart();
  showToast(`${plant.name} added to your garden cart!`);
};

export const updateQuantity = (plantId, quantity) => {
  const item = cart.find(item => item.id === plantId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart();
  }
};

export const removeFromCart = (plantId) => {
  const item = cart.find(i => i.id === plantId);
  cart = cart.filter(item => item.id !== plantId);
  saveCart();
  if (item) showToast(`${item.name} removed from cart.`);
};

export const clearCart = () => {
  cart = [];
  saveCart();
};

export const getCartTotals = () => {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 1499 || subtotal === 0 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18); // 18% GST standard for nursery goods
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total };
};

const saveCart = () => {
  localStorage.setItem("tgn_cart", JSON.stringify(cart));
  storeEvents.emit("cart_updated", cart);
};

// WISHLIST ACTIONS
export const toggleWishlist = (plant) => {
  const index = wishlist.findIndex(item => item.id === plant.id);
  if (index >= 0) {
    wishlist.splice(index, 1);
    showToast(`Removed ${plant.name} from wishlist.`);
  } else {
    wishlist.push({
      id: plant.id,
      name: plant.name,
      price: plant.price,
      image: plant.image,
      category: plant.category,
      rating: plant.rating
    });
    showToast(`Added ${plant.name} to wishlist!`);
  }
  saveWishlist();
};

export const isWishlisted = (plantId) => {
  return wishlist.some(item => item.id === plantId);
};

const saveWishlist = () => {
  localStorage.setItem("tgn_wishlist", JSON.stringify(wishlist));
  storeEvents.emit("wishlist_updated", wishlist);
};

// AUTH ACTIONS
export const loginUser = (email, password) => {
  // Simple Mock login validation
  const name = email.split("@")[0];
  const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
  
  currentUser = {
    name: formattedName,
    email: email,
    isLoggedIn: true,
    orders: currentUser ? currentUser.orders : []
  };
  localStorage.setItem("tgn_user", JSON.stringify(currentUser));
  storeEvents.emit("auth_updated", currentUser);
  showToast(`Welcome back, ${currentUser.name}!`);
  return true;
};

export const registerUser = (name, email, password) => {
  currentUser = {
    name: name,
    email: email,
    isLoggedIn: true,
    orders: []
  };
  localStorage.setItem("tgn_user", JSON.stringify(currentUser));
  storeEvents.emit("auth_updated", currentUser);
  showToast(`Account created! Welcome, ${name}!`);
  return true;
};

export const logoutUser = () => {
  currentUser = {
    name: "Guest",
    email: "",
    isLoggedIn: false,
    orders: []
  };
  localStorage.setItem("tgn_user", JSON.stringify(currentUser));
  storeEvents.emit("auth_updated", currentUser);
  showToast("Logged out successfully.");
};

// ORDER ACTIONS
export const createOrder = (shippingDetails) => {
  const totals = getCartTotals();
  const orderId = `TGN-${Math.floor(10000 + Math.random() * 90000)}-IN`;
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  
  const newOrder = {
    id: orderId,
    date: formattedDate,
    items: [...cart],
    subtotal: totals.subtotal,
    discount: 0,
    total: totals.total,
    status: "processing",
    address: `${shippingDetails.address}, ${shippingDetails.city} - ${shippingDetails.pincode}`
  };
  
  currentUser.orders.unshift(newOrder);
  localStorage.setItem("tgn_user", JSON.stringify(currentUser));
  clearCart();
  storeEvents.emit("auth_updated", currentUser);
  return newOrder;
};

// Global Toast utility
export const showToast = (message) => {
  const toast = document.getElementById("botanical-toast");
  if (!toast) return;
  toast.querySelector(".toast-message").innerText = message;
  toast.classList.add("active");
  setTimeout(() => {
    toast.classList.remove("active");
  }, 3000);
};
