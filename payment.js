const appSession = QualitySpiceSession.read();
if (!appSession || !appSession.name) {
  window.location.replace("login.html");
} else if (appSession.cart.length === 0) {
  window.location.replace(appSession.order ? "tracking.html" : "order.html");
} else {
  const welcomeText = document.getElementById("welcomeText");
  const paymentTotal = document.getElementById("paymentTotal");
  const toast = document.getElementById("toast");
  const upiDetails = document.getElementById("upiDetails");
  const cardDetails = document.getElementById("cardDetails");
  let toastTimer;

  welcomeText.textContent = "Welcome, " + appSession.name;
  const total = appSession.cart.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);
  paymentTotal.textContent = "₹" + total.toLocaleString("en-IN");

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

  updatePaymentDetails();
}
