const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const revealItems = document.querySelectorAll(".reveal");

menuButton?.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
  document.body.classList.toggle("menu-open");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));
