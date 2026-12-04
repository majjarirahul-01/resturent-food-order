const accountsKey = "spicy-adda:demo-accounts:v1";
const loginForm = document.getElementById("loginForm");
const createAccountForm = document.getElementById("createAccountForm");
const loginError = document.getElementById("loginError");
const registerError = document.getElementById("registerError");
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const accountPhone = document.getElementById("accountPhone");
const loginTitle = document.getElementById("loginTitle");
const authIntro = document.getElementById("authIntro");

function showMode(mode) {
  const isLogin = mode === "login";
  loginForm.hidden = !isLogin;
  createAccountForm.hidden = isLogin;
  loginTitle.textContent = isLogin ? "Welcome back" : "Create your account";
  authIntro.textContent = isLogin
    ? "Sign in with your email or username and password."
    : "Create an account to save your details and place an order.";
  loginTab.setAttribute("aria-pressed", String(isLogin));
  registerTab.setAttribute("aria-pressed", String(!isLogin));
  loginError.textContent = "";
  registerError.textContent = "";
}

function readAccounts() {
  let stored;
  try {
    stored = window.localStorage.getItem(accountsKey);
  } catch (error) {
    throw new Error("This browser cannot access local account storage. Enable site storage and try again.");
  }
  if (stored === null) return [];

  let accounts;
  try {
    accounts = JSON.parse(stored);
  } catch (error) {
    throw new Error("Saved demo accounts could not be read. Clear this site's saved data and try again.");
  }
  if (!Array.isArray(accounts) || accounts.some(function (account) {
    return !account || typeof account.email !== "string" ||
      typeof account.phone !== "string" || typeof account.username !== "string" ||
      typeof account.salt !== "string" || !/^[a-f0-9]{32}$/i.test(account.salt) ||
      typeof account.passwordHash !== "string" || !/^[a-f0-9]{64}$/i.test(account.passwordHash);
  })) {
    throw new Error("Saved demo accounts are invalid. Clear this site's saved data and try again.");
  }
  return accounts;
}

function bytesToHex(bytes) {
  return Array.from(bytes, function (byte) {
    return byte.toString(16).padStart(2, "0");
  }).join("");
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = parseInt(hex.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

async function hashPassword(password, salt) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Password protection is unavailable in this browser. Open the site over HTTPS or localhost.");
  }
  const key = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const result = await window.crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: typeof salt === "string" ? hexToBytes(salt) : salt,
    iterations: 120000,
    hash: "SHA-256"
  }, key, 256);
  return bytesToHex(new Uint8Array(result));
}

function constantTimeEqual(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

function runFormAction(form, submitButton, errorElement, action) {
  errorElement.textContent = "";
  submitButton.disabled = true;
  form.setAttribute("aria-busy", "true");
  action().catch(function (error) {
    errorElement.textContent = error instanceof Error
      ? error.message
      : "Something went wrong. Please try again.";
  }).finally(function () {
    submitButton.disabled = false;
    form.removeAttribute("aria-busy");
  });
}

loginTab.addEventListener("click", function () { showMode("login"); });
registerTab.addEventListener("click", function () { showMode("register"); });

accountPhone.addEventListener("input", function () {
  accountPhone.value = accountPhone.value.replace(/\D/g, "").slice(0, 10);
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  runFormAction(loginForm, document.getElementById("loginSubmit"), loginError, async function () {
    const identity = document.getElementById("loginIdentity").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const accounts = readAccounts();
    let account;
    if (identity.includes("@")) {
      account = accounts.find(function (item) { return item.email === identity; });
    } else {
      const usernameMatches = accounts.filter(function (item) { return item.username === identity; });
      if (usernameMatches.length > 1) {
        throw new Error("That username is shared by multiple accounts. Sign in with your full email address.");
      }
      account = usernameMatches[0];
    }

    if (!account || !constantTimeEqual(await hashPassword(password, account.salt), account.passwordHash)) {
      throw new Error("Email/username or password is incorrect.");
    }
    QualitySpiceSession.signIn(account.username, account.phone);
    window.location.replace("index.html");
  });
});

createAccountForm.addEventListener("submit", function (event) {
  event.preventDefault();
  runFormAction(createAccountForm, document.getElementById("registerSubmit"), registerError, async function () {
    const email = document.getElementById("accountEmail").value.trim().toLowerCase();
    const username = document.getElementById("accountUsername").value.trim().toLowerCase();
    const phone = accountPhone.value.replace(/\D/g, "");
    const password = document.getElementById("accountPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      throw new Error("Enter a valid email address.");
    }
    if (!/^[a-z0-9][a-z0-9._-]{1,22}[a-z0-9]$/.test(username)) {
      throw new Error("Choose a username with 3–24 letters, numbers, periods, underscores, or hyphens. It must start and end with a letter or number.");
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      throw new Error("Enter a valid 10-digit Indian mobile number.");
    }
    if (password.length < 8) {
      throw new Error("Your password must be at least 8 characters long.");
    }
    if (password !== confirmPassword) {
      throw new Error("The passwords do not match.");
    }

    const accounts = readAccounts();
    if (accounts.some(function (account) { return account.email === email; })) {
      throw new Error("An account with this email already exists. Log in instead.");
    }
    if (accounts.some(function (account) { return account.phone === phone; })) {
      throw new Error("An account with this mobile number already exists.");
    }
    if (accounts.some(function (account) { return account.username.toLowerCase() === username; })) {
      throw new Error("That username is already taken. Choose another one.");
    }

    if (!window.crypto || !window.crypto.getRandomValues || !window.crypto.subtle) {
      throw new Error("Password protection is unavailable in this browser. Open the site over HTTPS or localhost.");
    }
    const saltBytes = window.crypto.getRandomValues(new Uint8Array(16));
    const salt = bytesToHex(saltBytes);
    const account = {
      email: email,
      phone: phone,
      username: username,
      salt: salt,
      passwordHash: await hashPassword(password, saltBytes)
    };
    accounts.push(account);
    window.localStorage.setItem(accountsKey, JSON.stringify(accounts));
    QualitySpiceSession.signIn(account.username, account.phone);
    window.location.replace("index.html");
  });
});
