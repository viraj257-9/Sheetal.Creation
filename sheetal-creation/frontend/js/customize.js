/* =============================================
   CUSTOMIZE.JS — Cart / Order Management Page
   ============================================= */

const CAT_GRADIENTS = {
  kurtis:['#8B1A4A','#E8B4C0'],'salwar-kameez':['#2E4A7E','#B8C6E8'],
  sarees:['#8A6A1A','#E8D090'],blouses:['#1A7A4A','#90E0B8'],
  lehenga:['#6B2FA0','#D4A0E8'],anarkali:['#CC3333','#F5A0A0'],
  palazzo:['#1A8A7A','#90E0D8'],sharara:['#CC6600','#F5C880'],
  dupatta:['#CC3377','#F5A0C8'],nightwear:['#1A2A7A','#9098C0'],
  'coord-sets':['#5A7A2A','#B0C880'],churidar:['#8B3A4A','#D09080'],
  'dhoti-style':['#5A4A1A','#C0A060'],'fusion-wear':['#4A1A7A','#A080D8'],
  bridal:['#6A0A0A','#C08040'],
};
const CAT_EMOJI = {
  kurtis:'👗','salwar-kameez':'👘',sarees:'🥻',blouses:'👚',
  lehenga:'💃',anarkali:'🎭',palazzo:'🌸',sharara:'✨',
  dupatta:'🧣',nightwear:'🌙','coord-sets':'👗',churidar:'🎀',
  'dhoti-style':'🪬','fusion-wear':'⭐',bridal:'👰'
};
const CAT_NAMES = {
  kurtis:'Kurtis','salwar-kameez':'Salwar Kameez',sarees:'Sarees',
  blouses:'Blouses',lehenga:'Lehenga Choli',anarkali:'Anarkali Suits',
  palazzo:'Palazzo Suits',sharara:'Sharara & Gharara',dupatta:'Dupatta & Stoles',
  nightwear:'Nightwear','coord-sets':'Co-ord Sets',churidar:'Churidar Sets',
  'dhoti-style':'Dhoti Style','fusion-wear':'Fusion Wear',bridal:'Bridal & Wedding',
};

const COUPON_CODES = {
  SHEETAL10: { type: 'percent', value: 10, label: '10% off on all orders' },
  FIRST20:   { type: 'percent', value: 20, label: '20% off for new customers' },
  FESTIVAL30:{ type: 'percent', value: 30, label: '30% off — festive special' },
  FLAT500:   { type: 'flat',    value: 500, label: '₹500 flat discount' },
  WELCOME:   { type: 'percent', value: 15, label: '15% welcome discount' },
};

const FREE_DELIVERY_THRESHOLD = 999;

let appliedCoupon = null;
let pendingDeleteKey = null;

/* ===================== INIT ===================== */
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  renderWishlistPreview();
  setupEvents();
  SheetalCart.init();
});

/* ===================== RENDER CART ===================== */
function renderCart() {
  const cart = SheetalCart.getCart();
  const emptyState = document.getElementById('emptyCartState');
  const cartLayout = document.getElementById('cartLayout');

  if (!cart.length) {
    emptyState.style.display = 'flex';
    cartLayout.style.display = 'none';
    return;
  }
  emptyState.style.display = 'none';
  cartLayout.style.display = 'grid';

  renderCartItems(cart);
  updateSummary(cart);
  updateToolbar(cart);
  updateDeliveryBanner(cart);
}

function renderCartItems(cart) {
  const list = document.getElementById('cartItemsList');
  list.innerHTML = cart.map(item => buildItemCard(item)).join('');
  attachItemEvents();
}

