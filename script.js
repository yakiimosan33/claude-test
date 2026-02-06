// ============================================
// 雨宮 凪 | Amamiya Nagi — Script
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // --- Navbar scroll effect ---
  const navbar = document.getElementById("navbar");
  const handleScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });

  // --- Mobile navigation toggle ---
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  // Close menu on link click
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active");
      navLinks.classList.remove("open");
    });
  });

  // --- Scroll reveal ---
  const revealElements = document.querySelectorAll(
    ".about-grid, .disco-featured, .disco-card, .live-item, .section-title, .section-label, .about-stats, .footer-grid"
  );

  revealElements.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el) => observer.observe(el));

  // --- Stagger animation for disco cards ---
  const discoCards = document.querySelectorAll(".disco-card");
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const index = Array.from(discoCards).indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 0.1}s`;
          entry.target.classList.add("visible");
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  discoCards.forEach((card) => cardObserver.observe(card));

  // --- Smooth active nav link highlight ---
  const sections = document.querySelectorAll("section, footer");
  const navAnchors = document.querySelectorAll(".nav-links a");

  const updateActiveLink = () => {
    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute("id");
      }
    });

    navAnchors.forEach((a) => {
      a.style.color = "";
      if (a.getAttribute("href") === `#${current}`) {
        a.style.color = "var(--text-bright)";
      }
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
});
