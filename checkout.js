/* ================================================================
   FLEUR & FLOUR — checkout.js
   Reads from the same localStorage keys as main.js.
   All calculations mirror the cartSummary() logic in main.js.
   PaymentService is a clean stub ready for POST /api/v1/orders.
================================================================ */
'use strict';

/* ── Pricing config (must stay in sync with PRICING_CONFIG in main.js) ── */
const CO_PRICING = {
  TAX_RATE:            0.07,
  FREE_SHIPPING_ABOVE: 800,
  DISCOUNT_CODES: {
    FIRSTBATCH: 0.10,
    FLEUR15:    0.15,
    FLOUR20:    0.20,
  },
};

/* ── Shipping method catalogue ── */
const SHIPPING_METHODS = [
  {
    id:       'pickup',
    label:    'Store Pickup',
    emoji:    '🏪',
    desc:     'Ready same day · Collect at 42 Sukhumvit Soi 26, Bangkok',
    price:    0,
    note:     null,
    fridgeOk: true,
  },
  {
    id:       'grab',
    label:    'Grab Express',
    emoji:    '🟢',
    desc:     '1–2 hours · Bangkok only',
    price:    80,
    note:     null,
    fridgeOk: true,
  },
  {
    id:       'lineman',
    label:    'LINE MAN',
    emoji:    '🟡',
    desc:     '40–60 minutes · Bangkok only',
    price:    70,
    note:     null,
    fridgeOk: true,
  },
  {
    id:       'flash',
    label:    'Flash Express',
    emoji:    '⚡',
    desc:     '1–2 days · Nationwide · Non-refrigerated items only',
    price:    45,
    note:     'Suitable for shelf-stable items only (bread, cookies, seasonal). Not available for cakes, tarts or fresh pastries that require refrigeration.',
    fridgeOk: false,
  },
  {
    id:       'ems',
    label:    'EMS Thailand Post',
    emoji:    '📮',
    desc:     '2–3 days · Nationwide · Non-refrigerated items only',
    price:    55,
    note:     'Suitable for shelf-stable items only (bread, cookies, seasonal). Not available for cakes, tarts or fresh pastries that require refrigeration.',
    fridgeOk: false,
  },
];

/* ── Payment method catalogue ── */
const PAYMENT_METHODS = [
  {
    id:    'cod',
    label: 'Cash on Delivery / Pickup',
    emoji: '💵',
    desc:  'Pay in Thai Baht when you collect or receive your order',
    note:  null,
  },
  {
    id:    'credit',
    label: 'Credit Card',
    emoji: '💳',
    desc:  'Visa · Mastercard · AMEX',
    note:  'A secure payment link will be emailed after order confirmation.',
  },
  {
    id:    'debit',
    label: 'Debit Card',
    emoji: '🏧',
    desc:  'Any Thai bank debit card',
    note:  'A secure payment link will be emailed after order confirmation.',
  },
  {
    id:    'promptpay',
    label: 'PromptPay QR',
    emoji: '📱',
    desc:  'Scan with any Thai banking app',
    note:  'PromptPay QR code will be sent to your email. Scan to confirm your order.',
  },
  {
    id:    'transfer',
    label: 'Bank Transfer',
    emoji: '🏦',
    desc:  'Transfer within 24 hours to confirm your order',
    note:  'Bank account details will be emailed after you place your order.',
  },
];

/* ── Payment service stub ── */
const PaymentService = {
  /**
   * Submit an order to the backend.
   *
   * STUB — simulates a network call.
   * When the FastAPI backend is ready, replace the stub block with the
   * commented fetch() below and remove the simulation.
   *
   * Expected endpoint : POST /api/v1/orders
   * Expected response : { order_id: string, status: string }
   *
   * @param {object} payload
   * @returns {Promise<{ order_id: string, status: string }>}
   */
  async submitOrder(payload) {
    /* ── STUB ── remove when backend is live ── */
    await new Promise(r => setTimeout(r, 1400));
    return {
      order_id: 'FF-' + Date.now().toString(36).toUpperCase(),
      status:   'confirmed',
    };

    /* ── REAL — uncomment when FastAPI is ready ──
    const res = await fetch('/api/v1/orders', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || `Server error ${res.status}`);
    }
    return res.json();
    */
  },

  /**
   * Validate a coupon code.
   * Replace with a fetch to /api/v1/coupons/validate when backend is ready.
   * @param {string} code
   * @returns {{ valid: boolean, rate: number, message: string }}
   */
  validateCoupon(code) {
    const rate = CO_PRICING.DISCOUNT_CODES[code.toUpperCase()];
    return rate
      ? { valid: true,  rate, message: `${Math.round(rate * 100)}% discount applied!` }
      : { valid: false, rate: 0, message: 'Invalid coupon code.' };
  },
};

