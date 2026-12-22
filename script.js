const WORK_PHOTOS = [
  "image (4).webp",
  "image (1).webp",
  "image.jfif",
  "image (2).webp",
  "image (3).webp",
  "image (5).webp",
  "image (6).webp",
  "image (7).webp",
  "image (8).webp",
  "image (9).webp",
  "image (10).webp",
  "image (13).webp",
  "image (14).webp",
  "image (15).webp",
  "image (16).webp",
  "image (17).webp",
  "image (18).webp",
  "image (19).webp",
  "image (20).webp",
  "image (21).webp",
  "image (22).webp",
  "image (25).webp",
  "image (26).webp",
  "image (27).webp",
  "image (28).webp",
  "image (29).webp",
  "image (30).webp",
  "image (31).webp",
  "image (32).webp",
  "image (33).webp",
  "image (34).webp",
  "image (37).webp",
  "image (38).webp",
  "image (39).webp",
  "image (40).webp",
  "image (41).webp",
  "image (42).webp",
  "image (43).webp",
  "image (44).webp",
  "image.webp"
];

const INITIAL_VISIBLE = 12;
let showAll = false;
let currentIndex = 0;

const galleryGrid = document.getElementById("gallery-grid");
const toggleGalleryBtn = document.getElementById("toggle-gallery-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

function getPhotoPath(filename) {
  return `Фото работ/${filename}`;
}

function renderGallery() {
  const count = showAll ? WORK_PHOTOS.length : Math.min(INITIAL_VISIBLE, WORK_PHOTOS.length);
  galleryGrid.innerHTML = "";

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const filename = WORK_PHOTOS[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-item";
    btn.setAttribute("aria-label", `Открыть фото работы ${i + 1} из ${WORK_PHOTOS.length}`);
    btn.addEventListener("click", () => openLightbox(i));

    const img = document.createElement("img");
    img.src = getPhotoPath(filename);
    img.alt = `Пример работы ${i + 1} — памятник из гранита`;
    img.loading = i < 8 ? "eager" : "lazy";
    img.decoding = "async";

    btn.appendChild(img);
    fragment.appendChild(btn);
  }

  galleryGrid.appendChild(fragment);

  if (WORK_PHOTOS.length <= INITIAL_VISIBLE) {
    toggleGalleryBtn.hidden = true;
  } else {
    toggleGalleryBtn.textContent = showAll
      ? "Свернуть галерею"
      : `Показать все работы (${WORK_PHOTOS.length})`;
  }
}

function updateLightbox() {
  const filename = WORK_PHOTOS[currentIndex];
  lightboxImg.src = getPhotoPath(filename);
  lightboxImg.alt = `Пример работы ${currentIndex + 1} — памятник из гранита`;
  lightboxCaption.textContent = `Пример работы ${currentIndex + 1} из ${WORK_PHOTOS.length}`;
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function showPrevPhoto() {
  currentIndex = (currentIndex - 1 + WORK_PHOTOS.length) % WORK_PHOTOS.length;
  updateLightbox();
}

function showNextPhoto() {
  currentIndex = (currentIndex + 1) % WORK_PHOTOS.length;
  updateLightbox();
}

toggleGalleryBtn.addEventListener("click", () => {
  showAll = !showAll;
  renderGallery();
  if (!showAll) {
    document.getElementById("works").scrollIntoView({ behavior: "smooth" });
  }
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", showPrevPhoto);
lightboxNext.addEventListener("click", showNextPhoto);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPrevPhoto();
  if (event.key === "ArrowRight") showNextPhoto();
});

/* Mobile menu */
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

renderGallery();
