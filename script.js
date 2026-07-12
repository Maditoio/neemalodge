const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav a");
const galleryItems = [...document.querySelectorAll(".gallery-item")];
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");
const closeButton = lightbox.querySelector(".lightbox-close");
const prevButton = lightbox.querySelector(".lightbox-nav.prev");
const nextButton = lightbox.querySelector(".lightbox-nav.next");

const gallery = galleryItems.map((item) => {
  const img = item.querySelector("img");
  return {
    src: img.currentSrc || img.src,
    alt: img.alt,
    label: item.querySelector("span")?.textContent ?? "",
  };
});

let activeIndex = 0;

function setHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 40);
}

function openMenu(open) {
  header.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", () => {
  openMenu(!header.classList.contains("menu-open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => openMenu(false));
});

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
);

document.querySelectorAll(".section-intro, .about-layout, .amenities-list, .gallery-item").forEach((el) => {
  const rect = el.getBoundingClientRect();
  const alreadyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
  if (alreadyVisible) {
    el.classList.add("is-visible");
  } else {
    revealObserver.observe(el);
  }
});

function openLightbox(index) {
  activeIndex = index;
  const item = gallery[activeIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxCaption.textContent = item.label;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function showAdjacent(step) {
  activeIndex = (activeIndex + step + gallery.length) % gallery.length;
  const item = gallery[activeIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxCaption.textContent = item.label;
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => openLightbox(index));
});

closeButton.addEventListener("click", closeLightbox);
prevButton.addEventListener("click", () => showAdjacent(-1));
nextButton.addEventListener("click", () => showAdjacent(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showAdjacent(-1);
  if (event.key === "ArrowRight") showAdjacent(1);
});