/* ================================================================
   HELPERS
================================================================ */
const LS_KEYS  = { CART: 'ff_cart', COUPON: 'ff_coupon' };
const safeNum  = v => isFinite(Number(v)) ? Number(v) : 0;
const coFmt      = n => `฿\u00A0${(isFinite(Number(n)) ? Math.round(Number(n)) : 0).toLocaleString('en-US')}`;
const co$ = (sel) => document.querySelector(sel);
const co$$ = (sel) => [...document.querySelectorAll(sel)];
/* ================================================================
   STATE
================================================================ */
 cart          = [];
 appliedCoupon = null;
let selectedShip  = SHIPPING_METHODS[0];   /* default: pickup */
let selectedPay   = PAYMENT_METHODS[0];    /* default: cod    */

/* ================================================================
   LOAD FROM LOCALSTORAGE
================================================================ */
function loadFromStorage() {
  try {
    const raw = JSON.parse(localStorage.getItem(LS_KEYS.CART) || '[]');

    cart = raw.map(item => ({
      ...item,
      id: Number(item.id),
      price: Number(item.price),
      qty: Number(item.qty) || 1,
      stock: Number(item.stock) || 99,
    }));

    const coupon = localStorage.getItem(LS_KEYS.COUPON);
    appliedCoupon = coupon ? JSON.parse(coupon) : null;

  } catch (e) {
    console.error(e);
     cart = [];
appliedCoupon = null;
  }
}

/* ================================================================
   CALCULATIONS
   Mirror of cartSummary() in main.js — shipping cost is injected
   from the selected shipping method instead of the flat config.
================================================================ */
  function calcTotals() {
  const subtotal       = cart.reduce((s, i) => s + safeNum(i.price) * safeNum(i.qty), 0);
  const itemCount      = cart.reduce((s, i) => s + safeNum(i.qty), 0);
  const discountRate   = safeNum(appliedCoupon?.rate ?? 0);
  const discountAmount = Math.round(subtotal * discountRate);
  const afterDiscount  = subtotal - discountAmount;

  /* Shipping: free when pickup, or when order exceeds free threshold */
  const rawShipping = selectedShip.price;
  const shipping    = rawShipping === 0
    ? 0
    : afterDiscount >= CO_PRICING.FREE_SHIPPING_ABOVE
      ? 0
      : rawShipping;

  const taxBase = afterDiscount + shipping;
  const tax     = Math.round(taxBase * CO_PRICING.TAX_RATE);
  const total   = taxBase + tax;

  return {
    subtotal, itemCount, discountRate, discountAmount,
    afterDiscount, shipping, taxBase, tax, total,
  };
}

/* ================================================================
   RENDER — ORDER ITEMS (sidebar)
================================================================ */
function renderItems() {
  const el = co$('#co-items-list');
  if (!el) return;

  el.innerHTML = cart.map(item => `
    <div class="co-order-item">
      <div class="co-order-img-wrap">
        <img class="co-order-img"
             src="../${item.image}"
             alt="${item.name}"/>
        <span class="co-order-qty-pill">${item.qty}</span>
      </div>

      <div class="co-order-info">
        <div class="co-order-name">${item.name}</div>
        <div class="co-order-cat">${item.category}</div>
      </div>

      <div class="co-order-line">
        ${coFmt(item.price * item.qty)}
      </div>
    </div>
  `).join('');
}

