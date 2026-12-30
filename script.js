const WORK_PHOTOS = [
  "Фото работ/image (4).webp",
  "Фото работ/image (1).webp",
  "Фото работ/image.jfif",
  "Фото работ/image (2).webp",
  "Фото работ/image (3).webp",
  "Фото работ/image (5).webp",
  "Фото работ/image (6).webp",
  "Фото работ/image (7).webp",
  "Фото работ/image (8).webp",
  "Фото работ/image (9).webp",
  "Фото работ/image (10).webp",
  "Фото работ/image (13).webp",
  "Фото работ/image (14).webp",
  "Фото работ/image (15).webp",
  "Фото работ/image (16).webp",
  "Фото работ/image (17).webp",
  "Фото работ/image (18).webp",
  "Фото работ/image (19).webp",
  "Фото работ/image (20).webp",
  "Фото работ/image (21).webp",
  "Фото работ/image (22).webp",
  "Фото работ/image (25).webp",
  "Фото работ/image (26).webp",
  "Фото работ/image (27).webp",
  "Фото работ/image (28).webp",
  "Фото работ/image (29).webp",
  "Фото работ/image (30).webp",
  "Фото работ/image (31).webp",
  "Фото работ/image (32).webp",
  "Фото работ/image (33).webp",
  "Фото работ/image (34).webp",
  "Фото работ/image (37).webp",
  "Фото работ/image (38).webp",
  "Фото работ/image (39).webp",
  "Фото работ/image (40).webp",
  "Фото работ/image (41).webp",
  "Фото работ/image (42).webp",
  "Фото работ/image (43).webp",
  "Фото работ/image.webp",
  "Фото работ 2/image.webp",
  "Фото работ 2/image (1).webp",
  "Фото работ 2/image (2).webp",
  "Фото работ 2/image (3).webp",
  "Фото работ 2/image (4).webp",
  "Фото работ 2/image (5).webp",
  "Фото работ 2/image (6).webp",
  "Фото работ 2/image (7).webp",
  "Фото работ 2/image (8).webp",
  "Фото работ 2/image (9).webp",
  "Фото работ 2/image (10).webp",
  "Фото работ 2/image (11).webp",
  "Фото работ 2/image (12).webp",
  "Фото работ 2/image (13).webp",
  "Фото работ 2/image (14).webp",
  "Фото работ 2/image (15).webp",
  "Фото работ 2/image (16).webp",
  "Фото работ 2/image (17).webp",
  "Фото работ 2/image (18).webp",
  "Фото работ 2/image (19).webp",
  "Фото работ 2/image (20).webp",
  "Фото работ 2/image (21).webp",
  "Фото работ 2/image (22).webp"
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

function getPhotoPath(path) {
  return path;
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