function buildItemCard(item) {
  const [g1, g2] = CAT_GRADIENTS[item.category] || ['#8B1A4A','#E8B4C0'];
  const emoji = CAT_EMOJI[item.category] || '👗';
  const catName = CAT_NAMES[item.category] || item.category;
  const key = `${item.id}_${item.selectedSize}_${item.selectedColor}`;
  const discount = Math.round((1 - item.price / (item.originalPrice || item.price)) * 100);

  const sizes = ['XS','S','M','L','XL','XXL'];
  const fabrics = ['Cotton','Silk','Georgette','Chiffon','Rayon','Crepe','Linen','Net'];

  return `
  <div class="cart-item-card${item.selected ? ' selected' : ''}" data-key="${key}" id="card-${key}">
    <div class="item-checkbox-wrap">
      <input type="checkbox" class="item-checkbox" data-key="${key}" ${item.selected ? 'checked' : ''} />
    </div>
    <div class="item-image">
      <div class="item-img-placeholder" style="background:linear-gradient(135deg,${g1},${g2})">${emoji}</div>
    </div>
    <div class="item-details">
      <div class="item-category-badge">${catName}</div>
      <div class="item-name">${item.name}</div>
      <div class="item-meta">
        <span class="item-meta-tag">
          <i class="fas fa-ruler-horizontal"></i> ${item.selectedSize}
        </span>
        <span class="item-meta-tag">
          <span class="color-preview" style="background:${item.selectedColor}"></span>
          Color
        </span>
        ${item.style ? `<span class="item-meta-tag"><i class="fas fa-tag"></i> ${item.style}</span>` : ''}
        ${item.fabric ? `<span class="item-meta-tag"><i class="fas fa-layer-group"></i> ${item.fabric}</span>` : ''}
      </div>

      <!-- Per-item customization -->
      <div class="item-customization">
        <div class="item-customization-title"><i class="fas fa-sliders-h"></i> Customize Order</div>
        <div class="item-customize-row">
          <span class="item-customize-label">Size:</span>
          <select class="item-size-selector" data-key="${key}">
            ${sizes.map(s => `<option${s === item.selectedSize ? ' selected' : ''}>${s}</option>`).join('')}
          </select>
          <span class="item-customize-label" style="margin-left:8px">Fabric:</span>
          <select class="item-fabric-selector" data-key="${key}">
            ${fabrics.map(f => `<option${f === item.fabric ? ' selected' : ''}>${f}</option>`).join('')}
          </select>
        </div>
        <textarea class="item-notes-input" data-key="${key}" placeholder="Special tailoring notes (e.g. measurements, embroidery preferences)..." rows="2">${item.notes || ''}</textarea>
      </div>

      <div class="item-bottom">
        <div class="item-price-section">
          <span class="item-price-current">${SheetalCart.fmt(item.price * item.quantity)}</span>
          <span class="item-price-original">${SheetalCart.fmt((item.originalPrice || item.price) * item.quantity)}</span>
          ${discount > 0 ? `<span class="item-price-off">${discount}% off</span>` : ''}
        </div>
        <div class="qty-control">
          <button class="qty-btn qty-dec" data-key="${key}" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
          <span class="qty-num">${item.quantity}</span>
          <button class="qty-btn qty-inc" data-key="${key}" ${item.quantity >= 10 ? 'disabled' : ''}>+</button>
        </div>
      </div>

      <div class="item-actions">
        <button class="item-action-btn item-remove-btn" data-key="${key}">
          <i class="fas fa-trash"></i> Remove
        </button>
        <button class="item-action-btn item-save-btn" data-key="${key}">
          <i class="fas fa-bookmark"></i> Save for Later
        </button>
        <button class="item-action-btn item-wish-btn" data-key="${key}">
          <i class="fas fa-heart"></i> Wishlist
        </button>
      </div>
    </div>
  </div>`;
}

