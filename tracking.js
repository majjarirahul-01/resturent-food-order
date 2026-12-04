const appSession = QualitySpiceSession.read();
if (!appSession || !appSession.name) {
  window.location.replace("login.html");
} else if (!appSession.order) {
  window.location.replace("order.html");
} else {
  const order = appSession.order;
  const placedAt = Date.parse(order.placedAt);
  if (!Number.isFinite(placedAt)) {
    throw new Error("The saved order placement time is not valid.");
  }

  const stages = [
    { title: "Order received", description: "Your order has been confirmed.", afterMs: 0 },
    { title: "Preparing your meal", description: "Our kitchen is preparing your food.", afterMs: 15000 },
    { title: "Out for delivery", description: "Your order is on its way.", afterMs: 45000 },
    { title: "Delivered", description: "Your demo delivery is complete.", afterMs: 90000 }
  ];
  const methodNames = {
    upi: "UPI · demo",
    card: "Card · demo",
    cash: "Cash on delivery"
  };
  const timeFormat = { hour: "numeric", minute: "2-digit" };
  const timeline = document.getElementById("trackingTimeline");
  const trackingTitle = document.getElementById("trackingTitle");
  const trackingUpdate = document.getElementById("trackingUpdate");
  const progress = document.querySelector(".tracking-progress");
  const progressBar = document.getElementById("trackingProgressBar");

  document.getElementById("welcomeText").textContent = "Welcome, " + appSession.name;
  document.getElementById("orderNumber").textContent = "Order " + order.orderNumber;
  document.getElementById("paymentMethod").textContent = methodNames[order.paymentMethod];
  document.getElementById("trackingTotal").textContent =
    "₹" + order.total.toLocaleString("en-IN");
  if (order.customerDetails) {
    const deliveryDetails = document.getElementById("deliveryDetails");
    ["fullName", "phone", "address"].forEach(function (key) {
      const row = document.createElement("p");
      const label = document.createElement("span");
      const value = document.createElement("strong");
      label.textContent = key === "fullName" ? "Customer" : key === "phone" ? "Mobile" : "Address";
      value.textContent = order.customerDetails[key];
      row.append(label, value);
      deliveryDetails.appendChild(row);
    });
  } else {
    document.getElementById("deliveryDetails").hidden = true;
  }

  function renderTracking() {
    const now = Date.now();
    const elapsed = now - placedAt;
    let currentStage = 0;
    stages.forEach(function (stage, index) {
      if (elapsed >= stage.afterMs) currentStage = index;
    });

    trackingTitle.textContent = stages[currentStage].title;
    progress.setAttribute("aria-valuenow", String(currentStage));
    progressBar.style.width = (currentStage / (stages.length - 1) * 100) + "%";
    timeline.replaceChildren();

    stages.forEach(function (stage, index) {
      const item = document.createElement("li");
      item.className = "tracking-step";
      if (index < currentStage) item.classList.add("is-complete");
      if (index === currentStage) {
        item.classList.add("is-current");
        item.setAttribute("aria-current", "step");
      }

      const marker = document.createElement("span");
      marker.className = "tracking-marker";
      marker.setAttribute("aria-hidden", "true");
      const content = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = stage.title;
      const description = document.createElement("p");
      if (index < currentStage) {
        description.textContent = "Completed at " +
          new Date(placedAt + stage.afterMs).toLocaleTimeString([], timeFormat);
      } else if (index === currentStage) {
        description.textContent = stage.description + " Updated " +
          new Date(now).toLocaleTimeString([], timeFormat) + ".";
      } else {
        description.textContent = "Expected around " +
          new Date(placedAt + stage.afterMs).toLocaleTimeString([], timeFormat) + ".";
      }
      content.append(title, description);
      item.append(marker, content);
      timeline.appendChild(item);
    });

    const nextStage = stages[currentStage + 1];
    if (nextStage) {
      trackingUpdate.textContent = "Next demo update expected around " +
        new Date(placedAt + nextStage.afterMs).toLocaleTimeString([], timeFormat) + ".";
      window.setTimeout(
        renderTracking,
        Math.max(1000, placedAt + nextStage.afterMs - Date.now())
      );
    } else {
      trackingUpdate.textContent = "All demo tracking stages are complete.";
    }
  }

  renderTracking();

  document.getElementById("signOut").addEventListener("click", function () {
    QualitySpiceSession.signOut();
    window.location.replace("login.html");
  });
}
