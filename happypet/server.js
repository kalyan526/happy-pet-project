const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const products = [
  {
    id: "food-1",
    name: "Premium Chicken & Rice Dog Food",
    category: "food",
    for: "dog",
    emoji: "🍗",
    price: 899,
    weight: "5 kg",
    tag: "Best seller",
    description: "Rich in protein for strong muscles and shiny coat.",
  },
  {
    id: "food-2",
    name: "Indoor Hairball Control Cat Food",
    category: "food",
    for: "cat",
    emoji: "🧆",
    price: 749,
    weight: "3 kg",
    tag: "Vet recommended",
    description: "Helps reduce hairballs and supports digestion.",
  },
  {
    id: "food-3",
    name: "Grain-Free Salmon Dry Food",
    category: "food",
    for: "dog",
    emoji: "🐟",
    price: 1199,
    weight: "4 kg",
    tag: "Sensitive tummy",
    description: "Grain-free formula for dogs with allergies.",
  },
  {
    id: "clothes-1",
    name: "Cozy Winter Hoodie",
    category: "clothes",
    for: "dog",
    emoji: "🧥",
    price: 599,
    weight: "Size M",
    tag: "New",
    description: "Soft fleece hoodie to keep your dog warm.",
  },
  {
    id: "clothes-2",
    name: "Cute Bow Collar Dress",
    category: "clothes",
    for: "cat",
    emoji: "🎀",
    price: 499,
    weight: "Size S",
    tag: "Trending",
    description: "Lightweight dress for stylish cat photos.",
  },
  {
    id: "medicine-1",
    name: "Tick & Flea Control Drops",
    category: "medicine",
    for: "dog",
    emoji: "💧",
    price: 699,
    weight: "3 pipettes",
    tag: "Vet approved",
    description: "Protects from ticks and fleas for 30 days.",
  },
  {
    id: "medicine-2",
    name: "Deworming Tablets",
    category: "medicine",
    for: "cat",
    emoji: "💊",
    price: 349,
    weight: "Pack of 4",
    tag: "Essential",
    description: "Broad spectrum dewormer for adult cats.",
  },
  {
    id: "toys-1",
    name: "Interactive Tug Rope",
    category: "toys",
    for: "dog",
    emoji: "🪢",
    price: 299,
    weight: "Medium",
    tag: "Durable",
    description: "Strong rope toy for active playtime.",
  },
  {
    id: "toys-2",
    name: "Feather Wand Toy",
    category: "toys",
    for: "cat",
    emoji: "🪶",
    price: 249,
    weight: "Standard",
    tag: "Must have",
    description: "Keeps indoor cats engaged and active.",
  },
  {
    id: "accessories-1",
    name: "Adjustable Harness & Leash Set",
    category: "accessories",
    for: "dog",
    emoji: "⛓️",
    price: 799,
    weight: "Size L",
    tag: "Comfort fit",
    description: "No-pull harness with padded straps.",
  },
  {
    id: "accessories-2",
    name: "Ceramic Food & Water Bowls",
    category: "accessories",
    for: "cat",
    emoji: "🥣",
    price: 549,
    weight: "Set of 2",
    tag: "Easy clean",
    description: "Non-slip base with modern design.",
  },
];

app.use(express.json());

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.use(express.static(path.join(__dirname)));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`HappyPet server is running on http://localhost:${PORT}`);
});

