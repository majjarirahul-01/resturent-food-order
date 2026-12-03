const appSession = QualitySpiceSession.read();
if (!appSession || !appSession.name) {
  window.location.replace("login.html");
} else if (!appSession.order) {
  window.location.replace("order.html");
} else {
  const methodNames = {
    upi: "UPI · demo",
    card: "Card · demo",
    cash: "Cash on delivery"
  };
  const steps = [
    { title: "Order received", description: "Your order has been confirmed.", complete: true },
    { title: "Preparing your meal", description: "Our kitchen is getting your food ready.", complete: false },
    { title: "Out for delivery", description: "Your order will be on its way.", complete: false },
    { title: "Delivered", description: "Enjoy your meal!", complete: false }
  ];

  document.getElementById("welcomeText").textContent = "Welcome, " + appSession.name;
  document.getElementById("orderNumber").textContent = "Order " + appSession.order.orderNumber;
  document.getElementById("paymentMethod").textContent = methodNames[appSession.order.paymentMethod];
  document.getElementById("trackingTotal").textContent =
    "₹" + appSession.order.total.toLocaleString("en-IN");

  const timeline = document.getElementById("trackingTimeline");
  steps.forEach(function (step) {
    const item = document.createElement("li");
    item.className = "tracking-step" + (step.complete ? " is-current" : "");
    const marker = document.createElement("span");
    marker.className = "tracking-marker";
    marker.setAttribute("aria-hidden", "true");
    const content = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = step.title;
    const description = document.createElement("p");
    description.textContent = step.description;
    content.append(title, description);
    item.append(marker, content);
    timeline.appendChild(item);
  });

  document.getElementById("signOut").addEventListener("click", function () {
    QualitySpiceSession.signOut();
    window.location.replace("login.html");
  });
}
