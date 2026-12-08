const DEMO_AGENT_IMAGE = "https://images.unsplash.com/photo-1627161684458-a62da52b51c3?auto=format&fit=crop&w=1200&q=85";

// Drop the agent's portrait at gallery/agent-profile.jpg to replace the
// temporary Unsplash demonstration image without changing the layout.
document.querySelectorAll(".agent-image").forEach((image) => {
  const localPortrait = new URL("./public/gallery/agent-profile.jpg", document.baseURI).href;
  image.addEventListener("error", () => {
    if (image.src.endsWith(localPortrait)) image.src = DEMO_AGENT_IMAGE;
  });
  image.src = localPortrait;
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation?.classList.toggle("open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
}));

const interestSelect = document.querySelector('select[name="interest"]');
document.querySelectorAll(".category-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".category-chip").forEach((item) => item.classList.remove("is-active"));
    chip.classList.add("is-active");
    if (interestSelect) interestSelect.value = chip.dataset.interest;
  });
});

document.querySelectorAll("[data-accordion]").forEach((accordion) => {
  accordion.querySelectorAll("button[aria-expanded]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest("article");
      const panel = item?.querySelector(".service-panel, .faq-panel");
      const symbol = item?.querySelector(".service-symbol, .faq-symbol");
      if (!item || !panel) return;
      const opening = trigger.getAttribute("aria-expanded") !== "true";
      accordion.querySelectorAll("article").forEach((other) => {
        const otherTrigger = other.querySelector("button[aria-expanded]");
        const otherPanel = other.querySelector(".service-panel, .faq-panel");
        const otherSymbol = other.querySelector(".service-symbol, .faq-symbol");
        other.classList.remove("is-open");
        otherTrigger?.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.hidden = true;
        if (otherSymbol) otherSymbol.textContent = "+";
      });
      if (opening) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.hidden = false;
        if (symbol) symbol.textContent = "−";
      }
    });
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const name = new FormData(contactForm).get("name").trim();
  contactForm.querySelector(".form-status").textContent = `Thanks, ${name}. The form is ready for enquiries; connect an email or form service before launch to receive submissions.`;
  contactForm.reset();
});
