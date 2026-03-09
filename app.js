// app.js
// Run: npm i express
// Then: node app.js
// Open: http://localhost:3000

const express = require("express");
const app = express();
const PORT = 3000;

/* -----------------------------
   Data for routes
------------------------------ */
const collectibles = [
  { name: "shiny ball", price: 5.95 },
  { name: "autographed picture of a dog", price: 10 },
  { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 },
];

const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" },
];

/* -----------------------------
   1) Greetings
   /greetings/:username
------------------------------ */
app.get("/greetings/:username", (req, res) => {
  const { username } = req.params;

  // Optional: vary the message a bit
  const messages = [
    `Hello there, ${username}!`,
    `What a delight it is to see you once more, ${username}.`,
    `Hey ${username}! Welcome back!`,
  ];
  const msg = messages[Math.floor(Math.random() * messages.length)];

  res.send(msg);
});

/* -----------------------------
   2) Roll the Dice
   /roll/:number
------------------------------ */
app.get("/roll/:number", (req, res) => {
  const raw = req.params.number;
  const max = Number(raw);

  if (!Number.isFinite(max)) {
    return res.send("You must specify a number.");
  }

  // Random whole number between 0 and max (inclusive)
  const rolled = Math.floor(Math.random() * (max + 1));
  res.send(`You rolled a ${rolled}.`);
});

/* -----------------------------
   3) Collectibles by index
   /collectibles/:index
------------------------------ */
app.get("/collectibles/:index", (req, res) => {
  const idx = Number(req.params.index);

  if (!Number.isInteger(idx)) {
    return res.send("This item is not yet in stock. Check back soon!");
  }

  const item = collectibles[idx];

  if (!item) {
    return res.send("This item is not yet in stock. Check back soon!");
  }

  res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`);
});

/* -----------------------------
   4) Shoes filter by query params
   /shoes?min-price=&max-price=&type=
------------------------------ */
app.get("/shoes", (req, res) => {
  const minPriceRaw = req.query["min-price"];
  const maxPriceRaw = req.query["max-price"];
  const typeRaw = req.query.type;

  const minPrice = minPriceRaw !== undefined ? Number(minPriceRaw) : null;
  const maxPrice = maxPriceRaw !== undefined ? Number(maxPriceRaw) : null;
  const type = typeRaw ? String(typeRaw).toLowerCase() : null;

  let results = shoes.slice();

  if (minPriceRaw !== undefined && !Number.isFinite(minPrice)) {
    return res.send('Query "min-price" must be a number.');
  }
  if (maxPriceRaw !== undefined && !Number.isFinite(maxPrice)) {
    return res.send('Query "max-price" must be a number.');
  }

  if (minPrice !== null) {
    results = results.filter((s) => s.price >= minPrice);
  }

  if (maxPrice !== null) {
    results = results.filter((s) => s.price <= maxPrice);
  }

  if (type) {
    results = results.filter((s) => s.type.toLowerCase() === type);
  }

  // Response as readable text (simple for labs)
  // If you prefer JSON, replace with: res.json(results);
  const lines = results.map((s) => `${s.name} - $${s.price} (${s.type})`);
  res.send(lines.length ? lines.join("<br>") : "No shoes match your filters.");
});

/* -----------------------------
   Home route (optional)
------------------------------ */
app.get("/", (req, res) => {
  res.send(`
    <h2>Express Routes Lab</h2>
    <ul>
      <li>/greetings/:username (ex: <a href="/greetings/Christy">/greetings/Christy</a>)</li>
      <li>/roll/:number (ex: <a href="/roll/20">/roll/20</a> or <a href="/roll/potato">/roll/potato</a>)</li>
      <li>/collectibles/:index (ex: <a href="/collectibles/0">/collectibles/0</a> or <a href="/collectibles/99">/collectibles/99</a>)</li>
      <li>/shoes (ex: <a href="/shoes">/shoes</a>)</li>
      <li>/shoes?min-price=50&max-price=500&type=sneaker (ex: <a href="/shoes?min-price=50&max-price=500&type=sneaker">filtered shoes</a>)</li>
    </ul>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});