/* ===================== ATTACH ITEM EVENTS ===================== */
function attachItemEvents() {
  // Checkbox
  document.querySelectorAll('.item-checkbox').forEach(cb => {
    cb.addEventListener('change', () => {
      const [id, size, color] = cb.dataset.key.split('_');
      SheetalCart.toggleSelected(id, size, color);
      const card = document.getElementById(`card-${cb.dataset.key}`);
      if (card) card.classList.toggle('selected', cb.checked);
      updateSummary(SheetalCart.getCart());
      updateSelectAll();
      updateToolbar(SheetalCart.getCart());
    });
  });

  // Qty decrement
  document.querySelectorAll('.qty-dec').forEach(btn => {
    btn.addEventListener('click', () => {
      const [id, size, color] = btn.dataset.key.split('_');
      const cart = SheetalCart.getCart();
      const item = cart.find(i => i.id === id && i.selectedSize === size);
      if (!item) return;
      const newQty = item.quantity - 1;
      if (newQty <= 0) { confirmDelete(btn.dataset.key); return; }
      SheetalCart.updateQuantity(id, size, color, newQty);
      renderCart();
    });
  });

  // Qty increment
  document.querySelectorAll('.qty-inc').forEach(btn => {
    btn.addEventListener('click', () => {
      const [id, size, color] = btn.dataset.key.split('_');
      const cart = SheetalCart.getCart();
      const item = cart.find(i => i.id === id && i.selectedSize === size);
      if (!item) return;
      SheetalCart.updateQuantity(id, size, color, item.quantity + 1);
      renderCart();
    });
  });

  // Remove
  document.querySelectorAll('.item-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => confirmDelete(btn.dataset.key));
  });

  // Save for Later
  document.querySelectorAll('.item-save-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const [id, size, color] = btn.dataset.key.split('_');
      const cart = SheetalCart.getCart();
      const item = cart.find(i => i.id === id && i.selectedSize === size);
      if (!item) return;
      SheetalCart.removeItem(id, size, color);
      // Store in wishlist as "saved for later"
      SheetalCart.toggleWishlist(item);
      renderCart();
      renderWishlistPreview();
      showToast('Saved for later!', 'info');
    });
  });

  // Move to Wishlist
  document.querySelectorAll('.item-wish-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const [id, size, color] = btn.dataset.key.split('_');
      const cart = SheetalCart.getCart();
      const item = cart.find(i => i.id === id && i.selectedSize === size);
      if (!item) return;
      SheetalCart.toggleWishlist(item);
      const isWishlisted = SheetalCart.isInWishlist(id);
      showToast(isWishlisted ? '❤️ Added to Wishlist' : 'Removed from Wishlist', 'info');
      renderWishlistPreview();
    });
  });

  // Size selector change
  document.querySelectorAll('.item-size-selector').forEach(sel => {
    sel.addEventListener('change', () => {
      const [id, oldSize, color] = sel.dataset.key.split('_');
      const cart = SheetalCart.getCart();
      const item = cart.find(i => i.id === id && i.selectedSize === oldSize);
      if (item) { item.selectedSize = sel.value; SheetalCart.saveCart ? null : null; }
      // Rebuild localStorage with updated size
      const allCart = SheetalCart.getCart();
      const target = allCart.find(i => i.id === id && i.selectedSize === oldSize);
      if (target) { target.selectedSize = sel.value; localStorage.setItem('sheetal_cart', JSON.stringify(allCart)); }
      showToast('Size updated!', 'success');
    });
  });

  // Notes
  document.querySelectorAll('.item-notes-input').forEach(ta => {
    ta.addEventListener('change', () => {
      const [id, size] = ta.dataset.key.split('_');
      const allCart = SheetalCart.getCart();
      const item = allCart.find(i => i.id === id && i.selectedSize === size);
      if (item) { item.notes = ta.value; localStorage.setItem('sheetal_cart', JSON.stringify(allCart)); }
    });
  });
}

/* ===================== SELECT ALL ===================== */
function updateSelectAll() {
  const cart = SheetalCart.getCart();
  const allSelected = cart.length > 0 && cart.every(i => i.selected);
  const cb = document.getElementById('selectAllCheckbox');
  if (cb) cb.checked = allSelected;
}

/* ===================== TOOLBAR ===================== */
function updateToolbar(cart) {
  const selectedCount = cart.filter(i => i.selected).length;
  const totalCount = cart.length;
  const el = document.getElementById('selectedCount');
  const totalEl = document.getElementById('totalItemsCount');
  if (el) el.textContent = selectedCount;
  if (totalEl) totalEl.textContent = totalCount;
  updateSelectAll();
}

/* ===================== DELIVERY BANNER ===================== */
function updateDeliveryBanner(cart) {
  const total = SheetalCart.getTotal();
  const fill = document.getElementById('deliveryProgressFill');
  const msg = document.getElementById('deliveryBannerMsg');
  const tag = document.getElementById('freeTag');
  if (!fill) return;
  const pct = Math.min((total / FREE_DELIVERY_THRESHOLD) * 100, 100);
  fill.style.width = pct + '%';
  if (total >= FREE_DELIVERY_THRESHOLD) {
    msg.innerHTML = '<span style="color:#1B5E20">🎉 You unlocked <strong>FREE delivery!</strong></span>';
    if (tag) tag.style.display = 'inline';
  } else {
    const remaining = FREE_DELIVERY_THRESHOLD - total;
    msg.innerHTML = `Add <strong>${SheetalCart.fmt(remaining)}</strong> more to get <strong>FREE delivery</strong>`;
    if (tag) tag.style.display = 'none';
  }
}

