const appSession = QualitySpiceSession.read();
if (!appSession || !appSession.name) {
  window.location.replace("login.html");
} else if (appSession.cart.length === 0) {
  window.location.replace(appSession.order ? "tracking.html" : "order.html");
} else {
  const welcomeText = document.getElementById("welcomeText");
  const paymentTotal = document.getElementById("paymentTotal");
  const paymentSavings = document.getElementById("paymentSavings");
  const checkoutItems = document.getElementById("checkoutItems");
  const toast = document.getElementById("toast");
  const upiDetails = document.getElementById("upiDetails");
  const cardDetails = document.getElementById("cardDetails");
  const fullName = document.getElementById("fullName");
  const deliveryPhone = document.getElementById("deliveryPhone");
  const deliveryAddress = document.getElementById("deliveryAddress");
  let toastTimer;

  welcomeText.textContent = "Welcome, " + appSession.name;
  const total = appSession.cart.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);
  const originalTotal = appSession.cart.reduce(function (sum, item) {
    return sum + item.originalPrice * item.quantity;
  }, 0);
  paymentTotal.textContent = "₹" + total.toLocaleString("en-IN");
  paymentSavings.textContent = "₹" + (originalTotal - total).toLocaleString("en-IN");
  appSession.cart.forEach(function (item) {
    const row = document.createElement("div");
    row.className = "checkout-item";
    if (item.image) {
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = "";
      image.width = 52;
      image.height = 52;
      image.loading = "lazy";
      image.addEventListener("error", function () { image.hidden = true; }, { once: true });
      row.appendChild(image);
    }
    const details = document.createElement("div");
    details.className = "checkout-item-details";
    const name = document.createElement("strong");
    name.textContent = item.name;
    const quantity = document.createElement("span");
    quantity.textContent = "Qty " + item.quantity;
    const prices = document.createElement("div");
    prices.className = "checkout-item-prices";
    const price = document.createElement("strong");
    price.textContent = "₹" + (item.price * item.quantity).toLocaleString("en-IN");
    const originalPrice = document.createElement("del");
    originalPrice.textContent = "₹" + (item.originalPrice * item.quantity).toLocaleString("en-IN");
    prices.append(price, originalPrice);
    details.append(name, quantity);
    row.append(details, prices);
    checkoutItems.appendChild(row);
  });
  if (appSession.customerDetails) {
    fullName.value = appSession.customerDetails.fullName;
    deliveryPhone.value = appSession.customerDetails.phone;
    deliveryAddress.value = appSession.customerDetails.address;
  } else {
    deliveryPhone.value = appSession.phone || appSession.name.replace(/\D/g, "").slice(-10);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.hidden = true; }, 3500);
  }

  function updatePaymentDetails() {
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
    upiDetails.hidden = !selectedMethod || selectedMethod.value !== "upi";
    cardDetails.hidden = !selectedMethod || selectedMethod.value !== "card";
  }

  document.querySelectorAll('input[name="paymentMethod"]').forEach(function (option) {
    option.addEventListener("change", updatePaymentDetails);
  });

  document.getElementById("confirmPayment").addEventListener("click", function () {
    const customerName = fullName.value.trim();
    const phone = deliveryPhone.value.replace(/\D/g, "").slice(0, 10);
    const address = deliveryAddress.value.trim();
    if (!customerName) {
      showToast("Enter your full name.");
      fullName.focus();
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      showToast("Enter a valid 10-digit Indian mobile number.");
      deliveryPhone.value = phone;
      deliveryPhone.focus();
      return;
    }
    if (address.length < 10) {
      showToast("Enter your complete delivery address.");
      deliveryAddress.focus();
      return;
    }

    deliveryPhone.value = phone;
    QualitySpiceSession.setCustomerDetails({
      fullName: customerName,
      phone: phone,
      address: address
    });

    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
    if (!selectedMethod) {
      showToast("Choose a payment method to continue.");
      return;
    }
    if (selectedMethod.value === "upi") {
      const upiId = document.getElementById("upiId").value.trim();
      if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/.test(upiId)) {
        showToast("Enter a valid UPI ID, such as name@bank.");
        document.getElementById("upiId").focus();
        return;
      }
    }
    if (selectedMethod.value === "card") {
      const bankName = document.getElementById("bankName").value.trim();
      const cardholderName = document.getElementById("cardholderName").value.trim();
      const cardNumber = document.getElementById("cardNumber").value.replace(/\D/g, "");
      const expiryDate = document.getElementById("expiryDate").value.trim();
      const cvv = document.getElementById("cvv").value.trim();
      if (!bankName || !cardholderName) {
        showToast("Enter the bank and cardholder name.");
        (!bankName ? document.getElementById("bankName") : document.getElementById("cardholderName")).focus();
        return;
      }
      if (cardNumber.length < 16) {
        showToast("Enter a valid debit card number.");
        document.getElementById("cardNumber").focus();
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)) {
        showToast("Enter the expiry date as MM/YY.");
        document.getElementById("expiryDate").focus();
        return;
      }
      if (!/^\d{3,4}$/.test(cvv)) {
        showToast("Enter a valid 3 or 4 digit CVV.");
        document.getElementById("cvv").focus();
        return;
      }
    }
    QualitySpiceSession.placeOrder(selectedMethod.value);
    window.location.href = "payment-success.html";
  });

  document.getElementById("signOut").addEventListener("click", function () {
    QualitySpiceSession.signOut();
    window.location.replace("login.html");
  });

  document.getElementById("cardNumber").addEventListener("input", function (event) {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
    event.target.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  });

  document.getElementById("expiryDate").addEventListener("input", function (event) {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
    event.target.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
  });

  document.getElementById("cvv").addEventListener("input", function (event) {
    event.target.value = event.target.value.replace(/\D/g, "").slice(0, 4);
  });

  deliveryPhone.addEventListener("input", function () {
    deliveryPhone.value = deliveryPhone.value.replace(/\D/g, "").slice(0, 10);
  });

  updatePaymentDetails();
}
