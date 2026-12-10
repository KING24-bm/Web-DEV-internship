const page = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  const darkModeIsActive = page.dataset.theme !== "dark";
  page.dataset.theme = darkModeIsActive ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(darkModeIsActive));
});

const contactForm = document.querySelector("#contact-form");
const emailInput = document.querySelector("#email");
const emailError = document.querySelector("#email-error");

function getEmailError() {
  if (!emailInput.value.trim() || emailInput.validity.valueMissing) {
    return "Please enter your email address.";
  }

  if (emailInput.validity.typeMismatch) {
    return "Please enter a valid email address.";
  }

  return "";
}

function showEmailError(message) {
  emailError.textContent = message;
  emailInput.setAttribute("aria-invalid", "true");
}

function clearEmailError() {
  emailError.textContent = "";
  emailInput.removeAttribute("aria-invalid");
}

contactForm.noValidate = true;

contactForm.addEventListener("submit", (event) => {
  const message = getEmailError();

  if (message) {
    event.preventDefault();
    showEmailError(message);
    emailInput.focus();
    return;
  }

  clearEmailError();

  if (!contactForm.checkValidity()) {
    event.preventDefault();
    contactForm.reportValidity();
  }
});

emailInput.addEventListener("input", () => {
  if (emailInput.getAttribute("aria-invalid") !== "true") {
    return;
  }

  const message = getEmailError();
  if (message) {
    showEmailError(message);
  } else {
    clearEmailError();
  }
});

const backToTop = document.querySelector("#back-to-top");
const backToTopThreshold = 480;

function updateBackToTopVisibility() {
  backToTop.hidden = window.scrollY < backToTopThreshold;
}

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "auto" });
});

updateBackToTopVisibility();
