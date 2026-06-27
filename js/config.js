/* ======================================================================
   AURA SR — SITE CONFIG
   ----------------------------------------------------------------------
   This is the ONE file you need to touch to update site-wide details:
   server IP, Discord invite, socials, and the live-ish stats shown on
   the homepage. Every page reads from this object, so a change here
   updates the whole site.
   ====================================================================== */

const AURA_CONFIG = {
  serverName: "Aura SR",
  tagline: "A deep-sea survival world built for long-term bases, real economies, and players who like to build slow and build right.",

  serverIP: "play.aurasr.fun",
  discordInvite: "https://discord.gg/Zcdz2kUm8r",

  // Shown in the hero status pill. Update by hand, or wire up to a
  // real server-status API later (see js/main.js, renderStatusPill).
  status: {
    online: true,
    playersOnline: 47,
    playersMax: 150,
    version: "1.21.x Java"
  },

  // Stat strip on the homepage
  stats: [
    { num: "47/150",  label: "Players online" },
    { num: "1.21.x",  label: "Java edition" },
    { num: "99.9%",   label: "Uptime, 90 days" },
    { num: "Day 412", label: "Current map age" }
  ],

  socials: {
    discord: "https://discord.gg/Zcdz2kUm8r"
    // add more later, e.g. youtube: "https://youtube.com/..."
  }
};
