const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const mobileNumber = document.getElementById("mobileNumber");

function getMobileNumber() {
  return mobileNumber.value.replace(/\D/g, "");
}

mobileNumber.addEventListener("input", function () {
  mobileNumber.value = getMobileNumber().slice(0, 10);
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const phone = getMobileNumber();
  if (!/^[6-9]\d{9}$/.test(phone)) {
    loginError.textContent = "Enter a valid 10-digit Indian mobile number.";
    mobileNumber.focus();
    return;
  }

  loginError.textContent = "";
  QualitySpiceSession.signIn("+91 " + phone);
  window.location.href = "index.html";
});
