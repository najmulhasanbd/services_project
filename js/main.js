/**
 * ProServe Hub — Main Interactive Script
 * Powers homepage previews, multi-page services, gallery lightbox,
 * dynamic service-details.html, tip-details.html, reviews, and booking forms.
 */

const SERVICE_LOCATION_STORAGE_KEY = "proserve:selected-area";
const SERVICE_LOCATION_AREAS = [
  "Uttara",
  "Mirpur",
  "Gulshan / Banani",
  "Badda",
  "Dhanmondi",
  "Mohammadpur",
  "Motijheel",
  "Other Dhaka area"
];

document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initLocationPicker();
  initFloatingActions();
  initMobileAppSection();
  initHeroSwiper();
  initOdometerStats();
  initServicesSection();
  initGallerySection();
  initTipsSection();
  initReviewsSection();
  initContactForm();
  initRentCarBookingModal();
  initServiceDetailsPage();
  initTipDetailsPage();
  initFooterVideo();
  initSelect2();
});

/* ---------- Hero Slider (Swiper.js) ---------- */
function initHeroSwiper() {
  const swiperEl = document.querySelector(".heroSwiper");
  if (!swiperEl || typeof Swiper === "undefined") return;

  new Swiper(swiperEl, {
    loop: true,
    effect: "fade",
    fadeEffect: { crossFade: true },
    speed: 900,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    pagination: {
      el: ".heroSwiper .swiper-pagination",
      clickable: true
    },
    navigation: {
      nextEl: ".heroSwiper .swiper-button-next",
      prevEl: ".heroSwiper .swiper-button-prev"
    }
  });
}

/* ---------- Odometer / Count-Up Stats Animation ---------- */
function initOdometerStats() {
  const counters = document.querySelectorAll(".odometer-stat");
  if (!counters.length) return;

  const animateCounter = (el) => {
    if (el.dataset.animated === "true") return;
    el.dataset.animated = "true";

    const target = parseFloat(el.dataset.target) || 0;
    const decimals = parseInt(el.dataset.decimals, 10) || 0;
    const suffix = el.dataset.suffix || "";
    const duration = 1600;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = current.toFixed(decimals) + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toFixed(decimals) + suffix;
      }
    };

    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    counters.forEach((el) => observer.observe(el));
  } else {
    counters.forEach(animateCounter);
  }
}

/* ---------- Sticky Navbar Shadow ---------- */
function initNavbarScroll() {
  const navbar = document.getElementById("mainNavbar");
  if (!navbar) return;
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  });
}

/* ---------- Service Location Picker ---------- */
function getSavedServiceLocation() {
  const savedLocation = localStorage.getItem(SERVICE_LOCATION_STORAGE_KEY);
  return SERVICE_LOCATION_AREAS.includes(savedLocation) ? savedLocation : "";
}

function getAvailableServicesForLocation(location) {
  if (!SERVICE_LOCATION_AREAS.includes(location) || typeof SERVICES_DATA === "undefined") return [];
  return SERVICES_DATA.filter((service) => Array.isArray(service.packages));
}