/* ===================== SUMMARY ===================== */
function updateSummary(cart) {
  const selectedItems = cart.filter(i => i.selected);
  const itemCount = selectedItems.reduce((s, i) => s + i.quantity, 0);
  const originalTotal = selectedItems.reduce((s, i) => s + ((i.originalPrice || i.price) * i.quantity), 0);
  const discountedTotal = selectedItems.reduce((s, i) => s + (i.price * i.quantity), 0);
  const productDiscount = originalTotal - discountedTotal;

  let couponDiscount = 0;
  if (appliedCoupon && discountedTotal > 0) {
    if (appliedCoupon.type === 'percent') couponDiscount = Math.round(discountedTotal * appliedCoupon.value / 100);
    else couponDiscount = Math.min(appliedCoupon.value, discountedTotal);
  }

  const afterCoupon = discountedTotal - couponDiscount;
  const deliveryCharge = afterCoupon > 0 && afterCoupon < FREE_DELIVERY_THRESHOLD ? 99 : 0;
  const total = afterCoupon + deliveryCharge;
  const totalSavings = productDiscount + couponDiscount + (deliveryCharge === 0 && afterCoupon > 0 ? 99 : 0);

  // DOM updates
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('summaryItemCount', itemCount);
  set('summaryOriginal', SheetalCart.fmt(originalTotal));
  set('summaryDiscount', `−${SheetalCart.fmt(productDiscount)}`);
  set('summaryDelivery', deliveryCharge === 0 ? (afterCoupon > 0 ? 'FREE' : '₹0') : `₹${deliveryCharge}`);
  set('summaryTotal', SheetalCart.fmt(total));
  set('modalTotal', SheetalCart.fmt(total));

  const dEl = document.getElementById('summaryDelivery');
  if (dEl) dEl.className = deliveryCharge === 0 && afterCoupon > 0 ? 'free-delivery-val' : '';

  const couponRow = document.getElementById('couponRow');
  if (couponRow) {
    couponRow.style.display = couponDiscount > 0 ? 'flex' : 'none';
    set('summaryCoupon', `−${SheetalCart.fmt(couponDiscount)}`);
  }

  const savingsTag = document.getElementById('savingsTag');
  if (savingsTag) {
    savingsTag.style.display = totalSavings > 0 ? 'flex' : 'none';
    set('savingsAmount', SheetalCart.fmt(totalSavings));
  }

  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) checkoutBtn.disabled = itemCount === 0;
}