/* ================================================================
   RENDER — COUPON WIDGET
================================================================ */
function renderCoupon() {
  const el = co$('#co-coupon-wrap');
  if (!el) return;

  if (appliedCoupon) {
    el.innerHTML = `
      <div class="co-coupon-applied">
        <span>✓ <strong>${appliedCoupon.code}</strong> — ${Math.round(appliedCoupon.rate * 100)}% off</span>
        <span class="co-coupon-remove" id="co-rm-coupon">Remove</span>
      </div>`;
    co$('#co-rm-coupon')?.addEventListener('click', () => {
      appliedCoupon = null;
      
      renderCoupon();
      renderTotals();
    });
  } else {
    el.innerHTML = `
      <form class="co-coupon-form" id="co-coupon-form" novalidate>
        <input class="co-coupon-input" id="co-coupon-input"
               type="text" placeholder="Coupon code" autocomplete="off"/>
        <button class="co-coupon-apply" type="submit">Apply</button>
      </form>
      <p class="co-coupon-hint">Try: FIRSTBATCH · FLEUR15 · FLOUR20</p>`;

    co$('#co-coupon-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const code = (co$('#co-coupon-input')?.value || '').trim();
      if (!code) return;
      const result = PaymentService.validateCoupon(code);
      if (result.valid) {
        appliedCoupon = { code: code.toUpperCase(), rate: result.rate };
        localStorage.setItem(LS_KEYS.COUPON, JSON.stringify(appliedCoupon));
        showToast(`🎉 ${result.message}`);
      } else {
        showToast(`⚠️ ${result.message}`, true);
      }
      renderCoupon();
      renderTotals();
    });
  }
}

/* ================================================================
   RENDER — TOTALS
================================================================ */
function renderTotals() {
  const el = co$('#co-totals');
  if (!el) return;
  const t = calcTotals();

  const shippingCell = t.shipping === 0
    ? `<span class="co-total-free">${selectedShip.price === 0 ? 'Free (pickup)' : 'Free'}</span>`
    : coFmt(t.shipping);

  el.innerHTML = `
    <div class="co-total-row">
      <span>Subtotal (${t.itemCount} item${t.itemCount !== 1 ? 's' : ''})</span>
      <span>${coFmt(t.subtotal)}</span>
    </div>
    ${t.discountAmount > 0 ? `
    <div class="co-total-row discount">
      <span>Discount (${Math.round(t.discountRate * 100)}%)</span>
      <span>−${coFmt(t.discountAmount)}</span>
    </div>` : ''}
    <div class="co-total-row">
      <span>Shipping</span>
      <span>${shippingCell}</span>
    </div>
    <div class="co-total-row vat">
      <span>VAT (7%)</span>
      <span>${coFmt(t.tax)}</span>
    </div>
    <div class="co-total-row grand">
      <span>Grand Total</span>
      <span>${coFmt(t.total)}</span>
    </div>`;

  const btn = co$('#co-place-btn');
  if (btn) btn.disabled = cart.length === 0;
}

/* ================================================================
   RENDER — DELIVERY OPTIONS
================================================================ */
function renderDeliveryOptions() {
  const hasFridgeItem = cart.some(item => item.requiresFridge);

if(hasFridgeItem){


}
  const container = co$('#co-delivery-options');
  if (!container) return;

  container.innerHTML = SHIPPING_METHODS.map((m, idx) => `
    <div class="co-option${idx === 0 ? ' selected' : ''}"
         data-ship-id="${m.id}"
         role="radio"
         aria-checked="${idx === 0 ? 'true' : 'false'}"
         tabindex="0">
      <div class="co-option-radio"><div class="co-option-dot"></div></div>
      <div class="co-option-emoji">${m.emoji}</div>
      <div class="co-option-body">
        <div class="co-option-name">${m.label}${m.price === 0 ? '<span class="co-option-tag">Free</span>' : ''}</div>
        <div class="co-option-desc">${m.desc}</div>
        ${m.note ? `<div class="co-option-note">⚠️ ${m.note}</div>` : ''}
      </div>
      <div class="co-option-price">${m.price === 0 ? 'Free' : coFmt(m.price)}</div>
    </div>
  `).join('');

  co$$('#co-delivery-options .co-option').forEach(opt => {
    const activate = () => {
      co$$('#co-delivery-options .co-option').forEach(o => {
        o.classList.remove('selected');
        o.setAttribute('aria-checked', 'false');
      });
      opt.classList.add('selected');
      opt.setAttribute('aria-checked', 'true');

      const id = opt.dataset.shipId;
      selectedShip = SHIPPING_METHODS.find(m => m.id === id) || SHIPPING_METHODS[0];

      /* Show address card only when not pickup */
      const addrCard = co$('#co-addr-card');
      if (addrCard) addrCard.classList.toggle('show', id !== 'pickup');

      renderTotals();
    };
    opt.addEventListener('click', activate);
    opt.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
    });
  });
}