function initLocationPicker() {
  const navToggler = document.querySelector("#mainNavbar .navbar-toggler");
  const navContainer = navToggler ? navToggler.parentElement : null;
  if (!navContainer) return;

  let selectedLocation = getSavedServiceLocation();
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "location-picker-trigger";
  trigger.setAttribute("data-bs-toggle", "modal");
  trigger.setAttribute("data-bs-target", "#serviceLocationModal");
  trigger.setAttribute("aria-label", "Choose your service location");
  trigger.innerHTML = '<i class="bi bi-geo-alt-fill"></i><span class="location-picker-current"></span><i class="bi bi-chevron-down location-picker-chevron"></i>';

  const modal = document.createElement("div");
  modal.className = "modal fade location-picker-modal";
  modal.id = "serviceLocationModal";
  modal.tabIndex = -1;
  modal.setAttribute("aria-labelledby", "serviceLocationTitle");
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
      <div class="modal-content">
        <form id="serviceLocationForm">
          <div class="modal-header">
            <div>
              <span class="location-modal-kicker"><i class="bi bi-geo-alt-fill me-1"></i> Service coverage</span>
              <h2 class="modal-title" id="serviceLocationTitle">Choose your location</h2>
              <p class="location-modal-subtitle">Select an area to see the services available there.</p>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <label for="serviceLocationSelect" class="form-label">Your Dhaka area</label>
            <select class="form-select location-picker-native" id="serviceLocationSelect" required>
              <option value="">Select an area</option>
              ${SERVICE_LOCATION_AREAS.map((area) => `<option value="${area}">${area}</option>`).join("")}
            </select>
            <section class="location-coverage-preview mt-3" aria-live="polite">
              <div class="location-coverage-heading">
                <div>
                  <small>Available services</small>
                  <h3 id="serviceLocationCoverageTitle">Select an area</h3>
                </div>
                <span class="location-coverage-count d-none" id="serviceLocationCoverageCount"></span>
              </div>
              <p class="location-coverage-note" id="serviceLocationCoverageNote">Choose an area to view its service list.</p>
              <div class="location-service-list" id="serviceLocationServiceList"></div>
            </section>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-primary w-100" id="serviceLocationApply" disabled>Use this location</button>
          </div>
        </form>
      </div>
    </div>
  `;

  navContainer.append(trigger);
  document.body.append(modal);

  const currentLabel = trigger.querySelector(".location-picker-current");
  const select = modal.querySelector("#serviceLocationSelect");
  const applyButton = modal.querySelector("#serviceLocationApply");
  const coverageTitle = modal.querySelector("#serviceLocationCoverageTitle");
  const coverageNote = modal.querySelector("#serviceLocationCoverageNote");
  const coverageCount = modal.querySelector("#serviceLocationCoverageCount");
  const serviceList = modal.querySelector("#serviceLocationServiceList");

  const updateTriggerLabel = () => {
    currentLabel.textContent = selectedLocation || "Choose area";
    trigger.setAttribute(
      "aria-label",
      selectedLocation ? `Service location: ${selectedLocation}. Change location` : "Choose your service location"
    );
  };

  const renderLocationCoverage = (location) => {
    const services = getAvailableServicesForLocation(location);
    coverageTitle.textContent = location ? `Services in ${location}` : "Select an area";
    coverageNote.textContent = location
      ? "These services are currently listed as available in this area. Confirm exact coverage with our team."
      : "Choose an area to view its service list.";
    coverageCount.textContent = services.length ? `${services.length} services` : "";
    coverageCount.classList.toggle("d-none", services.length === 0);
    serviceList.innerHTML = services
      .map(
        (service) => `
          <div class="location-service-item">
            <i class="bi bi-check-circle-fill"></i>
            <span><strong>${service.title}</strong><small>${service.category}</small></span>
          </div>`
      )
      .join("");
    applyButton.disabled = services.length === 0;
  };

  updateTriggerLabel();
  select.addEventListener("change", () => renderLocationCoverage(select.value));
  modal.addEventListener("show.bs.modal", () => {
    select.value = selectedLocation;
    renderLocationCoverage(selectedLocation);
  });

  applyButton.addEventListener("click", () => {
    const services = getAvailableServicesForLocation(select.value);
    if (!SERVICE_LOCATION_AREAS.includes(select.value) || services.length === 0) return;
    selectedLocation = select.value;
    localStorage.setItem(SERVICE_LOCATION_STORAGE_KEY, selectedLocation);
    localStorage.removeItem("proserve:selected-service");
    updateTriggerLabel();
    window.dispatchEvent(new CustomEvent("service-location-changed", { detail: { location: selectedLocation } }));

    const rentCarZone = document.getElementById("rentCarZone");
    if (rentCarZone && Array.from(rentCarZone.options).some((option) => option.text === selectedLocation)) {
      rentCarZone.value = selectedLocation;
    }

    bootstrap.Modal.getOrCreateInstance(modal).hide();
  });
}

/* ---------- Mobile App Download Section ---------- */
function initMobileAppSection() {
  const footer = document.querySelector(".site-footer");
  if (!footer) return;

  const section = document.createElement("section");
  section.className = "mobile-app-section";
  section.innerHTML = `
    <div class="container">
      <div class="mobile-app-card">
        <div class="mobile-app-content">
          <span class="mobile-app-badge"><i class="bi bi-phone me-2"></i>Mobile App</span>
          <h2>সব সেবা আপনার হাতের মুঠোয়</h2>
          <p>সেবার সময় বেছে নিন, বুকিং ট্র্যাক করুন এবং বিশেষ অফার উপভোগ করুন এক ক্লিকেই।</p>
          <div class="mobile-app-buttons">
            <a class="store-button" href="https://play.google.com/store" target="_blank" rel="noopener" aria-label="Get it on Google Play">
              <i class="bi bi-google-play"></i>
              <span><small>GET IT ON</small><strong>Google Play</strong></span>
            </a>
            <a class="store-button" href="https://www.apple.com/app-store/" target="_blank" rel="noopener" aria-label="Download on the App Store">
              <i class="bi bi-apple"></i>
              <span><small>Download on the</small><strong>App Store</strong></span>
            </a>
          </div>
        </div>
        <div class="mobile-app-visual" aria-hidden="true">
          <div class="phone-frame">
            <div class="phone-speaker"></div>
            <div class="phone-screen">
              <div class="phone-brand">
                <span class="phone-brand-icon"><i class="bi bi-tools"></i></span>
                <strong>ProServe<span>Hub</span></strong>
              </div>
              <div class="phone-service-card">
                <div class="phone-service-icon"><i class="bi bi-snow"></i></div>
                <div><strong>AC Service</strong><small>Starts at ৳499</small></div>
              </div>
              <div class="phone-service-card">
                <div class="phone-service-icon cleaning"><i class="bi bi-stars"></i></div>
                <div><strong>Deep Cleaning</strong><small>Starts at ৳799</small></div>
              </div>
              <div class="phone-service-card">
                <div class="phone-service-icon plumbing"><i class="bi bi-droplet"></i></div>
                <div><strong>Plumbing</strong><small>Starts at ৳399</small></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  footer.before(section);
}

