/* ======================================================================
   AURA SR — STORE DATA
   ----------------------------------------------------------------------
   store.html renders its cards from these two arrays. To change a price,
   add a rank, or add a coin pack, edit the data below — no HTML editing
   needed. Set `featured: true` on exactly one rank to highlight it.
   ====================================================================== */

const RANKS = [
  {
    id: "pro",
    name: "PRO",
    price: 99,
    perks: ["VIP chat prefix", "3 /sethome locations", "/hat command"]
  },
  {
    id: "boss",
    name: "BOSS",
    price: 199,
    perks: ["Elite chat prefix", "5 /sethome locations", "Colored chat"]
  },
  {
    id: "master",
    name: "Master",
    price: 399,
    perks: ["Hero chat prefix", "10 /sethome locations", "/fly inside claims"]
  },
  {
    id: "elite",
    name: "Elite",
    price: 499,
    perks: ["Legend chat prefix", "15 /sethome locations", "Keep inventory on death"]
  },
  {
    id: "deadliest",
    name: "Deadliest",
    price: 599,
    perks: ["Titan chat prefix", "Unlimited /sethome", "/heal command"]
  },
  {
    id: "AURA",
    name: "aura",
    price: 899,
    perks: ["Immortal chat prefix", "/repair all command", "Custom join message"]
  },
  {
    id: "crimson",
    name: "CRIMSON",
    price: 999,
    featured: true,
    perks: ["Everything in lower ranks", "Global /fly", "/nick command", "Dedicated Discord role"]
  }
];

const COIN_PACKS = [
  { id: "pouch",    name: "Pouch of Coins",    price: 200,  amount: "5,000 coins" },
  { id: "sack",     name: "Sack of Coins",     price: 400,  amount: "30,000 coins" },
  { id: "chest",    name: "Chest of Coins",    price: 800, amount: "75,000 coins" },
  { id: "crate",    name: "Crate of Coins",    price: 1200, amount: "175,000 coins" },
  { id: "hoard",    name: "Hoard of Coins",    price: 1300, amount: "350,000 coins" },
];
