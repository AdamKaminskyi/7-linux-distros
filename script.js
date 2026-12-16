const links = [...document.querySelectorAll("#toc a")];
const sections = links
  .map((l) => document.querySelector(l.hash))
  .filter(Boolean);

function setActiveLink(id) {
  links.forEach((link) => {
    const active = link.hash === `#${id}`;
    link.classList.toggle("active", active);
    if (active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updateActiveSection() {
  const scrollOffset = window.scrollY + window.innerHeight * 0.25;

  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4;

  if (nearBottom && sections.length > 0) {
    setActiveLink(sections[sections.length - 1].id);
    return;
  }

  let current = sections[0];
  for (const section of sections) {
    if (section.offsetTop <= scrollOffset) {
      current = section;
    } else {
      break;
    }
  }

  if (current) {
    setActiveLink(current.id);
  }
}

let ticking = false;
window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveSection();
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true },
);

window.addEventListener("resize", updateActiveSection, { passive: true });
updateActiveSection();

document.querySelector("#survey-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  document.querySelector("#result").textContent =
    `Dziękujemy, ${f.elements.username.value}!`;
});

document
  .querySelector("#survey-form")
  .addEventListener(
    "reset",
    () => (document.querySelector("#result").textContent = ""),
  );

const gallery = document.querySelector(".gallery");
const slides = gallery.querySelector(".gallery-clip");
const slideCount = gallery.querySelectorAll(".slides figure").length;
let slideIndex = 0;

gallery.style.setProperty("--slide-count", slideCount);

function showSlide(index) {
  slideIndex = (index + slideCount) % slideCount;
  slides.style.setProperty("--slide-index", slideIndex);
}

gallery
  .querySelector(".gallery-prev")
  .addEventListener("click", () => showSlide(slideIndex - 1));

gallery
  .querySelector(".gallery-next")
  .addEventListener("click", () => showSlide(slideIndex + 1));