/* ===================== WISHLIST PREVIEW ===================== */
function renderWishlistPreview() {
  const wishlist = SheetalCart.getWishlist();
  const card = document.getElementById('wishlistPreviewCard');
  const items = document.getElementById('wishlistPreviewItems');
  if (!card || !items) return;
  if (!wishlist.length) { card.style.display = 'none'; return; }
  card.style.display = 'block';
  items.innerHTML = wishlist.slice(0, 3).map(item => {
    const [g1, g2] = CAT_GRADIENTS[item.category] || ['#8B1A4A','#E8B4C0'];
    const emoji = CAT_EMOJI[item.category] || '👗';
    return `
    <div class="saved-item-card">
      <div class="saved-item-img">
        <div class="item-img-placeholder" style="background:linear-gradient(135deg,${g1},${g2});font-size:1.4rem">${emoji}</div>
      </div>
      <div class="saved-item-info">
        <div class="saved-item-name">${item.name.slice(0,35)}${item.name.length>35?'...':''}</div>
        <div class="saved-item-price">${SheetalCart.fmt(item.price)}</div>
        <div class="saved-item-actions">
          <button class="saved-move-btn" onclick="moveToCart('${item.id}')">Move to Cart</button>
        </div>
      </div>
    </div>`;
  }).join('');

  // Saved for later section
  const savedSection = document.getElementById('savedLaterSection');
  const savedList = document.getElementById('savedItemsList');
  const savedCount = document.getElementById('savedCount');
  if (savedSection && savedList) {
    if (wishlist.length) {
      savedSection.style.display = 'block';
      if (savedCount) savedCount.textContent = `(${wishlist.length})`;
      savedList.innerHTML = wishlist.map(item => {
        const [g1, g2] = CAT_GRADIENTS[item.category] || ['#8B1A4A','#E8B4C0'];
        const emoji = CAT_EMOJI[item.category] || '👗';
        return `
        <div class="saved-item-card">
          <div class="saved-item-img">
            <div class="item-img-placeholder" style="background:linear-gradient(135deg,${g1},${g2});font-size:1.4rem">${emoji}</div>
          </div>
          <div class="saved-item-info">
            <div class="saved-item-name">${item.name.slice(0,40)}${item.name.length>40?'...':''}</div>
            <div class="saved-item-price">${SheetalCart.fmt(item.price)}</div>
            <div class="saved-item-actions">
              <button class="saved-move-btn" onclick="moveToCart('${item.id}')"><i class="fas fa-cart-plus"></i> Move to Cart</button>
              <button class="saved-move-btn" style="border-color:#CC3333;color:#CC3333" onclick="removeFromWishlist('${item.id}')"><i class="fas fa-times"></i></button>
            </div>
          </div>
        </div>`;
      }).join('');
    } else {
      savedSection.style.display = 'none';
    }
  }
}

window.moveToCart = function(id) {
  const wishlist = SheetalCart.getWishlist();
  const item = wishlist.find(i => i.id === id);
  if (!item) return;
  SheetalCart.addItem({ ...item, selectedSize: item.selectedSize || 'M', selectedColor: item.selectedColor || item.colors?.[0] || '#8B1A4A' });
  SheetalCart.toggleWishlist(item); // remove from wishlist
  renderCart();
  renderWishlistPreview();
  showToast('✅ Moved to cart!', 'success');
};

window.removeFromWishlist = function(id) {
  const wishlist = SheetalCart.getWishlist();
  const item = wishlist.find(i => i.id === id);
  if (item) SheetalCart.toggleWishlist(item);
  renderWishlistPreview();
  showToast('Removed from wishlist', 'info');
};

/* ===================== DELETE CONFIRM ===================== */
function confirmDelete(key) {
  pendingDeleteKey = key;
  document.getElementById('deleteBackdrop').classList.add('active');
  document.getElementById('confirmDialog').classList.add('active');
}

function closeConfirm() {
  pendingDeleteKey = null;
  document.getElementById('deleteBackdrop').classList.remove('active');
  document.getElementById('confirmDialog').classList.remove('active');
}

