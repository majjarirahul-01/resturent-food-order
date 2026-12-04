(function (global) {
  const sessionPrefix = "quality-spice:";
  const discountPercent = 10;

  function getDiscountedPrice(originalPrice) {
    if (!Number.isFinite(originalPrice) || originalPrice < 0) {
      throw new Error("The original menu price is not valid.");
    }
    return Math.max(0, Math.round(originalPrice * (100 - discountPercent)) / 100);
  }

  function validateCart(cart) {
    if (!Array.isArray(cart)) throw new Error("The saved order is not valid.");
    cart.forEach(function (item) {
      if (!item || typeof item.id !== "string" || typeof item.name !== "string" ||
          !Number.isFinite(item.price) || item.price < 0 ||
          (item.originalPrice !== undefined &&
            (!Number.isFinite(item.originalPrice) || item.originalPrice < item.price)) ||
          !Number.isInteger(item.quantity) || item.quantity < 1 ||
          (item.image !== undefined && typeof item.image !== "string")) {
        throw new Error("The saved order contains an invalid item.");
      }
    });
    return cart;
  }

  function normalizeCartPrices(cart) {
    return cart.map(function (item) {
      if (item.originalPrice !== undefined) return item;
      return Object.assign({}, item, {
        originalPrice: item.price,
        price: getDiscountedPrice(item.price)
      });
    });
  }

  function validateOrder(order) {
    if (order === null) return null;
    if (!order || typeof order.orderNumber !== "string" ||
        !["upi", "card", "cash"].includes(order.paymentMethod) ||
        !Number.isFinite(order.total) || typeof order.placedAt !== "string" ||
        typeof order.status !== "string") {
      throw new Error("The saved order tracking details are not valid.");
    }
    if (order.customerDetails && (
      typeof order.customerDetails.fullName !== "string" ||
      typeof order.customerDetails.phone !== "string" ||
      typeof order.customerDetails.address !== "string"
    )) {
      throw new Error("The saved customer details are not valid.");
    }
    validateCart(order.items);
    return order;
  }

  function validateCustomerDetails(details) {
    if (details === null) return null;
    if (!details || typeof details.fullName !== "string" ||
        typeof details.phone !== "string" || typeof details.address !== "string") {
      throw new Error("The customer details are not valid.");
    }
    return details;
  }

  function validateFavorites(favorites) {
    if (!Array.isArray(favorites) || favorites.some(function (id) { return typeof id !== "string"; })) {
      throw new Error("The saved favourites are not valid.");
    }
    return favorites;
  }

  function validatePhone(phone) {
    if (phone === undefined || phone === null) return "";
    if (typeof phone !== "string") throw new Error("The saved mobile number is not valid.");
    return phone;
  }

  function read() {
    if (!window.name.startsWith(sessionPrefix)) return null;
    const stored = window.name.slice(sessionPrefix.length);
    if (!stored.startsWith("{")) {
      return { name: stored, phone: "", cart: [], order: null, customerDetails: null, favorites: [] };
    }

    const session = JSON.parse(stored);
    if (!session || typeof session.name !== "string" || !session.name.trim()) {
      throw new Error("The saved sign-in is not valid.");
    }
    return {
      name: session.name,
      phone: validatePhone(session.phone),
      cart: normalizeCartPrices(validateCart(session.cart || [])),
      order: validateOrder(session.order || null),
      customerDetails: validateCustomerDetails(session.customerDetails || null),
      favorites: validateFavorites(session.favorites || [])
    };
  }

  function write(session) {
    const savedSession = {
      name: session.name,
      phone: validatePhone(session.phone),
      cart: normalizeCartPrices(validateCart(session.cart)),
      order: validateOrder(session.order || null),
      customerDetails: validateCustomerDetails(session.customerDetails || null),
      favorites: validateFavorites(session.favorites || [])
    };
    window.name = sessionPrefix + JSON.stringify(savedSession);
  }

  global.QualitySpiceSession = {
    discountPercent: discountPercent,
    getDiscountedPrice: getDiscountedPrice,
    read: read,
    signIn: function (name, phone) {
      write({ name: name, phone: phone, cart: [], order: null, customerDetails: null, favorites: [] });
    },
    setCart: function (cart) {
      const session = read();
      if (!session) throw new Error("Sign in before saving an order.");
      session.cart = validateCart(cart);
      write(session);
    },
    setCustomerDetails: function (customerDetails) {
      const session = read();
      if (!session) throw new Error("Sign in before saving customer details.");
      session.customerDetails = validateCustomerDetails(customerDetails);
      write(session);
    },
    setFavorites: function (favorites) {
      const session = read();
      if (!session) throw new Error("Sign in before saving favourites.");
      session.favorites = validateFavorites(favorites);
      write(session);
    },
    placeOrder: function (paymentMethod) {
      const session = read();
      if (!session) throw new Error("Sign in before placing an order.");
      if (!["upi", "card", "cash"].includes(paymentMethod)) {
        throw new Error("Choose a valid payment method.");
      }
      if (session.cart.length === 0) throw new Error("Add an item before placing an order.");
      if (!session.customerDetails ||
          !session.customerDetails.fullName.trim() ||
          !session.customerDetails.phone.trim() ||
          !session.customerDetails.address.trim()) {
        throw new Error("Enter the delivery details before placing an order.");
      }

      const total = session.cart.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
      }, 0);
      const order = {
        orderNumber: "QS-" + Date.now().toString(36).toUpperCase(),
        paymentMethod: paymentMethod,
        total: total,
        placedAt: new Date().toISOString(),
        status: "Order received",
        items: session.cart,
        customerDetails: session.customerDetails
      };
      write({
        name: session.name,
        phone: session.phone,
        cart: [],
        order: order,
        customerDetails: session.customerDetails,
        favorites: session.favorites
      });
      return order;
    },
    signOut: function () {
      window.name = "";
    }
  };
}(window));
