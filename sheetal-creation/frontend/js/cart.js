/* =============================================
   CART.JS — Shared Cart Module (localStorage)
   Used by collection.js and customize.js
   ============================================= */

const SheetalCart = (() => {
  const STORAGE_KEY = 'sheetal_cart';
  const WISHLIST_KEY = 'sheetal_wishlist';

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch { return []; }
  }

  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    } catch { return []; }
  }

  function saveCart(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    _updateBadges();
    _dispatchChange();
  }

  function saveWishlist(items) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  }

  /* Add or increment item */
  function addItem(product) {
    const cart = getCart();
    const key = `${product.id}_${product.selectedSize}_${product.selectedColor}`;
    const idx = cart.findIndex(i => `${i.id}_${i.selectedSize}_${i.selectedColor}` === key);
    if (idx > -1) {
      cart[idx].quantity = Math.min(cart[idx].quantity + 1, 10);
    } else {
      cart.push({ ...product, quantity: 1, selected: true, addedAt: Date.now() });
    }
    saveCart(cart);
    return cart;
  }

  /* Remove a specific variant */
  function removeItem(id, size, color) {
    const cart = getCart().filter(i => !(i.id === id && i.selectedSize === size && i.selectedColor === color));
    saveCart(cart);
    return cart;
  }

  /* Remove multiple items by cartKey */
  function removeItems(keys) {
    const cart = getCart().filter(i => !keys.includes(`${i.id}_${i.selectedSize}_${i.selectedColor}`));
    saveCart(cart);
    return cart;
  }

  /* Update quantity (0 = remove) */
  function updateQuantity(id, size, color, qty) {
    let cart = getCart();
    if (qty <= 0) return removeItem(id, size, color);
    const item = cart.find(i => i.id === id && i.selectedSize === size && i.selectedColor === color);
    if (item) item.quantity = Math.min(qty, 10);
    saveCart(cart);
    return cart;
  }

  /* Toggle selected state */
  function toggleSelected(id, size, color) {
    const cart = getCart();
    const item = cart.find(i => i.id === id && i.selectedSize === size && i.selectedColor === color);
    if (item) item.selected = !item.selected;
    saveCart(cart);
    return cart;
  }

  function selectAll(val) {
    const cart = getCart().map(i => ({ ...i, selected: val }));
    saveCart(cart);
    return cart;
  }

  /* Wishlist */
  function toggleWishlist(product) {
    const list = getWishlist();
    const idx = list.findIndex(i => i.id === product.id);
    if (idx > -1) { list.splice(idx, 1); }
    else { list.push({ ...product, addedAt: Date.now() }); }
    saveWishlist(list);
    return list;
  }

  function isInWishlist(id) {
    return getWishlist().some(i => i.id === id);
  }

  /* Totals */
  function getCount() {
    return getCart().reduce((s, i) => s + i.quantity, 0);
  }

  function getSelectedCount() {
    return getCart().filter(i => i.selected).reduce((s, i) => s + i.quantity, 0);
  }

  function getTotal() {
    return getCart().reduce((s, i) => s + i.price * i.quantity, 0);
  }

  function getSelectedTotal() {
    return getCart().filter(i => i.selected).reduce((s, i) => s + i.price * i.quantity, 0);
  }

  function getOriginalSelectedTotal() {
    return getCart().filter(i => i.selected).reduce((s, i) => s + (i.originalPrice || i.price) * i.quantity, 0);
  }

  function clearCart() {
    saveCart([]);
  }

  /* Update all cart badge elements in page */
  function _updateBadges() {
    const count = getCount();
    document.querySelectorAll('.cart-badge').forEach(b => {
      b.textContent = count;
      b.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  function _dispatchChange() {
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { count: getCount(), total: getTotal() } }));
  }

  /* Format currency */
  function fmt(n) {
    return '₹' + n.toLocaleString('en-IN');
  }

  /* Init badges on load */
  function init() {
    _updateBadges();
  }

  return {
    getCart, getWishlist, addItem, removeItem, removeItems,
    updateQuantity, toggleSelected, selectAll,
    toggleWishlist, isInWishlist,
    getCount, getSelectedCount, getTotal,
    getSelectedTotal, getOriginalSelectedTotal,
    clearCart, fmt, init
  };
})();

/* Auto-init */
document.addEventListener('DOMContentLoaded', SheetalCart.init);
