const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#service-select");
    select.value = link.dataset.service;
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector("#quote-form");
const result = document.querySelector("#form-result");

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim();
  const service = String(data.get("service"));
  const size = String(data.get("size") || "Not specified");
  const message = String(data.get("message") || "No additional details").trim();

  // Demo behavior: no information is transmitted or stored.
  result.hidden = false;
  result.textContent = `Thanks, ${name}. Your ${service.toLowerCase()} request is ready for review. In a real deployment, this would be securely sent to the business. Demo email: ${email}. Space: ${size}. Details: ${message}`;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
