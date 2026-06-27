/* ======================================================================
   AURA SR — MAIN SCRIPT
   ----------------------------------------------------------------------
   Generic site behavior. Page-specific rendering (store cards) is in
   here too, but only runs if the matching elements exist on the page,
   so this one file is safe to include on every page.
   ====================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCopyIP();
  initStatusPill();
  initStatStrip();
  renderStoreIfPresent();
  initCheckoutModal();
});

/* ---- Copy server IP ---------------------------------------------- */
function initCopyIP() {
  const btn = document.getElementById("ipCopyBtn");
  if (!btn) return;

  const label = btn.querySelector(".ip-label");
  if (label) label.textContent = AURA_CONFIG.serverIP;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(AURA_CONFIG.serverIP);
    } catch (err) {
      console.warn("Clipboard copy failed:", err);
    }
    btn.parentElement.classList.add("is-copied");
    setTimeout(() => btn.parentElement.classList.remove("is-copied"), 2200);
  });
}

/* ---- Hero status pill --------------------------------------------- */
function initStatusPill() {
  const mount = document.getElementById("statusPill");
  if (!mount) return;

  const { playersOnline, playersMax, version } = AURA_CONFIG.status;
  mount.innerHTML = `
    <span class="status-dot"></span>
    ${playersOnline}/${playersMax} online &middot; ${version}
  `;
}

/* ---- Homepage stat strip ------------------------------------------- */
function initStatStrip() {
  const mount = document.getElementById("statStrip");
  if (!mount) return;

  mount.innerHTML = AURA_CONFIG.stats.map(s => `
    <div class="stat">
      <span class="num">${s.num}</span>
      <span class="label">${s.label}</span>
    </div>
  `).join("");
}

/* ---- Store page: render ranks + coin packs from store-data.js ----- */
function renderStoreIfPresent() {
  const rankMount = document.getElementById("rankGrid");
  if (rankMount && typeof RANKS !== "undefined") {
    rankMount.innerHTML = RANKS.map(rankCardHTML).join("");
  }

  const coinMount = document.getElementById("coinGrid");
  if (coinMount && typeof COIN_PACKS !== "undefined") {
    coinMount.innerHTML = COIN_PACKS.map(coinCardHTML).join("");
  }

  // Wire up "Buy" buttons after they're rendered
  document.querySelectorAll(".btn-buy").forEach(btn => {
    btn.addEventListener("click", () => openCheckoutModal(btn.dataset.itemName, btn.dataset.itemPrice));
  });
}

function rankCardHTML(rank) {
  return `
    <div class="rank-card ${rank.featured ? "is-featured" : ""}">
      ${rank.featured ? `<span class="rank-badge">Most popular</span>` : ""}
      <span class="rank-name">${rank.name}</span>
      <div class="rank-price">₹${rank.price.toLocaleString("en-IN")} <span>one-time</span></div>
      <ul class="rank-perks">
        ${rank.perks.map(p => `<li><i class="fa-solid fa-check"></i> ${p}</li>`).join("")}
      </ul>
      <button class="btn btn-buy ${rank.featured ? "btn-gold" : "btn-ghost"} btn-block"
              data-item-name="${rank.name} Rank" data-item-price="${rank.price.toFixed(2)}">
        <i class="fa-solid fa-cart-shopping"></i> Get ${rank.name}
      </button>
    </div>
  `;
}

function coinCardHTML(pack) {
  return `
    <div class="coin-card">
      <h4>${pack.name}</h4>
      <div class="coin-amount">${pack.amount}</div>
      <div class="coin-price">₹${pack.price.toFixed(2)}</div>
      <button class="btn btn-ghost btn-buy btn-block"
              data-item-name="${pack.name}" data-item-price="${pack.price.toFixed(2)}">
        Buy
      </button>
    </div>
  `;
}

/* ---- Checkout modal ------------------------------------------------ */
function initCheckoutModal() {
  const modal = document.getElementById("checkoutModal");
  if (!modal) return;

  modal.querySelector(".modal-close").addEventListener("click", closeCheckoutModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCheckoutModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCheckoutModal();
  });
}

function openCheckoutModal(itemName, itemPrice) {
  const modal = document.getElementById("checkoutModal");
  if (!modal) return;

  const itemLine = modal.querySelector("#modalItemLine");
  if (itemLine) itemLine.textContent = `${itemName} — $${itemPrice}`;

  const discordLink = modal.querySelector("#modalDiscordLink");
  if (discordLink) discordLink.href = AURA_CONFIG.discordInvite;

  modal.classList.add("is-open");
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkoutModal");
  if (modal) modal.classList.remove("is-open");
}
