const themeToggle = document.getElementById("theme-toggle");
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyStatus = document.getElementById("copy-status");
const emailLink = document.getElementById("email-link");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const yearSpan = document.getElementById("year");

// Keep copyright year current
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

// Theme toggle with localStorage persistence
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
}

const savedTheme = localStorage.getItem("portfolio-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  localStorage.setItem("portfolio-theme", nextTheme);
  applyTheme(nextTheme);
});

// Mobile navigation drawer
menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Copy email helper
copyEmailBtn.addEventListener("click", async () => {
  const emailAddress = emailLink.textContent.trim();
  try {
    await navigator.clipboard.writeText(emailAddress);
    copyStatus.textContent = "Copied!";
  } catch {
    copyStatus.textContent = emailAddress;
  }
  setTimeout(() => {
    copyStatus.textContent = "";
  }, 2000);
});

// Contact form: validate, then open the visitor's email app with the message filled in
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("visitor-name").value.trim();
  const email = document.getElementById("visitor-email").value.trim();
  const message = document.getElementById("visitor-message").value.trim();

  formFeedback.className = "form-feedback";

  if (!name || !email || !message) {
    formFeedback.textContent = "Please fill in your name, email, and message.";
    formFeedback.classList.add("error");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formFeedback.textContent = "Please enter a valid email address.";
    formFeedback.classList.add("error");
    return;
  }

  const recipient = emailLink.textContent.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

  formFeedback.textContent = `Thanks, ${name}! Press send in your email app to finish. If it didn't open, email me at ${recipient}.`;
  formFeedback.classList.add("success");
});
