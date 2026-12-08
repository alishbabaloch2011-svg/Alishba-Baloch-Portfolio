(() => {
  const menuToggle = document.querySelector("#menuToggle");
  const navLinks = document.querySelector("#navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const form = document.querySelector("#contactForm");
  const formNote = document.querySelector("#formNote");
  const portfolioEmail = "your.email@example.com"; // Replace with your real email address.

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      if (portfolioEmail === "your.email@example.com") {
        formNote.textContent = "Your message is valid. Before sending, replace the placeholder email in script.js with your real email address.";
        formNote.setAttribute("role", "status");
        return;
      }

      const data = new FormData(form);
      const name = String(data.get("name")).trim();
      const sender = String(data.get("email")).trim();
      const subject = String(data.get("subject")).trim();
      const message = String(data.get("message")).trim();
      const body = "Name: " + name + "\nReply email: " + sender + "\n\n" + message;
      const mailto = "mailto:" + portfolioEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      window.location.href = mailto;
      formNote.textContent = "Your email app should open with your message prepared. Review it and press Send.";
    });
  }
})();