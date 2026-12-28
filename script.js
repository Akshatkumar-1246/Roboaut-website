/* ==========================================================================
   ROBOAUT WEBSITE — MAIN JAVASCRIPT
   This file renders content from data.js and handles page interactions.
   Edit content in data.js; edit appearance in style.css.
   ========================================================================== */

(() => {
  "use strict";

  const data = ROBOAUT_DATA;
  const $ = (selector, root = document) => root.querySelector(selector);

  /* Escape user-entered content before inserting it into HTML. */
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>\"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '\"': "&quot;", "'": "&#39;"
  })[char]);

  /* ------------------------------------------------------------------------
     IMAGE HELPERS
     Images are stored in resources/pors, resources/events or
     resources/sponsors. File extensions can be omitted in data.js.
     ------------------------------------------------------------------------ */
  function getImagePath(fileName, folder) {
    if (!fileName) return "";
    if (/^(https?:|data:|\/)/i.test(fileName)) return fileName;
    if (fileName.includes("/")) return fileName;
    return `resources/${folder}/${/\.[a-z0-9]{2,5}$/i.test(fileName) ? fileName : `${fileName}.jpg`}`;
  }

  function imageMarkup(fileName, altText, folder) {
    const path = getImagePath(fileName, folder);
    if (!path) return '<div class="image-placeholder">ROBOAUT</div>';

    const candidates = /\.[a-z0-9]{2,5}$/i.test(path)
      ? [path, path.replace(/\.jpg$/i, ".jpeg"), path.replace(/\.jpg$/i, ".png"), path.replace(/\.jpg$/i, ".webp")]
      : [`${path}.jpg`, `${path}.jpeg`, `${path}.png`, `${path}.webp`];

    return `
      <img
        src="${escapeHTML(candidates[0])}"
        data-candidates='${escapeHTML(JSON.stringify(candidates))}'
        data-try="0"
        alt="${escapeHTML(altText)}"
        loading="lazy"
        onerror="handleImageFallback(this)"
      >`;
  }

  // Called by image elements when the preferred file extension is not found.
  window.handleImageFallback = function (imageElement) {
    const candidates = JSON.parse(imageElement.dataset.candidates || "[]");
    const nextIndex = Number(imageElement.dataset.try || 0) + 1;

    if (nextIndex < candidates.length) {
      imageElement.dataset.try = String(nextIndex);
      imageElement.src = candidates[nextIndex];
      return;
    }

    const placeholder = document.createElement("div");
    placeholder.className = "image-placeholder";
    placeholder.textContent = "Photo not found";
    imageElement.replaceWith(placeholder);
  };

  /* ------------------------------------------------------------------------
     CONTENT CARD BUILDERS
     ------------------------------------------------------------------------ */
  function createContentCard(item, type) {
    const title = item.title || item.name || "RoboAut";
    const meta = item.category || item.position || item.date || "";
    const description = item.description || item.bio || item.caption || "";
    const imageFile = item.image || item.logo || "";
    const folder = type === "team" ? "pors" : type === "sponsor" ? "sponsors" : "events";
    const link = item.link || item.website || "";

    return `
      <article class="panel data-card ${type}-card">
        ${imageMarkup(imageFile, title, folder)}
        ${meta ? `<div class="meta">${escapeHTML(meta)}</div>` : ""}
        <h3>${escapeHTML(title)}</h3>
        ${description ? `<p>${escapeHTML(description)}</p>` : ""}
        ${item.tenure ? `<p class="meta">Tenure: ${escapeHTML(item.tenure)}</p>` : ""}
        ${item.department ? `<p>${escapeHTML(item.department)} ${escapeHTML(item.year || "")}</p>` : ""}
        ${link ? `<a class="card-link" href="${escapeHTML(link)}" target="_blank" rel="noreferrer">Explore ↗</a>` : ""}
      </article>`;
  }

  function renderGrid(elementId, items, type) {
    const container = document.getElementById(elementId);
    if (!container) return;

    container.innerHTML = items?.length
      ? items.map((item) => createContentCard(item, type)).join("")
      : `<div class="empty">Add ${escapeHTML(type)} entries in <b>data.js</b>.</div>`;
  }

  function renderCarousel(elementId, items, type) {
    const container = document.getElementById(elementId);
    if (!container) return;

    if (!items?.length) {
      container.innerHTML = `<div class="empty">Add ${escapeHTML(type)} entries in <b>data.js</b>.</div>`;
      return;
    }

    container.innerHTML = `
      <div class="swipe-shell">
        <button class="swipe-arrow swipe-prev" type="button" aria-label="Scroll left">‹</button>
        <div class="swipe-track" tabindex="0">${items.map((item) => createContentCard(item, type)).join("")}</div>
        <button class="swipe-arrow swipe-next" type="button" aria-label="Scroll right">›</button>
      </div>
      `;

    const track = $(".swipe-track", container);
    $(".swipe-prev", container).addEventListener("click", () => {
      track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" });
    });
    $(".swipe-next", container).addEventListener("click", () => {
      track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     HOME PAGE CONTENT
     ------------------------------------------------------------------------ */
  function renderHomeContent() {
    const stats = $("#heroStats");
    if (stats) {
      stats.innerHTML = data.stats.map((item) => `
        <div class="stat"><strong>${escapeHTML(item.value)}</strong><span>${escapeHTML(item.label)}</span></div>
      `).join("");
    }

    const whyGrid = $("#whyGrid");
    if (whyGrid) {
      whyGrid.innerHTML = data.whyJoin.map((item) => `
        <article class="panel">
          <span>${escapeHTML(item.icon)}</span>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
        </article>
      `).join("");
    }

    // Populate faculty details from data.js, while keeping all this content on Home.
    if (data.faculty && $("#facultyName")) {
      $("#facultyName").textContent = data.faculty.name;
      $("#facultyRole").textContent = data.faculty.role;
      $("#facultyDepartment").textContent = data.faculty.department;
      $("#facultyMessageText").textContent = `“${data.faculty.message}”`;
      $("#facultyVisionText").textContent = `“${data.faculty.vision}”`;
      $("#facultyProfile").href = data.faculty.profileUrl || "#";

      const facultyImage = $("#facultyImage");
      if (facultyImage && data.faculty.image) {
        facultyImage.src = getImagePath(data.faculty.image, "pors");
        facultyImage.onerror = () => { facultyImage.style.display = "none"; };
      }
    }
  }

  /* ------------------------------------------------------------------------
     SPONSORSHIP PACKAGES
     Package prices and benefits are configured in data.js.
     ------------------------------------------------------------------------ */
  function renderSponsorshipPackages() {
    const container = $("#sponsorshipPackages");
    if (!container) return;

    const packages = data.sponsorshipPackages || [];
    container.innerHTML = packages.map((item) => `
      <article class="package-card package-${escapeHTML(item.tier)}">
        <div class="package-accent"></div>
        <h3>${escapeHTML(item.name)}</h3>
        <div class="package-price">${escapeHTML(item.price)}</div>
        <ul>${item.benefits.map((benefit) => `<li>${escapeHTML(benefit)}</li>`).join("")}</ul>
        <a class="package-cta" href="sponsor-inquiry.html?tier=${encodeURIComponent(item.name)}">Become Sponsor</a>
      </article>
    `).join("");
  }

  /* ------------------------------------------------------------------------
     TEAM HISTORY AND GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  function renderTeamHistory() {
    const container = $("#teamHistory");
    if (!container) return;

    const positions = [...new Set(data.teamHistory.map((person) => person.position))];
    container.innerHTML = positions.length ? positions.map((position) => `
      <article class="history-card">
        <h4>${escapeHTML(position)}</h4>
        ${data.teamHistory.filter((person) => person.position === position).map((person) => `
          <p><b>${escapeHTML(person.name)}</b></p>
          <small>${escapeHTML(person.tenure || "Tenure not added")}</small>
          ${person.note ? `<p>${escapeHTML(person.note)}</p>` : ""}
        `).join("<hr>")}
      </article>
    `).join("") : '<div class="empty">Add past office-bearers in data.js → teamHistory.</div>' ;
  }

  function renderGallery() {
    const gallery = $("#galleryGrid");
    if (!gallery) return;

    gallery.innerHTML = data.gallery.length
      ? data.gallery.map((item) => `
        <button class="gallery-item" type="button" data-image="${escapeHTML(getImagePath(item.image, "events"))}" data-title="${escapeHTML(item.title)}">
          ${imageMarkup(item.image, item.title, "events")}
        </button>
      `).join("")
      : '<div class="empty">Add photos in data.js → gallery.</div>' ;

    gallery.addEventListener("click", (event) => {
      const item = event.target.closest(".gallery-item");
      if (!item || !$("#lightbox")) return;
      const loadedImage = item.querySelector("img");
      $("#lightboxImage").src = loadedImage ? loadedImage.src : item.dataset.image;
      $("#lightboxImage").alt = item.dataset.title;
      $("#lightbox").classList.add("open");
    });
  }

  function setupLightbox() {
    const lightbox = $("#lightbox");
    if (!lightbox) return;

    $("#closeLightbox")?.addEventListener("click", () => lightbox.classList.remove("open"));
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.classList.remove("open");
    });
  }

  /* ------------------------------------------------------------------------
     LAUNCH VIDEO MODAL
     Clicking Launch Video opens a player instead of navigating to About.
     Add a real video path to data.js > videoUrl to enable playback.
     ------------------------------------------------------------------------ */
  function setupLaunchVideo() {
    const trigger = $("#launchVideo");
    const modal = $("#launchVideoModal");
    const player = $("#launchVideoPlayer");
    const help = $("#videoHelp");
    if (!trigger || !modal || !player) return;

    const closeModal = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      player.pause();
      player.removeAttribute("src");
      player.load();
      document.body.classList.remove("modal-open");
    };

    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");

      if (data.videoUrl) {
        player.src = data.videoUrl;
        player.style.display = "block";
        help.style.display = "none";
        player.play().catch(() => { /* Browser may require a second manual play click. */ });
      } else {
        player.style.display = "none";
        help.style.display = "block";
      }
    });

    modal.querySelectorAll("[data-close-video]").forEach((button) => {
      button.addEventListener("click", closeModal);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     NAVIGATION, FADE TRANSITIONS AND BACK-TO-TOP
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const nav = $("#nav");
    const menuButton = $("#menuBtn");

    if (menuButton && nav) {
      menuButton.addEventListener("click", () => nav.classList.toggle("open"));
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => nav.classList.remove("open"));
      });
    }

    // Fade out briefly before navigating to another local page.
    document.querySelectorAll('a[href$=".html"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const target = link.getAttribute("href");
        if (!target || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        if (link.target === "_blank" || target.startsWith("http")) return;

        event.preventDefault();
        document.body.classList.add("page-leaving");
        window.setTimeout(() => { window.location.href = target; }, 180);
      });
    });
  }

  function setupBackToTop() {
    const button = document.createElement("button");
    button.className = "back-top";
    button.type = "button";
    button.setAttribute("aria-label", "Back to top");
    button.textContent = "↑";
    document.body.append(button);

    button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    const updateVisibility = () => button.classList.toggle("visible", window.scrollY > 260);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();
  }

  function setupBackgroundParticles() {
    const particles = $("#particles");
    if (!particles) return;

    for (let index = 0; index < 28; index += 1) {
      const particle = document.createElement("i");
      particle.className = "particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${-Math.random() * 10}s`;
      particles.append(particle);
    }
  }

  /* ------------------------------------------------------------------------
     INITIALISE ONLY THE COMPONENTS PRESENT ON THE CURRENT PAGE
     ------------------------------------------------------------------------ */
  function initialiseWebsite() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    renderHomeContent();
    renderGrid("projectsGrid", data.projects, "projects");
    renderCarousel("eventsGrid", data.events, "events");
    renderGrid("achievementsGrid", data.achievements, "achievements");
    renderGrid("resourcesGrid", data.resources, "resources");
    renderCarousel("currentTeam", data.currentTeam, "team");
    renderCarousel("sponsorsGrid", data.sponsors, "sponsor");
    renderSponsorshipPackages();
    renderTeamHistory();
    renderGallery();

    setupLightbox();
    setupLaunchVideo();
    setupNavigation();
    setupBackToTop();
    setupBackgroundParticles();
  }

  document.addEventListener("DOMContentLoaded", initialiseWebsite);
})();