/* ---------- Floating WhatsApp & Back-to-Top Buttons ---------- */
function initFloatingActions() {
  const actions = document.createElement("div");
  actions.className = "floating-actions";
  actions.innerHTML = `
    <a class="floating-whatsapp"
       href="https://wa.me/8801611068144"
       target="_blank"
       rel="noopener"
       aria-label="Chat on WhatsApp"
       title="Chat on WhatsApp">
      <i class="bi bi-whatsapp"></i>
      <span>Chat on WhatsApp</span>
    </a>
  `;

  const scrollTop = document.createElement("button");
  scrollTop.type = "button";
  scrollTop.className = "floating-scroll-top";
  scrollTop.setAttribute("aria-label", "Scroll to top");
  scrollTop.setAttribute("title", "Scroll to top");
  scrollTop.innerHTML = '<i class="bi bi-arrow-up"></i>';

  document.body.append(actions, scrollTop);

  const toggleScrollTop = () => {
    scrollTop.classList.toggle("show", window.scrollY > 300);
  };

  window.addEventListener("scroll", toggleScrollTop, { passive: true });
  toggleScrollTop();

  scrollTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Services Rendering, Search & Category Filter ---------- */
function initServicesSection() {
  const grid = document.getElementById("servicesGrid");
  if (!grid || typeof SERVICES_DATA === "undefined") return;

  const filterContainer = document.getElementById("serviceFilterPills");
  const searchInput = document.getElementById("serviceSearchInput");
  let activeCategory = "All";
  let searchQuery = "";
  let activeLocation = getSavedServiceLocation();
  const locationStatus = document.createElement("p");
  locationStatus.className = "service-location-status d-none";
  grid.before(locationStatus);

  function renderServices() {
    const availableServices = activeLocation ? getAvailableServicesForLocation(activeLocation) : null;
    const availableIds = availableServices ? new Set(availableServices.map((service) => service.id)) : null;
    const filtered = SERVICES_DATA.filter((svc) => {
      const matchesLocation = !availableIds || availableIds.has(svc.id);
      const matchesCat = activeCategory === "All" || svc.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q);
      return matchesLocation && matchesCat && matchesSearch;
    });

    locationStatus.textContent = activeLocation
      ? `${availableServices.length} services available in ${activeLocation}`
      : "";
    locationStatus.classList.toggle("d-none", !activeLocation);

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-12 text-center py-5">
          <i class="bi bi-search fs-1 text-muted d-block mb-2"></i>
          <h5>No matching services found</h5>
          <p class="text-muted">Try clearing your search or selecting "All Services".</p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (svc) => `
        <div class="col-md-6 col-lg-3">
          <div class="service-card">
            <div class="service-thumb">
              <img src="${svc.image}" alt="${svc.title}" loading="lazy">
              <span class="service-cat-badge">${svc.category}</span>
              <span class="service-price-tag">${svc.price} <small class="fw-normal text-muted" style="font-size: 0.72rem;">(Negotiable)</small></span>
            </div>
            <div class="service-body">
              <div class="service-meta">
                <span><i class="bi bi-star-fill text-warning me-1"></i>${svc.rating} (${svc.reviewsCount})</span>
                <span class="badge bg-success-subtle text-success"><i class="bi bi-chat-dots me-1"></i>আলোচনা সাপেক্ষে</span>
              </div>
              <h5>${svc.title}</h5>
              <p>${svc.shortDesc}</p>
              <div class="service-actions">
                <a href="service-details.html?id=${svc.id}" class="btn btn-outline-primary btn-sm flex-fill">Details</a>
                <a href="contact.html?service=${encodeURIComponent(svc.title)}" class="btn btn-primary btn-sm flex-fill">Book Now</a>
              </div>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  const scrollServicesIntoView = () => {
    const stickyBar = document.querySelector(".service-filter-sticky");
    if (!stickyBar) return;
    const section = stickyBar.closest("section");
    if (section && section.getBoundingClientRect().top < 0) {
      window.scrollTo({
        top: section.offsetTop - 70,
        behavior: "smooth"
      });
    }
  };

  if (filterContainer) {
    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterContainer.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderServices();
      scrollServicesIntoView();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      renderServices();
      scrollServicesIntoView();
    });
  }

  window.addEventListener("service-location-changed", (event) => {
    activeLocation = event.detail.location;
    renderServices();
  });

  renderServices();
}

/* ---------- Gallery Grid, Category Filter & Multi-Image Project Lightbox ---------- */
function initGallerySection() {
  const grid = document.getElementById("galleryGrid");
  if (!grid || typeof GALLERY_DATA === "undefined") return;

  const filterContainer = document.getElementById("galleryFilterPills");
  let activeCategory = "All";
  let currentFiltered = GALLERY_DATA;
  let currentProject = null;
  let currentPhotoIdx = 0;

  const renderGallery = () => {
    currentFiltered = GALLERY_DATA.filter(
      (item) => activeCategory === "All" || item.category === activeCategory
    );

    grid.innerHTML = currentFiltered
      .map((item, idx) => {
        const photos = item.images && item.images.length ? item.images : [item.image];
        return `
        <div class="col-md-6 col-lg-4">
          <div class="gallery-item" data-idx="${idx}">
            <img src="${photos[0]}" alt="${item.title}" loading="lazy">
            <span class="gallery-zoom-btn"><i class="bi bi-arrows-fullscreen"></i></span>
            <div class="gallery-overlay">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="badge bg-primary">${item.category}</span>
                <span class="badge bg-dark bg-opacity-75"><i class="bi bi-images me-1"></i>${photos.length} Photos</span>
              </div>
              <h5 class="text-white mb-1">${item.title}</h5>
              <small class="text-light opacity-75"><i class="bi bi-geo-alt me-1"></i>${item.location || "Dhaka"}</small>
            </div>
          </div>
        </div>`;
      })
      .join("");
  };

  if (filterContainer) {
    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterContainer.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderGallery();
    });
  }

  renderGallery();

  const modalEl = document.getElementById("galleryModal");
  if (!modalEl) return;
  const modal = new bootstrap.Modal(modalEl);
  const modalTitle = document.getElementById("galleryModalTitle");
  const modalImg = document.getElementById("galleryModalImg");
  const modalCounter = document.getElementById("galleryModalCounter");
  const modalThumbs = document.getElementById("galleryModalThumbs");
  const modalSummary = document.getElementById("galleryModalSummary");
  const modalLocation = document.getElementById("galleryModalLocation");
  const prevBtn = document.getElementById("galleryPrevBtn");
  const nextBtn = document.getElementById("galleryNextBtn");

  const renderModalPhoto = (photoIdx) => {
    if (!currentProject) return;
    const photos = currentProject.images && currentProject.images.length ? currentProject.images : [currentProject.image];
    currentPhotoIdx = (photoIdx + photos.length) % photos.length;
    modalImg.src = photos[currentPhotoIdx];
    if (modalCounter) modalCounter.textContent = `${currentPhotoIdx + 1} / ${photos.length}`;
    if (modalThumbs) {
      modalThumbs.innerHTML = photos
        .map(
          (src, i) => `
          <button type="button" class="gallery-thumb-btn ${i === currentPhotoIdx ? "active" : ""}" data-thumb-idx="${i}">
            <img src="${src}" alt="Thumbnail ${i + 1}">
          </button>`
        )
        .join("");
    }
  };

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".gallery-item");
    if (!card) return;
    const item = currentFiltered[parseInt(card.dataset.idx, 10) || 0];
    if (!item) return;
    currentProject = item;
    modalTitle.textContent = `${item.title} (${item.category})`;
    if (modalSummary) modalSummary.textContent = item.summary || "";
    if (modalLocation) modalLocation.innerHTML = `<i class="bi bi-geo-alt-fill me-1"></i>${item.location || "Dhaka"}`;
    renderModalPhoto(0);
    modal.show();
  });

  if (modalThumbs) {
    modalThumbs.addEventListener("click", (e) => {
      const thumbBtn = e.target.closest(".gallery-thumb-btn");
      if (!thumbBtn) return;
      renderModalPhoto(parseInt(thumbBtn.dataset.thumbIdx, 10) || 0);
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => renderModalPhoto(currentPhotoIdx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderModalPhoto(currentPhotoIdx + 1));
}

/* ---------- Tips & Guides Grid ---------- */
function initTipsSection() {
  const grid = document.getElementById("tipsGrid");
  if (!grid || typeof TIPS_DATA === "undefined") return;

  grid.innerHTML = TIPS_DATA.map(
    (tip) => `
    <div class="col-md-6 col-lg-3">
      <div class="tip-card">
        <div class="tip-thumb">
          <img src="${tip.image}" alt="${tip.title}" loading="lazy">
          <span class="service-cat-badge">${tip.category}</span>
        </div>
        <div class="tip-body">
          <div class="tip-meta">
            <span><i class="bi bi-calendar3 me-1"></i>${tip.date}</span>
            <span><i class="bi bi-clock me-1"></i>${tip.readTime}</span>
          </div>
          <h5>${tip.title}</h5>
          <p>${tip.excerpt}</p>
          <a href="tip-details.html?id=${tip.id}" class="fw-semibold text-primary mt-2 d-inline-flex align-items-center gap-1">
            Read Full Tip <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>`
  ).join("");
}

/* ---------- Reviews Grid & Swiper Slider + See More Modal + Add Review Form ---------- */
function initReviewsSection() {
  if (typeof REVIEWS_DATA === "undefined") return;

  const MAX_PREVIEW_LEN = 120;

  const getInitials = (name) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const getStarsHtml = (rating) =>
    Array.from({ length: 5 }, (_, i) =>
      i < rating ? '<i class="bi bi-star-fill"></i>' : '<i class="bi bi-star"></i>'
    ).join("");

  const buildReviewCard = (rev, index) => {
    const initials = getInitials(rev.name);
    const stars = getStarsHtml(rev.rating);
    const isLong = rev.comment.length > MAX_PREVIEW_LEN;
    const displayComment = isLong ? `${rev.comment.slice(0, MAX_PREVIEW_LEN).trim()}...` : rev.comment;
    const seeMoreBtn = isLong
      ? `<button type="button" class="btn btn-link p-0 text-primary fw-semibold small see-more-review-btn align-self-start mb-3" data-review-index="${index}">See More <i class="bi bi-arrow-up-right-square ms-1"></i></button>`
      : "";

    return `
      <div class="review-card d-flex flex-column">
        <div class="review-stars">${stars}</div>
        <p class="text-muted ${isLong ? "mb-2" : "flex-grow-1 mb-4"}">"${displayComment}"</p>
        ${seeMoreBtn}
        <div class="d-flex align-items-center gap-3 pt-3 border-top mt-auto">
          <div class="review-avatar">${initials}</div>
          <div>
            <h6 class="mb-0">${rev.name}</h6>
            <small class="text-muted d-block">${rev.role || "Verified Client"}</small>
            <small class="text-primary fw-medium">${rev.service}</small>
          </div>
        </div>
      </div>`;
  };

  // See More Review Popup Modal
  const reviewModalEl = document.getElementById("reviewModal");
  if (reviewModalEl) {
    const reviewModal = new bootstrap.Modal(reviewModalEl);
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".see-more-review-btn");
      if (!btn) return;
      const idx = parseInt(btn.dataset.reviewIndex, 10);
      const rev = REVIEWS_DATA[idx];
      if (!rev) return;

      document.getElementById("reviewModalAvatar").textContent = getInitials(rev.name);
      document.getElementById("reviewModalName").textContent = rev.name;
      document.getElementById("reviewModalRole").textContent = rev.role || "Verified Client";
      document.getElementById("reviewModalStars").innerHTML = getStarsHtml(rev.rating);
      document.getElementById("reviewModalService").textContent = rev.service;
      document.getElementById("reviewModalComment").textContent = `"${rev.comment}"`;
      reviewModal.show();
    });
  }

  // Homepage Reviews Swiper Slider
  const sliderWrapper = document.getElementById("reviewsSliderWrapper");
  if (sliderWrapper) {
    sliderWrapper.innerHTML = REVIEWS_DATA.map(
      (rev, idx) => `<div class="swiper-slide">${buildReviewCard(rev, idx)}</div>`
    ).join("");

    if (typeof Swiper !== "undefined") {
      new Swiper(".reviewsSwiper", {
        loop: true,
        spaceBetween: 24,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        },
        pagination: {
          el: ".reviewsSwiper .swiper-pagination",
          clickable: true
        },
        navigation: {
          nextEl: ".reviewsSwiper .swiper-button-next",
          prevEl: ".reviewsSwiper .swiper-button-prev"
        },
        breakpoints: {
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 }
        }
      });
    }
  }

  // Reviews Page Grid
  const grid = document.getElementById("reviewsGrid");
  if (!grid) return;

  function renderReviews(list) {
    grid.innerHTML = list
      .map((rev, idx) => `<div class="col-md-6 col-lg-3">${buildReviewCard(rev, idx)}</div>`)
      .join("");
  }

  renderReviews(REVIEWS_DATA);

  const reviewSelect = document.getElementById("reviewServiceSelect");
  if (reviewSelect && typeof SERVICES_DATA !== "undefined") {
    reviewSelect.innerHTML =
      '<option value="">Select service...</option>' +
      SERVICES_DATA.map((s) => `<option value="${s.title}">${s.title}</option>`).join("");
  }

  const addReviewForm = document.getElementById("addReviewForm");
  const reviewAlert = document.getElementById("reviewAlert");
  if (addReviewForm) {
    addReviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(addReviewForm);
      const newRev = {
        name: fd.get("name"),
        role: fd.get("role") || "Verified Customer",
        service: fd.get("service"),
        rating: parseInt(fd.get("rating"), 10) || 5,
        comment: fd.get("comment")
      };
      REVIEWS_DATA.unshift(newRev);
      renderReviews(REVIEWS_DATA);
      addReviewForm.reset();
      if (typeof jQuery !== "undefined") {
        jQuery(addReviewForm).find("select").val("").trigger("change");
      }
      if (reviewAlert) {
        reviewAlert.textContent = "Thank you! Your review has been published.";
        reviewAlert.classList.remove("d-none");
      }
    });
  }
}

/* ---------- Contact Form (Home & Contact Page) ---------- */
function initContactForm() {
  const select = document.getElementById("homeServiceSelect");
  const form = document.getElementById("homeContactForm");
  const alertBox = document.getElementById("homeFormAlert");

  if (select && typeof SERVICES_DATA !== "undefined") {
    select.innerHTML =
      '<option value="">Choose a service...</option>' +
      SERVICES_DATA.map((s) => `<option value="${s.title}">${s.title} (${s.price})</option>`).join("") +
      '<option value="Custom / Multiple Services">Custom / Multiple Services</option>';

    const params = new URLSearchParams(window.location.search);
    const preselected = params.get("service");
    if (preselected) {
      if (preselected.trim().toLowerCase() === "rent a car") {
        const rentACarOption = document.createElement("option");
        rentACarOption.value = "Rent a Car";
        rentACarOption.textContent = "Rent a Car (Request a quote)";
        select.insertBefore(rentACarOption, select.lastElementChild);
      }

      const match = Array.from(select.options).find(
        (opt) => opt.value.toLowerCase() === preselected.toLowerCase()
      );
      if (match) select.value = match.value;
    }
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = fd.get("name");
      const service = fd.get("service");
      if (alertBox) {
        alertBox.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i>Thank you, <strong>${name}</strong>! Your request for <strong>${service}</strong> has been received. Our team will call you within 15 minutes.`;
        alertBox.classList.remove("d-none");
      }
      form.reset();
      if (typeof jQuery !== "undefined") {
        jQuery(form).find("select").val("").trigger("change");
      }
    });
  }
}