/* ================================================================
   RENDER — PAYMENT OPTIONS
================================================================ */
function renderPaymentOptions() {
  const container = co$('#co-payment-options');
  if (!container) return;

  container.innerHTML = PAYMENT_METHODS.map((m, idx) => `
    <div class="co-option${idx === 0 ? ' selected' : ''}"
         data-pay-id="${m.id}"
         role="radio"
         aria-checked="${idx === 0 ? 'true' : 'false'}"
         tabindex="0">
      <div class="co-option-radio"><div class="co-option-dot"></div></div>
      <div class="co-option-emoji">${m.emoji}</div>
      <div class="co-option-body">
        <div class="co-option-name">${m.label}</div>
        <div class="co-option-desc">${m.desc}</div>
        ${m.note ? `<div class="co-option-note">${m.note}</div>` : ''}
      </div>
    </div>
  `).join('');

  co$$('#co-payment-options .co-option').forEach(opt => {
    const activate = () => {
      co$$('#co-payment-options .co-option').forEach(o => {
        o.classList.remove('selected');
        o.setAttribute('aria-checked', 'false');
      });
      opt.classList.add('selected');
      opt.setAttribute('aria-checked', 'true');
      const id = opt.dataset.payId;
      selectedPay = PAYMENT_METHODS.find(m => m.id === id) || PAYMENT_METHODS[0];
    };
    
    opt.addEventListener('click', activate);
    opt.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
    });
  });
}

/* ================================================================
   FORM VALIDATION
================================================================ */
function validateForm() {
  let ok = true;

  const required = [
    { id: 'co-first', errId: 'co-err-first', test: v => v.length >= 1 },
    { id: 'co-last',  errId: 'co-err-last',  test: v => v.length >= 1 },
    { id: 'co-email', errId: 'co-err-email', test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id: 'co-phone', errId: 'co-err-phone', test: v => v.replace(/\D/g, '').length >= 8 },
  ];

  /* Address only required when delivery is not pickup */
  if (selectedShip.id !== 'pickup') {
    required.push({ id: 'co-address', errId: 'co-err-address', test: v => v.length >= 5 });
  }

  required.forEach(({ id, errId, test }) => {
    const input = document.getElementById(id);
    const err   = document.getElementById(errId);
    if (!input) return;
    const valid = test(input.value.trim());
    input.classList.toggle('invalid', !valid);
    if (err) err.classList.toggle('visible', !valid);
    if (!valid) ok = false;
  });

  return ok;
}

/* ================================================================
   BUILD API PAYLOAD
   Ready for POST /api/v1/orders — no changes needed on backend wiring.
================================================================ */
function buildPayload() {
  const t = calcTotals();
  return {
    customer: {
      first_name: document.getElementById('co-first')?.value.trim()   || '',
      last_name:  document.getElementById('co-last')?.value.trim()    || '',
      email:      document.getElementById('co-email')?.value.trim()   || '',
      phone:      document.getElementById('co-phone')?.value.trim()   || '',
      company:    document.getElementById('co-company')?.value.trim() || null,
    },
    delivery: {
      method_id:    selectedShip.id,
      method_label: selectedShip.label,
    },
    shipping_address: selectedShip.id !== 'pickup' ? {
      address:  document.getElementById('co-address')?.value.trim()  || '',
      district: document.getElementById('co-district')?.value.trim() || '',
      postcode: document.getElementById('co-postcode')?.value.trim() || '',
      city:     document.getElementById('co-city')?.value.trim()     || '',
      province: document.getElementById('co-province')?.value        || '',
      notes:    document.getElementById('co-notes')?.value.trim()    || null,
    } : null,
    payment: {
      method_id:    selectedPay.id,
      method_label: selectedPay.label,
    },
    items: cart.map(i => ({
      product_id:   i.id,
      product_name: i.name,
      category:     i.category,
      unit_price:   safeNum(i.price),
      quantity:     safeNum(i.qty),
      line_total:   Math.round(safeNum(i.price) * safeNum(i.qty)),
    })),
    pricing: {
      currency:        'THB',
      subtotal:        t.subtotal,
      coupon_code:     appliedCoupon?.code     ?? null,
      discount_rate:   t.discountRate,
      discount_amount: t.discountAmount,
      shipping:        t.shipping,
      tax_rate:        CO_PRICING.TAX_RATE,
      tax:             t.tax,
      grand_total:     t.total,
    },
    meta: {
      channel:    'web',
      placed_at:  new Date().toISOString(),
    },
  };
}