/* ===================== EVENTS ===================== */
function setupEvents() {
  // Select all
  document.getElementById('selectAllCheckbox').addEventListener('change', e => {
    SheetalCart.selectAll(e.target.checked);
    renderCart();
  });

  // Bulk delete
  document.getElementById('bulkDeleteBtn').addEventListener('click', () => {
    const selectedKeys = SheetalCart.getCart().filter(i => i.selected).map(i => `${i.id}_${i.selectedSize}_${i.selectedColor}`);
    if (!selectedKeys.length) { showToast('Select items to delete', 'error'); return; }
    document.getElementById('confirmTitle').textContent = `Remove ${selectedKeys.length} item(s)?`;
    document.getElementById('confirmMsg').textContent = `This will remove ${selectedKeys.length} selected item(s) from your cart.`;
    document.getElementById('confirmOk').onclick = () => {
      SheetalCart.removeItems(selectedKeys);
      closeConfirm();
      renderCart();
      showToast(`${selectedKeys.length} item(s) removed`, 'info');
    };
    document.getElementById('deleteBackdrop').classList.add('active');
    document.getElementById('confirmDialog').classList.add('active');
  });

  // Bulk wishlist
  document.getElementById('bulkWishlistBtn').addEventListener('click', () => {
    const selectedItems = SheetalCart.getCart().filter(i => i.selected);
    if (!selectedItems.length) { showToast('Select items first', 'error'); return; }
    selectedItems.forEach(item => SheetalCart.toggleWishlist(item));
    showToast(`${selectedItems.length} item(s) added to wishlist`, 'info');
    renderWishlistPreview();
  });

  // Confirm delete OK
  document.getElementById('confirmOk').addEventListener('click', () => {
    if (!pendingDeleteKey) { closeConfirm(); return; }
    const [id, size, color] = pendingDeleteKey.split('_');
    const card = document.getElementById(`card-${pendingDeleteKey}`);
    if (card) { card.classList.add('removing'); setTimeout(() => { SheetalCart.removeItem(id, size, color); renderCart(); renderWishlistPreview(); }, 300); }
    else { SheetalCart.removeItem(id, size, color); renderCart(); }
    closeConfirm();
    showToast('Item removed from cart', 'info');
  });

  document.getElementById('confirmCancel').addEventListener('click', closeConfirm);
  document.getElementById('deleteBackdrop').addEventListener('click', closeConfirm);

  // Coupon
  document.getElementById('applyCouponBtn').addEventListener('click', applyCoupon);
  document.getElementById('couponInput').addEventListener('keydown', e => { if (e.key === 'Enter') applyCoupon(); });
  document.querySelectorAll('.coupon-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      document.getElementById('couponInput').value = tag.dataset.code;
      applyCoupon();
    });
  });

  // Checkout
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (!SheetalCart.getCart().filter(i => i.selected).length) { showToast('Select items to checkout', 'error'); return; }
    document.getElementById('checkoutBackdrop').classList.add('active');
    document.getElementById('checkoutModal').classList.add('active');
  });
  document.getElementById('closeCheckoutModal').addEventListener('click', () => {
    document.getElementById('checkoutBackdrop').classList.remove('active');
    document.getElementById('checkoutModal').classList.remove('active');
  });
  document.getElementById('checkoutBackdrop').addEventListener('click', () => {
    document.getElementById('checkoutBackdrop').classList.remove('active');
    document.getElementById('checkoutModal').classList.remove('active');
  });

  // Place order
  document.getElementById('checkoutForm').addEventListener('submit', e => {
    e.preventDefault();
    placeOrder();
  });

  // Success modal close
  document.getElementById('successBackdrop').addEventListener('click', () => {
    document.getElementById('successBackdrop').classList.remove('active');
    document.getElementById('successModal').classList.remove('active');
  });
}

function applyCoupon() {
  const code = document.getElementById('couponInput').value.trim().toUpperCase();
  const statusEl = document.getElementById('couponStatus');
  if (!code) { statusEl.textContent = 'Please enter a coupon code'; statusEl.className = 'coupon-status error'; return; }
  if (COUPON_CODES[code]) {
    appliedCoupon = COUPON_CODES[code];
    statusEl.textContent = `✅ Coupon applied! ${appliedCoupon.label}`;
    statusEl.className = 'coupon-status success';
    updateSummary(SheetalCart.getCart());
    showToast(`Coupon ${code} applied!`, 'success');
  } else {
    appliedCoupon = null;
    statusEl.textContent = '❌ Invalid coupon code. Try: SHEETAL10, FIRST20, FESTIVAL30';
    statusEl.className = 'coupon-status error';
    updateSummary(SheetalCart.getCart());
  }
}

function placeOrder() {
  const selectedItems = SheetalCart.getCart().filter(i => i.selected);
  if (!selectedItems.length) return;

  // Generate order ID
  const orderId = 'SC-' + Date.now().toString().slice(-6);
  document.getElementById('generatedOrderId').textContent = orderId;

  // Close checkout modal
  document.getElementById('checkoutBackdrop').classList.remove('active');
  document.getElementById('checkoutModal').classList.remove('active');

  // Remove purchased items from cart
  const keys = selectedItems.map(i => `${i.id}_${i.selectedSize}_${i.selectedColor}`);
  SheetalCart.removeItems(keys);

  // Show success
  document.getElementById('successBackdrop').classList.add('active');
  document.getElementById('successModal').classList.add('active');

  renderCart();
  renderWishlistPreview();
  showToast('🎉 Order placed successfully!', 'success');
}

/* ===================== TOAST ===================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

window.addEventListener('cartUpdated', () => {
  renderCart();
  renderWishlistPreview();
});
