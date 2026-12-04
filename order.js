const appSession = QualitySpiceSession.read();
if (!appSession || !appSession.name) {
  window.location.replace("login.html");
} else {
  const welcomeText = document.getElementById("welcomeText");
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const cartSavings = document.getElementById("cartSavings");
  const continuePayment = document.getElementById("continuePayment");
  const toast = document.getElementById("toast");
  const cart = new Map(appSession.cart.map(function (item) {
    return [item.id, item];
  }));
  let toastTimer;

  welcomeText.textContent = "Welcome, " + appSession.name;

  function formatPrice(amount) {
    return "₹" + amount.toLocaleString("en-IN");
  }

  function saveCart() {
    QualitySpiceSession.setCart(Array.from(cart.values()));
  }

  function renderCart() {
    let totalItems = 0;
    let totalPrice = 0;
    let originalTotal = 0;
    cartItems.textContent = "";

    cart.forEach(function (item) {
      totalItems += item.quantity;
      totalPrice += item.price * item.quantity;
      originalTotal += item.originalPrice * item.quantity;

      const row = document.createElement("div");
      row.className = "cart-row";
      if (item.image) {
        const image = document.createElement("img");
        image.className = "cart-item-image";
        image.src = item.image;
        image.alt = "";
        image.loading = "lazy";
        image.width = 88;
        image.height = 88;
        image.addEventListener("error", function () { image.hidden = true; }, { once: true });
        row.appendChild(image);
      }
      const details = document.createElement("div");
      details.className = "cart-item-details";
      details.textContent = item.name;
      const unitPrices = document.createElement("small");
      unitPrices.className = "cart-unit-prices";
      const unitSalePrice = document.createElement("strong");
      unitSalePrice.textContent = formatPrice(item.price) + " each";
      const unitOriginalPrice = document.createElement("del");
      unitOriginalPrice.textContent = formatPrice(item.originalPrice) + " each";
      const unitDiscount = document.createElement("span");
      unitDiscount.className = "discount-caption";
      unitDiscount.textContent = QualitySpiceSession.discountPercent + "% off";
      unitPrices.append(unitSalePrice, unitOriginalPrice, unitDiscount);
      details.appendChild(unitPrices);

      const controls = document.createElement("div");
      controls.className = "quantity-controls";
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.dataset.change = item.id;
      removeButton.dataset.delta = "-1";
      removeButton.setAttribute("aria-label", "Remove one " + item.name);
      removeButton.textContent = "−";
      const quantity = document.createElement("span");
      quantity.textContent = item.quantity;
      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.dataset.change = item.id;
      addButton.dataset.delta = "1";
      addButton.setAttribute("aria-label", "Add one " + item.name);
      addButton.textContent = "+";
      const linePrices = document.createElement("div");
      linePrices.className = "cart-line-prices";
      const linePrice = document.createElement("strong");
      linePrice.className = "cart-line-price";
      linePrice.textContent = formatPrice(item.price * item.quantity);
      const originalLinePrice = document.createElement("del");
      originalLinePrice.textContent = formatPrice(item.originalPrice * item.quantity);
      linePrices.append(linePrice, originalLinePrice);
      const removeItemButton = document.createElement("button");
      removeItemButton.type = "button";
      removeItemButton.className = "remove-item";
      removeItemButton.dataset.remove = item.id;
      removeItemButton.setAttribute("aria-label", "Remove " + item.name + " from your cart");
      removeItemButton.textContent = "Remove";
      controls.append(removeButton, quantity, addButton, removeItemButton);
      row.append(details, linePrices, controls);
      cartItems.appendChild(row);
    });

    if (cart.size === 0) {
      const emptyState = document.createElement("div");
      emptyState.className = "empty-cart-state";
      const heading = document.createElement("h3");
      heading.textContent = "Your cart is waiting";
      const emptyMessage = document.createElement("p");
      emptyMessage.textContent = "Pick a favourite from our Andhra kitchen and it’ll show up here.";
      const browseLink = document.createElement("a");
      browseLink.className = "button button-primary";
      browseLink.href = "index.html#menuTitle";
      browseLink.textContent = "Browse the menu";
      emptyState.append(heading, emptyMessage, browseLink);
      cartItems.appendChild(emptyState);
    }

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);
    cartSavings.textContent = formatPrice(originalTotal - totalPrice);
    continuePayment.disabled = cart.size === 0;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.hidden = true; }, 3500);
  }

  cartItems.addEventListener("click", function (event) {
    const removeButton = event.target.closest("[data-remove]");
    if (removeButton) {
      cart.delete(removeButton.dataset.remove);
      saveCart();
      renderCart();
      showToast("Item removed from your cart.");
      return;
    }

    const button = event.target.closest("[data-change]");
    if (!button) return;
    const item = cart.get(button.dataset.change);
    if (!item) return;
    item.quantity += Number(button.dataset.delta);
    if (item.quantity <= 0) cart.delete(button.dataset.change);
    saveCart();
    renderCart();
  });

  document.getElementById("continuePayment").addEventListener("click", function () {
    if (cart.size === 0) {
      showToast("Your order is empty. Add a dish from the menu first.");
      return;
    }
    window.location.href = "payment.html";
  });

  document.getElementById("signOut").addEventListener("click", function () {
    QualitySpiceSession.signOut();
    window.location.replace("login.html");
  });

  renderCart();
}
