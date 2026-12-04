const appSession = QualitySpiceSession.read();
if (!appSession || !appSession.name) {
  window.location.replace("login.html");
} else if (!appSession.order) {
  window.location.replace(appSession.cart.length ? "payment.html" : "order.html");
} else {
  const order = appSession.order;
  document.body.classList.add("order-confirmed");
  const paymentMethods = {
    upi: "UPI · demo",
    card: "Card · demo",
    cash: "Cash on delivery"
  };
  const isCashOnDelivery = order.paymentMethod === "cash";

  document.getElementById("welcomeText").textContent = "Welcome, " + appSession.name;
  document.getElementById("paymentResultTitle").textContent =
    isCashOnDelivery ? "Order confirmed" : "Demo payment successful";
  document.getElementById("paymentResultMessage").textContent = isCashOnDelivery
    ? "Your order is confirmed. Payment is due when it arrives."
    : "Your order is confirmed. No real payment was processed.";
  document.getElementById("orderNumber").textContent = order.orderNumber;
  document.getElementById("paymentMethod").textContent = paymentMethods[order.paymentMethod];
  document.getElementById("paymentTotal").textContent =
    "₹" + order.total.toLocaleString("en-IN");
  const savings = order.items.reduce(function (total, item) {
    return total + Math.max(0, (item.originalPrice || item.price) - item.price) * item.quantity;
  }, 0);
  if (savings > 0) {
    document.getElementById("discountSavings").textContent = "₹" + savings.toLocaleString("en-IN");
    document.getElementById("discountSavingsRow").hidden = false;
  }
  if (order.customerDetails) {
    document.getElementById("deliveryAddress").textContent =
      order.customerDetails.fullName + " · " + order.customerDetails.address;
  } else {
    document.getElementById("deliveryAddress").closest("p").hidden = true;
  }

  document.getElementById("signOut").addEventListener("click", function () {
    QualitySpiceSession.signOut();
    window.location.replace("login.html");
  });
}
