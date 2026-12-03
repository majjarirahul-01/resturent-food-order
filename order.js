const appSession = QualitySpiceSession.read();
if (!appSession || !appSession.name) {
  window.location.replace("login.html");
} else {
  const welcomeText = document.getElementById("welcomeText");
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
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
    cartItems.textContent = "";

    cart.forEach(function (item) {
      totalItems += item.quantity;
      totalPrice += item.price * item.quantity;

      const row = document.createElement("div");
      row.className = "cart-row";
      const details = document.createElement("div");
      details.textContent = item.name;
      const price = document.createElement("small");
      price.textContent = formatPrice(item.price * item.quantity);
      details.appendChild(price);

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
      controls.append(removeButton, quantity, addButton);
      row.append(details, controls);
      cartItems.appendChild(row);
    });

    if (cart.size === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "empty-cart";
      emptyMessage.textContent = "Your order is empty. Choose something delicious from the menu.";
      cartItems.appendChild(emptyMessage);
    }

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.hidden = true; }, 3500);
  }

  cartItems.addEventListener("click", function (event) {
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
