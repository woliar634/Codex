document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach(link => {
    const target = link.getAttribute("href").split("/").pop() || "index.html";
    if (target === path) link.classList.add("active");
  });

  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (menu && nav) {
    menu.addEventListener("click", () => {
      nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
  }

  document.querySelectorAll(".nav-links a").forEach(a => {
    a.addEventListener("click", () => nav?.classList.remove("open"));
  });

  const reveal = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveal.forEach(el => observer.observe(el));

  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      document.querySelectorAll("[data-category]").forEach(card => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = "YOUR_EMAIL";
      const name = contactForm.querySelector("[name=name]").value.trim();
      const sender = contactForm.querySelector("[name=email]").value.trim();
      const message = contactForm.querySelector("[name=message]").value.trim();
      const subject = encodeURIComponent(`Website message from ${name || "visitor"}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${sender}\n\n${message}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    });
  }
});