/* ---------- Rent a Car Booking Modal ---------- */
function initRentCarBookingModal() {
  const modal = document.getElementById("rentCarBookingModal");
  const form = document.getElementById("rentCarBookingForm");
  const nameInput = document.getElementById("rentCarName");
  const dateInput = document.getElementById("rentCarDate");
  const alertBox = document.getElementById("rentCarBookingAlert");
  const selectedPackage = document.getElementById("rentCarSelectedPackage");
  const selectedPrice = document.getElementById("rentCarSelectedPrice");
  const packageButtons = document.querySelectorAll("[data-rent-car-booking]");
  if (!modal || !form || !nameInput || !dateInput || !alertBox || !selectedPackage || !selectedPrice) return;

  const now = new Date();
  dateInput.min = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");

  packageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedPackage.textContent = button.dataset.rentPackage;
      selectedPrice.textContent = button.dataset.rentPrice;
    });
  });

  modal.addEventListener("shown.bs.modal", () => nameInput.focus());
  modal.addEventListener("hidden.bs.modal", () => {
    form.reset();
    alertBox.textContent = "";
    alertBox.classList.add("d-none");
    selectedPackage.textContent = "Rent a Car · Select a package";
    selectedPrice.textContent = "Quote on request";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const date = String(formData.get("date") || "");
    const time = String(formData.get("timeslot") || "");
    const zone = String(formData.get("zone") || "");

    alertBox.textContent = `Thanks, ${name}. Your ${selectedPackage.textContent} request (${selectedPrice.textContent}) for ${date} (${time}) in ${zone} is ready. Our coordinator will confirm vehicle availability and the final fare.`;
    alertBox.classList.remove("d-none");
  });
}

