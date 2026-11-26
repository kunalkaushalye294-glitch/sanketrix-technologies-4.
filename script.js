// Configure this address before publishing the website.
const BUSINESS_EMAIL = "hello@sanketrix.com";

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name")).trim();
  const email = String(form.get("email")).trim();
  const service = String(form.get("service")).trim();
  const message = String(form.get("message")).trim();

  if (BUSINESS_EMAIL === "hello@sanketrix.com") {
    document.getElementById("formNote").textContent =
      "Before publishing, replace hello@sanketrix.com in script.js with your real business email. The enquiry is not sent yet.";
    return;
  }

  const subject = encodeURIComponent(`Project enquiry: ${service}`);
  const body = encodeURIComponent(
    `Name: ${name}\nWork email: ${email}\nService: ${service}\n\nProject details:\n${message}`
  );
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});