/* ======================================================================
   AURA SR — SHARED LAYOUT (nav + footer)
   ----------------------------------------------------------------------
   The header and footer markup lives here, ONE time, instead of being
   copy-pasted into every page. To add/remove/rename a nav link or
   change the footer, edit the arrays/strings below — every page picks
   it up automatically.

   Each HTML page just needs:
     <body data-page="home">          <!-- "home" | "server" | "store" | "rules" -->
       <div id="site-header"></div>
       ...page content...
       <div id="site-footer"></div>
     </body>
   ====================================================================== */

const NAV_LINKS = [
  { key: "home",   label: "Home",      href: "index.html" },
  { key: "server", label: "The World", href: "server.html" },
  { key: "store",  label: "Store",     href: "store.html" },
  { key: "rules",  label: "Rules",     href: "rules.html" }
];

function renderHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;

  const activePage = document.body.dataset.page;
  const linksHTML = NAV_LINKS.map(link => `
    <a href="${link.href}" class="${link.key === activePage ? "is-active" : ""}">${link.label}</a>
  `).join("");

  mount.innerHTML = `
    <header class="site-header">
      <nav class="nav">
        <a href="index.html" class="nav-brand">
          <img src="assets/aurasrlogo.png" alt="${AURA_CONFIG.serverName} logo">
          <span>${AURA_CONFIG.serverName}</span>
        </a>
        <div class="nav-links" id="navLinks">
          ${linksHTML}
          <a href="${AURA_CONFIG.discordInvite}" target="_blank" rel="noopener" class="nav-discord">
            <i class="fa-brands fa-discord"></i> Discord
          </a>
        </div>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
          <i class="fa-solid fa-bars"></i>
        </button>
      </nav>
    </header>
  `;

  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function renderFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;

  mount.innerHTML = `
    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">
              <img src="assets/aurasrlogo.png" alt="${AURA_CONFIG.serverName} logo">
              <span>${AURA_CONFIG.serverName}</span>
            </div>
            <p style="max-width: 320px;">${AURA_CONFIG.tagline}</p>
          </div>
          <div class="footer-col">
            <h4>Navigate</h4>
            ${NAV_LINKS.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}
          </div>
          <div class="footer-col">
            <h4>Connect</h4>
            <a href="${AURA_CONFIG.discordInvite}" target="_blank" rel="noopener">Discord</a>
            <p style="font-family: var(--font-mono); margin-top: 0.8rem;">${AURA_CONFIG.serverIP}</p>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; 2026 ${AURA_CONFIG.serverName}. Not affiliated with Mojang AB or Microsoft.</span>
          <div class="footer-socials">
            <a href="${AURA_CONFIG.socials.discord}" target="_blank" rel="noopener" aria-label="Discord"><i class="fa-brands fa-discord"></i></a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
});