/* ---------- Dynamic Service Details Page ---------- */
function initServiceDetailsPage() {
  const titleEl = document.getElementById("sdTitle");
  if (!titleEl || typeof SERVICES_DATA === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const serviceId = params.get("id");
  const service = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];

  document.title = `${service.title} — ProServe Hub`;
  document.getElementById("sdBreadcrumb").textContent = service.title;
  document.getElementById("sdCategory").textContent = service.category;
  titleEl.textContent = service.title;
  document.getElementById("sdRating").textContent = service.rating;
  document.getElementById("sdReviewsCount").textContent = service.reviewsCount;
  document.getElementById("sdDuration").textContent = service.duration;
  document.getElementById("sdPriceUnit").textContent = service.priceUnit;
  document.getElementById("sdPrice").textContent = service.price;
  document.getElementById("sdImage").src = service.image;
  document.getElementById("sdImage").alt = service.title;
  document.getElementById("sdFullDesc").textContent = service.fullDesc;

  const includedList = document.getElementById("sdIncludedList");
  includedList.innerHTML = service.included
    .map((item) => `<li><i class="bi bi-check-circle-fill text-success mt-1"></i><span>${item}</span></li>`)
    .join("");

  const packagesGrid = document.getElementById("sdPackagesGrid");
  packagesGrid.innerHTML = service.packages
    .map(
      (pkg, idx) => `
      <div class="col-md-4">
        <div class="service-package-card" data-package-index="${idx}">
          <h6>${pkg.name}</h6>
          <strong>${pkg.price}</strong>
          <small>${pkg.desc}</small>
          <button type="button" class="package-add-button" data-package-add="${idx}" aria-pressed="false" aria-label="Add ${pkg.name} to booking">
            <i class="bi bi-plus-lg"></i> Add
          </button>
        </div>
      </div>`
    )
    .join("");

  const faqAccordion = document.getElementById("sdFaqAccordion");
  faqAccordion.innerHTML = service.faqs
    .map(
      (faq, idx) => `
      <div class="accordion-item border rounded-3 mb-2 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button ${idx === 0 ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${idx}">
            ${faq.q}
          </button>
        </h2>
        <div id="faq${idx}" class="accordion-collapse collapse ${idx === 0 ? "show" : ""}" data-bs-parent="#sdFaqAccordion">
          <div class="accordion-body text-muted">${faq.a}</div>
        </div>
      </div>`
    )
    .join("");

  // Pre-fill the Service Booking Form on service-details.html
  const formServiceInput = document.getElementById("sdFormServiceName");
  const formPkgInput = document.getElementById("sdFormPackage");
  const packageError = document.getElementById("sdPackageError");
  const selectedPackagesPanel = document.getElementById("sdSelectedPackages");
  const selectedPackageList = document.getElementById("sdSelectedPackageList");
  const bookingForm = document.getElementById("serviceBookingForm");
  const formAlert = document.getElementById("sdFormAlert");

  if (formServiceInput) formServiceInput.value = service.title;

  const estimate = document.getElementById("sdEstimatedPrice");
  const serviceCatalog = document.getElementById("sdServiceCatalog");
  const addedServicesPanel = document.getElementById("sdAddedServices");
  const addedServiceList = document.getElementById("sdAddedServiceList");
  const addedServicesInput = document.getElementById("sdAddedServicesInput");
  const addedServiceIds = new Set();
  const selectedPackageIndexes = new Set();
  const parsePrice = (price) => Number(String(price || "").replace(/[^\d.]/g, "")) || 0;
  const formatPrice = (amount) => `৳${amount.toLocaleString("en-US")}`;

  const updateEstimate = () => {
    if (!estimate) return;
    const packageTotal = service.packages
      .filter((_, index) => selectedPackageIndexes.has(index))
      .reduce((total, pkg) => total + parsePrice(pkg.price), 0);
    const additionalTotal = SERVICES_DATA
      .filter((item) => addedServiceIds.has(item.id))
      .reduce((total, item) => total + parsePrice(item.price), 0);
    const total = packageTotal + additionalTotal;
    estimate.textContent = total > 0 ? formatPrice(total) : "Add a package";
  };

  const renderSelectedPackages = () => {
    const selectedPackages = service.packages
      .map((pkg, index) => ({ pkg, index }))
      .filter(({ index }) => selectedPackageIndexes.has(index));

    if (selectedPackagesPanel) {
      selectedPackagesPanel.classList.toggle("d-none", selectedPackages.length === 0);
    }
    if (selectedPackageList) {
      selectedPackageList.innerHTML = selectedPackages
        .map(({ pkg }) => `<li><span>${pkg.name}</span><strong>${pkg.price}</strong></li>`)
        .join("");
    }
    if (formPkgInput) {
      formPkgInput.value = selectedPackages.map(({ pkg }) => `${pkg.name} (${pkg.price})`).join(", ");
    }
  };

  const renderPackages = () => {
    packagesGrid.querySelectorAll(".service-package-card").forEach((card) => {
      const index = Number(card.dataset.packageIndex);
      const selected = selectedPackageIndexes.has(index);
      card.classList.toggle("selected", selected);
      const button = card.querySelector(".package-add-button");
      if (!button) return;
      button.classList.toggle("added", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute("aria-label", `${selected ? "Remove" : "Add"} ${service.packages[index].name} ${selected ? "from" : "to"} booking`);
      button.innerHTML = `<i class="bi ${selected ? "bi-check2" : "bi-plus-lg"}"></i> ${selected ? "Added" : "Add"}`;
    });
  };

  const togglePackage = (index) => {
    if (selectedPackageIndexes.has(index)) {
      selectedPackageIndexes.delete(index);
    } else {
      selectedPackageIndexes.add(index);
    }
    if (packageError) packageError.textContent = "";
    renderPackages();
    renderSelectedPackages();
    updateEstimate();
  };

  packagesGrid.querySelectorAll(".package-add-button").forEach((button) => {
    button.addEventListener("click", () => togglePackage(Number(button.dataset.packageAdd)));
  });

  const renderServiceCatalog = () => {
    if (!serviceCatalog) return;
    const additionalServices = SERVICES_DATA.filter((item) => item.id !== service.id);

    serviceCatalog.innerHTML = additionalServices.map((item, index) => {
      const isAdded = addedServiceIds.has(item.id);
      const detailsId = `sdServiceDetails${index}`;
      return `
        <div class="service-catalog-row ${isAdded ? "selected" : ""}" data-service-id="${item.id}">
          <div class="service-catalog-main">
            <button type="button" class="service-catalog-toggle" aria-expanded="false" aria-controls="${detailsId}">
              <i class="bi bi-chevron-down service-catalog-chevron"></i>
              <span class="service-catalog-copy">
                <strong>${item.title}</strong>
                <small>Starting from ${item.price} <span>· ${item.category}</span></small>
              </span>
            </button>
            <button type="button" class="service-catalog-add ${isAdded ? "added" : ""}" data-service-add="${item.id}" aria-pressed="${isAdded}" aria-label="${isAdded ? "Remove" : "Add"} ${item.title} ${isAdded ? "from" : "to"} booking">
              <i class="bi ${isAdded ? "bi-check2" : "bi-plus-lg"}"></i>
              <span>${isAdded ? "Added" : "Add"}</span>
            </button>
          </div>
          <div class="service-catalog-details" id="${detailsId}" hidden>
            <p>${item.shortDesc}</p>
            <a href="service-details.html?id=${encodeURIComponent(item.id)}">View service details <i class="bi bi-arrow-up-right"></i></a>
          </div>
        </div>`;
    }).join("");

    serviceCatalog.querySelectorAll(".service-catalog-toggle").forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const details = document.getElementById(toggle.getAttribute("aria-controls"));
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        if (details) details.hidden = expanded;
      });
    });

    serviceCatalog.querySelectorAll("[data-service-add]").forEach((button) => {
      button.addEventListener("click", () => {
        const serviceId = button.dataset.serviceAdd;
        if (addedServiceIds.has(serviceId)) {
          addedServiceIds.delete(serviceId);
        } else {
          addedServiceIds.add(serviceId);
        }
        renderServiceCatalog();
        renderAddedServices();
        updateEstimate();
      });
    });
  };

  const renderAddedServices = () => {
    if (!addedServiceList || !addedServicesPanel) return;
    const selectedServices = SERVICES_DATA.filter((item) => addedServiceIds.has(item.id));
    addedServicesPanel.classList.toggle("d-none", selectedServices.length === 0);
    addedServiceList.innerHTML = selectedServices
      .map((item) => `<li><span>${item.title}</span><strong>+ ${item.price}</strong></li>`)
      .join("");
    if (addedServicesInput) {
      addedServicesInput.value = selectedServices.map((item) => item.title).join(", ");
    }
  };

  renderServiceCatalog();
  updateEstimate();

  const scheduleDisplay = document.getElementById("sdScheduleDisplay");
  const scheduleDate = document.getElementById("sdScheduleDate");
  const scheduleTime = document.getElementById("sdScheduleTime");
  const scheduleDateInput = document.getElementById("sdScheduleDateInput");
  const scheduleSlots = document.getElementById("sdScheduleSlots");
  const scheduleError = document.getElementById("sdScheduleError");
  const scheduleModalEl = document.getElementById("schedulePickerModal");
  const scheduleConfirm = document.getElementById("sdScheduleConfirm");
  const scheduleModal = scheduleModalEl && typeof bootstrap !== "undefined"
    ? bootstrap.Modal.getOrCreateInstance(scheduleModalEl)
    : null;

  if (scheduleDateInput && scheduleSlots && scheduleDisplay && scheduleDate && scheduleTime && scheduleModal) {
    const now = new Date();
    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0")
    ].join("-");
    scheduleDateInput.min = today;

    const slotButtons = Array.from(scheduleSlots.querySelectorAll(".schedule-slot"));
    let selectedSlot = scheduleTime.value;

    scheduleDisplay.addEventListener("click", () => scheduleModal.show());
    scheduleDisplay.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        scheduleModal.show();
      }
    });

    const updateSchedulePicker = () => {
      const hasDate = Boolean(scheduleDateInput.value);
      slotButtons.forEach((button) => {
        button.disabled = !hasDate;
        button.classList.toggle("selected", button.dataset.slot === selectedSlot);
      });
      if (scheduleConfirm) scheduleConfirm.disabled = !hasDate || !selectedSlot;
      if (scheduleError) scheduleError.textContent = "";
    };

    scheduleDateInput.addEventListener("change", () => {
      if (scheduleDateInput.value !== scheduleDate.value) selectedSlot = "";
      updateSchedulePicker();
    });

    slotButtons.forEach((button) => {
      button.addEventListener("click", () => {
        selectedSlot = button.dataset.slot;
        updateSchedulePicker();
      });
    });

    scheduleModalEl.addEventListener("show.bs.modal", () => {
      scheduleDateInput.value = scheduleDate.value;
      selectedSlot = scheduleTime.value;
      updateSchedulePicker();
    });

    if (scheduleConfirm) {
      scheduleConfirm.addEventListener("click", () => {
        if (!scheduleDateInput.value || !scheduleDateInput.checkValidity() || !selectedSlot) {
          if (scheduleError) {
            scheduleError.textContent = !scheduleDateInput.value || !scheduleDateInput.checkValidity()
              ? "Please choose a valid date."
              : "Please select a time slot.";
          }
          return;
        }

        scheduleDate.value = scheduleDateInput.value;
        scheduleTime.value = selectedSlot;
        const chosenDate = new Date(`${scheduleDate.value}T12:00:00`);
        scheduleDisplay.value = `${chosenDate.toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short"
        })} · ${selectedSlot}`;
        scheduleDisplay.setCustomValidity("");
        scheduleModal.hide();
      });
    }

    if (scheduleDate.value && scheduleTime.value) {
      const chosenDate = new Date(`${scheduleDate.value}T12:00:00`);
      scheduleDisplay.value = `${chosenDate.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short"
      })} · ${scheduleTime.value}`;
    }
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (selectedPackageIndexes.size === 0) {
        if (packageError) packageError.textContent = "Please add at least one package to your booking.";
        packagesGrid.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const fd = new FormData(bookingForm);
      const name = fd.get("name");
      const pkg = fd.get("package");
      const selectedSchedule = document.getElementById("sdScheduleDisplay");
      const schedule = selectedSchedule && selectedSchedule.value
        ? selectedSchedule.value
        : [fd.get("date"), fd.get("timeslot")].filter(Boolean).join(" · ");
      const addons = fd.get("addons");
      if (formAlert) {
        formAlert.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i>Booking request received for <strong>${name}</strong>! Service: <strong>${service.title}</strong> (${pkg})${addons ? `. Additional services: <strong>${addons}</strong>` : ""}${schedule ? ` on <strong>${schedule}</strong>` : ""}. We will call you shortly.`;
        formAlert.classList.remove("d-none");
      }
      bookingForm.reset();
      selectedPackageIndexes.clear();
      renderPackages();
      renderSelectedPackages();
      addedServiceIds.clear();
      renderServiceCatalog();
      renderAddedServices();
      if (packageError) packageError.textContent = "";
      if (formServiceInput) formServiceInput.value = service.title;
      const scheduleDisplay = document.getElementById("sdScheduleDisplay");
      const scheduleDate = document.getElementById("sdScheduleDate");
      const scheduleTime = document.getElementById("sdScheduleTime");
      if (scheduleDisplay) scheduleDisplay.value = "";
      if (scheduleDate) scheduleDate.value = "";
      if (scheduleTime) scheduleTime.value = "";
      updateEstimate();
    });
  }
}

/* ---------- Dynamic Tip Details Page ---------- */
function initTipDetailsPage() {
  const titleEl = document.getElementById("tdTitle");
  if (!titleEl || typeof TIPS_DATA === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const tipId = params.get("id");
  const tip = TIPS_DATA.find((t) => t.id === tipId) || TIPS_DATA[0];

  document.title = `${tip.title} — ProServe Hub`;
  document.getElementById("tdBreadcrumb").textContent = tip.category;
  document.getElementById("tdCategory").textContent = tip.category;
  titleEl.textContent = tip.title;
  document.getElementById("tdAuthor").textContent = tip.author;
  document.getElementById("tdDate").textContent = tip.date;
  document.getElementById("tdReadTime").textContent = tip.readTime;
  document.getElementById("tdImage").src = tip.image;
  document.getElementById("tdImage").alt = tip.title;

  document.getElementById("tdContent").innerHTML = tip.content.map((p) => `<p class="mb-3">${p}</p>`).join("");
  document.getElementById("tdTakeaways").innerHTML = tip.keyTakeaways
    .map((k) => `<li><i class="bi bi-check-circle-fill text-primary mt-1"></i><span>${k}</span></li>`)
    .join("");

  if (typeof SERVICES_DATA !== "undefined") {
    const relService = SERVICES_DATA.find((s) => s.id === tip.relatedServiceId);
    if (relService) {
      document.getElementById("tdRelatedServiceTitle").textContent = relService.title;
      document.getElementById("tdRelatedServiceDesc").textContent = relService.shortDesc;
      document.getElementById("tdRelatedServiceLink").href = `service-details.html?id=${relService.id}`;
    }
  }

  const moreTips = TIPS_DATA.filter((t) => t.id !== tip.id).slice(0, 3);
  document.getElementById("tdMoreTips").innerHTML = moreTips
    .map(
      (m) => `
      <a href="tip-details.html?id=${m.id}" class="text-decoration-none p-2 rounded-3 bg-white border d-block">
        <small class="text-primary fw-semibold">${m.category}</small>
        <h6 class="mb-0 mt-1 text-dark">${m.title}</h6>
      </a>`
    )
    .join("");
}

/* ---------- Keep Footer Watermark Video Continuously Playing ---------- */
function initFooterVideo() {
  const videos = document.querySelectorAll(".footer-bg-video");
  videos.forEach((video) => {
    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    const ensurePlay = () => {
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    };

    ensurePlay();
    video.addEventListener("ended", () => {
      video.currentTime = 0;
      ensurePlay();
    });
    video.addEventListener("pause", () => {
      if (!document.hidden) ensurePlay();
    });
  });
}

/* ---------- Initialize Select2 on All Dropdowns ---------- */
function initSelect2() {
  if (typeof jQuery === "undefined" || !jQuery.fn.select2) return;
  jQuery("select.form-select:not(.location-picker-native)").each(function () {
    const $el = jQuery(this);
    if ($el.hasClass("select2-hidden-accessible")) {
      $el.select2("destroy");
    }
    const $parent = $el.parent();
    if ($parent.css("position") === "static") {
      $parent.css("position", "relative");
    }
    const optionCount = $el.find("option").length;
    $el.select2({
      width: "100%",
      dropdownParent: $parent,
      minimumResultsForSearch: optionCount > 4 ? 0 : Infinity,
      placeholder: $el.find("option[value='']").text() || "Select an option"
    });
  });

  // Prevent jQuery 3.7 / Select2 immediate close on open
  jQuery(document)
    .off("select2:open.fixFocus")
    .on("select2:open.fixFocus", () => {
      setTimeout(() => {
        const searchField = document.querySelector(".select2-container--open .select2-search__field");
        if (searchField) searchField.focus();
      }, 10);
    });
}