/* ================================================================
   PLACE ORDER
================================================================ */
function initPlaceOrder() {
  const btn = co$('#co-place-btn');
  if (!btn) return;
console.log("Place Order button clicked");
  btn.addEventListener('click', async () => {
    if (!validateForm()) {
      showToast('⚠️ Please complete all required fields', true);
      document.querySelector('.co-input.invalid, .co-field .invalid')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    btn.disabled    = true;
    btn.textContent = 'Placing order…';

    try {
      const payload = buildPayload();
      /* Log for debugging until backend is wired */
      console.info('[Fleur & Flour] Order payload:', JSON.stringify(payload, null, 2));

      const result = await PaymentService.submitOrder(payload);
console.log("STEP 1");

let currentStep=1;
function updateStepper(){
document

.querySelectorAll(".co-step")

.forEach((step,index)=>{

step.classList.remove(

"active",

"done"

);

if(index+1<currentStep){

step.classList.add("done");

}

else if(index+1===currentStep){

step.classList.add("active");

}

});
}

currentStep = 2;
updateStepper();

currentStep = 3;
updateStepper();

currentStep = 4;
updateStepper();



      /* Clear cart on success */
      
      
      localStorage.removeItem("ff_cart");

localStorage.removeItem("ff_coupon");

//updateCartBadge();

//renderCartDrawer();

      /* Show success screen */
      co$('#co-content')?.classList.add('hidden');
      const t = calcTotals();
      const successBox = co$('#co-success');

if (successBox) {

    const summary = co$("#co-summary-items");

    summary.innerHTML = "";

    
cart.forEach(item => {
  

    summary.innerHTML += `
    
    <div class="co-success-item">

        <img src="../${item.image}" alt="${item.name}">
        

        <div class="co-success-info">

            <div class="co-success-name">
                ${item.name}
            </div>

            <div class="co-success-qty">
                Qty × ${item.qty}
            </div>

        </div>

        <div class="co-success-price">
            ${coFmt(item.price * item.qty)}
        </div>

    </div>

    `;

});



co$('#co-content').classList.add('hidden');

successBox.classList.add("show");

console.log(successBox);
console.log(summary);


co$("#co-order-id").textContent=result.order_id;

co$("#co-summary-shipping").textContent=selectedShip.label;

co$("#co-summary-payment").textContent=selectedPay.label;

co$("#co-summary-total").textContent =
coFmt(t.total);




}

co$('#co-summary-subtotal').textContent = coFmt(t.subtotal);
co$('#co-summary-shipping-cost').textContent = coFmt(t.shipping);
co$('#co-summary-tax').textContent = coFmt(t.tax);
co$('#co-summary-total').textContent = coFmt(t.total);

      window.scrollTo({ top: 0, behavior: 'smooth' });
      

    } catch (err) {
      console.error('[Fleur & Flour] Order failed:', err);
      showToast('⚠️ Something went wrong — please try again or call us.', true);
      btn.disabled    = false;
      btn.textContent = 'Place Order';
    }
  });
}

/* ================================================================
   TOAST
================================================================ */
function showToast(msg, isErr = false) {
  const container = co$('#toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.style.borderLeft = `3px solid ${isErr ? '#c0392b' : 'var(--gold)'}`;
  el.innerHTML = `<span class="toast-text">${msg}</span>`;
  container.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  setTimeout(() => {
    el.classList.remove('show');
    el.addEventListener('transitionend', () => el.remove(), { once: true });
  }, 3500);
}

/* ================================================================
   BOOT
================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();

  /* Redirect if cart is empty */
  if (cart.length === 0) {
    co$('#co-empty')?.classList.add('show');
    co$('#co-content')?.classList.add('hidden');
    return;
  }

  




co$$('.co-step')[0].classList.add('done');
co$$('.co-step')[1].classList.add('active');
  

  renderItems();
  renderCoupon();
  renderTotals();
  renderDeliveryOptions();
  renderPaymentOptions();
  initPlaceOrder();
});

window.addEventListener(

"cart-updated",

()=>{

loadFromStorage();

renderItems();

renderTotals();

});



