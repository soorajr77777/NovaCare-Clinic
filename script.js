const revealElements = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-counter]");
const timeline = document.querySelector(".timeline");
const themeToggle = document.getElementById("themeToggle");
const parallaxSections = document.querySelectorAll(".parallax");
const staggerItems = document.querySelectorAll(".stagger");
const testimonialTrack = document.querySelector(".testimonial-track");

staggerItems.forEach((item, index) => {
  item.style.setProperty("--i", index);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");

        if (entry.target.hasAttribute("data-counter")) {
          animateCounter(entry.target);
        }

        if (entry.target.classList.contains("timeline")) {
          entry.target.classList.add("animate");
        }
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((el) => observer.observe(el));
counters.forEach((counter) => observer.observe(counter));

if (timeline) {
  observer.observe(timeline);
}

function animateCounter(card) {
  const counterElement = card.querySelector(".count");
  if (!counterElement || counterElement.dataset.animated) {
    return;
  }

  const target = Number(card.dataset.counter);
  const duration = 1500;
  const startTime = performance.now();
  counterElement.dataset.animated = "true";

  const step = (timestamp) => {
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counterElement.textContent = target > 1000
      ? Math.floor(target * eased).toLocaleString("en-US")
      : Math.floor(target * eased).toString();

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    document.body.classList.remove("dark");
    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

const savedTheme = localStorage.getItem("clinic-theme");
if (savedTheme) {
  applyTheme(savedTheme);
}

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("clinic-theme", nextTheme);
  applyTheme(nextTheme);
});

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  parallaxSections.forEach((section) => {
    const speed = Number(section.dataset.speed || 0.2);
    section.style.backgroundPositionY = `${y * speed}px`;
  });
});

if (testimonialTrack) {
  testimonialTrack.innerHTML += testimonialTrack.innerHTML;
}
