/*
  SHARED WEBSITE PARTS
  This file creates the same navbar and footer on every page.
  To change the logo, edit site-config.js. To add/remove a menu item,
  edit the links array below ONCE; every page will update automatically.
*/
(() => {
  const settings = window.ROBOAUT_SITE || {};
  const brand = settings.name || "RoboAut";
  const logoImage = settings.logoImage || "";

  const links = [
    ["Home", "index.html"],
    ["Projects", "projects.html"],
    ["Events", "events.html"],
    ["Gallery", "gallery.html"],
    ["Our Team", "team.html"],
    ["Achievements", "achievements.html"],
    ["Resources", "resources.html"],
    ["Sponsors", "sponsors.html"],
    ["Reach Us", "contact.html", "nav-cta"]
  ];

  const currentPage = location.pathname.split("/").pop() || "index.html";
  const logo = `<a class="logo" href="index.html" aria-label="${brand} home">
    <img src="${logoImage}" alt="${brand} logo">
    <b>${brand}</b>
</a>`;
  const header = document.getElementById("siteHeader");
  if (header) {
    header.outerHTML = `<header class="header">
      ${logo}
      <button class="menu-btn" id="menuBtn" type="button" aria-label="Toggle navigation" aria-expanded="false">☰</button>
      <nav class="boxed-nav" id="nav" aria-label="Main navigation">
        ${links.map(([label, href, extra = ""]) => {
          const active = currentPage === href;
          return `<a href="${href}" class="${[extra, active ? "active" : ""].filter(Boolean).join(" ")}" ${active ? 'aria-current="page"' : ""}>${label}</a>`;
        }).join("")}
      </nav>
    </header>`;
  }

  const footer = document.getElementById("siteFooter");
  if (footer) {
    footer.outerHTML = `<footer class="footer">
      <div class="footer-main wrap">
        <div>
          ${logo}
          <p>Robotics &amp; Automation Club of NIT Jamshedpur. Pioneering the future of technology through innovation, education and hands-on robotics.</p>
        </div>
        <div><h4>Explore</h4>
          <a href="index.html">Home</a><a href="team.html">Our Team</a><a href="projects.html">Projects</a><a href="achievements.html">Achievements</a>
        </div>
        <div><h4>Community</h4>
          <a href="events.html">Events</a><a href="gallery.html">Gallery</a><a href="resources.html">Resources</a><a href="sponsors.html">Sponsors</a>
        </div>
        <div><h4>Contact Us</h4>
          <p>NIT Jamshedpur, Adityapur, Jharkhand 831014, India</p>
          <a href="mailto:${settings.contactEmail || "roboaut@nitjsr.ac.in"}">${settings.contactEmail || "roboaut@nitjsr.ac.in"}</a>
          <a href="tel:${(settings.phoneOne || "+91 97119 44706").replace(/[^+0-9]/g, "")}">${settings.phoneOne || "+91 97119 44706"}</a>
        </div>
      </div>
      <div class="footer-bottom">&copy; <span id="year">${new Date().getFullYear()}</span> ${brand} — Robotics &amp; Automation Club, NIT Jamshedpur. All rights reserved.</div>
    </footer>`;
  }
})();
