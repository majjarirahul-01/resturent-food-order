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

  const deliveryDurationMs = 15 * 60 * 1000;
  const stages = [
    { title: "Order received", description: "Your order has been confirmed.", afterMs: 0 },
    { title: "Preparing your meal", description: "Our kitchen is preparing your food.", afterMs: 3 * 60 * 1000 },
    { title: "Out for delivery", description: "Your order is on its way.", afterMs: 10 * 60 * 1000 },
    { title: "Delivered", description: "Your demo delivery is complete.", afterMs: deliveryDurationMs }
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
  const deliveryBike = document.getElementById("trackingBike");
  const deliveryEta = document.getElementById("deliveryEta");
  let renderedStage = -1;

  document.getElementById("welcomeText").textContent = "Welcome, " + appSession.name;
  document.getElementById("orderNumber").textContent = "Order " + order.orderNumber;
  document.getElementById("paymentMethod").textContent = methodNames[order.paymentMethod];
  document.getElementById("trackingTotal").textContent =
    "₹" + order.total.toLocaleString("en-IN");
  const savings = order.items.reduce(function (total, item) {
    return total + Math.max(0, (item.originalPrice || item.price) - item.price) * item.quantity;
  }, 0);
  if (savings > 0) {
    document.getElementById("trackingSavings").textContent = "₹" + savings.toLocaleString("en-IN");
    document.getElementById("trackingSavingsRow").hidden = false;
  }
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
    const elapsed = Math.max(0, now - placedAt);
    const progressPercent = Math.min(100, elapsed / deliveryDurationMs * 100);
    let currentStage = 0;
    stages.forEach(function (stage, index) {
      if (elapsed >= stage.afterMs) currentStage = index;
    });

    progress.setAttribute("aria-valuenow", String(Math.round(progressPercent)));
    progress.setAttribute("aria-valuetext", Math.round(progressPercent) + "% of estimated delivery time elapsed");
    progressBar.style.width = progressPercent + "%";
    deliveryBike.style.left = Math.min(97, Math.max(3, progressPercent)) + "%";
    const remainingMs = Math.max(0, deliveryDurationMs - elapsed);
    if (remainingMs > 0) {
      deliveryEta.textContent = "Estimated delivery in " +
        Math.ceil(remainingMs / 60000) + " min · expected by " +
        new Date(placedAt + deliveryDurationMs).toLocaleTimeString([], timeFormat) + ".";
    } else {
      deliveryEta.textContent = "The 15-minute delivery estimate is complete.";
    }

    if (currentStage !== renderedStage) {
      trackingTitle.textContent = stages[currentStage].title;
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

      renderedStage = currentStage;
    }

    const nextStage = stages[currentStage + 1];
    if (nextStage) {
      const updateText = "Next demo update expected around " +
        new Date(placedAt + nextStage.afterMs).toLocaleTimeString([], timeFormat) + ".";
      if (trackingUpdate.textContent !== updateText) trackingUpdate.textContent = updateText;
      window.setTimeout(renderTracking, 1000);
    } else {
      const updateText = "All demo tracking stages are complete.";
      if (trackingUpdate.textContent !== updateText) trackingUpdate.textContent = updateText;
    }
  }

  renderTracking();

  document.getElementById("signOut").addEventListener("click", function () {
    QualitySpiceSession.signOut();
    window.location.replace("login.html");
  });
}
