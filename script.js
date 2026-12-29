(() => {
  "use strict";
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }));
  }

  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const projectCards = [...document.querySelectorAll(".project-card")];
  const emptyState = document.getElementById("empty-state");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach(card => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });
    if (emptyState) emptyState.hidden = visibleCount !== 0;
  }));

  const form = document.getElementById("contact-form");
  if (form) {
    const fields = {
      name: {input: document.getElementById("contact-name"), error: document.getElementById("name-error"), message: "Please enter your name."},
      email: {input: document.getElementById("contact-email"), error: document.getElementById("email-error"), message: "Enter a valid email address."},
      subject: {input: document.getElementById("contact-subject"), error: document.getElementById("subject-error"), message: "Please enter a subject."},
      message: {input: document.getElementById("contact-message"), error: document.getElementById("message-error"), message: "Please enter a message."}
    };
    form.addEventListener("submit", event => {
      event.preventDefault();
      let valid = true;
      Object.entries(fields).forEach(([key, field]) => {
        const value = field.input.value.trim();
        let error = "";
        if (!value) error = key === "email" ? "Please enter your email address." : field.message;
        else if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = field.message;
        field.error.textContent = error;
        field.input.classList.toggle("invalid", Boolean(error));
        field.input.setAttribute("aria-invalid", String(Boolean(error)));
        if (error) valid = false;
      });
      const feedback = document.getElementById("form-feedback");
      if (!valid) {
        feedback.style.color = "#ff9e9e";
        feedback.textContent = "Please correct the highlighted fields. Your entries have been preserved.";
        const firstInvalid = form.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
      } else {
        feedback.style.color = "#c4f078";
        feedback.textContent = "Validation passed. This is a demonstration form; no message was sent. Please use the email link above.";
      }
    });
    Object.values(fields).forEach(field => field.input.addEventListener("input", () => {
      field.input.classList.remove("invalid");
      field.input.setAttribute("aria-invalid", "false");
      field.error.textContent = "";
    }));
  }

  const backTop = document.getElementById("back-top");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const sections = [...document.querySelectorAll("main section[id]")];
  const navAnchors = [...document.querySelectorAll(".nav-links a[href^='#']")];
  const updateScrollState = () => {
    if (backTop) backTop.classList.toggle("visible", window.scrollY > 550);
    let current = "";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    navAnchors.forEach(anchor => {
      const target = anchor.getAttribute("href").slice(1);
      anchor.classList.toggle("active", target === current);
    });
  };
  window.addEventListener("scroll", updateScrollState, {passive: true});
  updateScrollState();
  if (backTop) backTop.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));
})();