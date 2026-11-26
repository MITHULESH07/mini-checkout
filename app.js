(() => {
  const PRODUCTS = {
    pen: { id: 'pen', name: 'Brass Fountain Pen', priceCents: 2800 },
    notebook: { id: 'notebook', name: 'Linen-Bound Notebook', priceCents: 1650 },
  };

  /** @type {Record<string, number>} */
  const cart = {};
  let orderPlaced = false;

  const productListEl = document.getElementById('product-list');
  const cartListEl = document.getElementById('cart-list');
  const emptyCartEl = document.getElementById('empty-cart-state') || document.getElementById('empty-cart-message');
  const orderTotalEl = document.getElementById('order-total');
  const checkoutFormEl = document.getElementById('checkout-form');
  const customerNameInput = document.getElementById('customer-name');
  const validationErrorEl = document.getElementById('validation-error');
  const placeOrderBtn = document.getElementById('place-order-btn');
  const confirmationEl = document.getElementById('order-confirmation');
  const confirmedNameEl = document.getElementById('confirmed-name');
  const orderReferenceEl = document.getElementById('order-reference');

  function formatCurrency(cents) {
    return `$${(cents / 100).toFixed(2)}`;
  }

  function getOrderTotalCents() {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const product = PRODUCTS[id];
      return product ? sum + product.priceCents * qty : sum;
    }, 0);
  }

  function clearValidationError() {
    validationErrorEl.hidden = true;
    validationErrorEl.textContent = '';
  }

  function showValidationError(message) {
    validationErrorEl.textContent = message;
    validationErrorEl.hidden = false;
  }

  function renderCart() {
    const entries = Object.entries(cart).filter(([, qty]) => qty > 0);

    if (entries.length === 0) {
      cartListEl.hidden = true;
      cartListEl.innerHTML = '';
      emptyCartEl.hidden = false;
    } else {
      emptyCartEl.hidden = true;
      cartListEl.hidden = false;
      cartListEl.innerHTML = entries
        .map(([id, qty]) => {
          const product = PRODUCTS[id];
          const lineTotal = formatCurrency(product.priceCents * qty);
          return `
            <li class="cart-item" data-cart-id="${id}" data-testid="cart-item-${id}">
              <div>
                <p class="cart-item-name">${product.name}</p>
                <p class="cart-item-unit">${formatCurrency(product.priceCents)} each</p>
              </div>
              <div class="cart-controls">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" data-action="dec" data-id="${id}" aria-label="Decrease quantity of ${product.name}" data-testid="dec-${id}">−</button>
                  <input type="number" class="qty-input" min="1" step="1" value="${qty}" data-action="input" data-id="${id}" aria-label="Quantity of ${product.name}" data-testid="qty-${id}" />
                  <button type="button" class="qty-btn" data-action="inc" data-id="${id}" aria-label="Increase quantity of ${product.name}" data-testid="inc-${id}">+</button>
                </div>
                <span class="line-total" data-testid="line-total-${id}">${lineTotal}</span>
                <button type="button" class="btn-link" data-action="remove" data-id="${id}" data-testid="remove-${id}">Remove</button>
              </div>
            </li>
          `;
        })
        .join('');
    }

    orderTotalEl.textContent = formatCurrency(getOrderTotalCents());
  }

  function updateQuantity(id, nextQty) {
    if (orderPlaced) return;
    clearValidationError();
    if (nextQty <= 0 || Number.isNaN(nextQty)) {
      delete cart[id];
    } else {
      cart[id] = Math.floor(nextQty);
    }
    renderCart();
  }

  productListEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-add-id]');
    if (!btn || orderPlaced) return;
    const id = btn.getAttribute('data-add-id');
    updateQuantity(id, (cart[id] || 0) + 1);
  });

  cartListEl.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target || orderPlaced) return;
    const action = target.getAttribute('data-action');
    const id = target.getAttribute('data-id');
    if (action === 'inc') {
      updateQuantity(id, (cart[id] || 0) + 1);
    } else if (action === 'dec') {
      updateQuantity(id, (cart[id] || 0) - 1);
    } else if (action === 'remove') {
      updateQuantity(id, 0);
    }
  });

  cartListEl.addEventListener('change', (event) => {
    const input = event.target.closest('input[data-action="input"]');
    if (!input || orderPlaced) return;
    const id = input.getAttribute('data-id');
    const parsed = parseInt(input.value, 10);
    updateQuantity(id, parsed);
  });

  customerNameInput.addEventListener('input', () => {
    if (!validationErrorEl.hidden) {
      clearValidationError();
    }
  });

  checkoutFormEl.addEventListener('submit', (event) => {
    event.preventDefault();
    if (orderPlaced) return;

    const totalCents = getOrderTotalCents();
    if (totalCents === 0) {
      showValidationError('Your cart is empty. Add at least one item before placing an order.');
      return;
    }

    const customerName = customerNameInput.value.trim();
    if (!customerName) {
      showValidationError('Please enter your full name to place the order.');
      customerNameInput.focus();
      return;
    }

    orderPlaced = true;
    clearValidationError();
    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = 'Order placed';
    customerNameInput.disabled = true;

    const reference = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    confirmedNameEl.textContent = customerName;
    orderReferenceEl.textContent = reference;
    confirmationEl.hidden = false;
  });

  renderCart();
})();
