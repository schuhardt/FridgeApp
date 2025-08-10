
// Simple mock API for UPC lookup, recipes, and nutrients (dev only)
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.MOCK_API_PORT || 5174;

const products = {
  '0123456789012': { name: 'Greek yogurt', brand: 'Acme', category: 'Dairy', unit: 'cup' },
  '0001112223334': { name: 'Chicken breast', brand: 'Acme', category: 'Meat', unit: 'pcs' },
  '04963406': { name: 'Banana', category: 'Produce', unit: 'pcs' },
};

const nutrients = {
  'Greek yogurt': { calories: 59, protein_g: 10, carbs_g: 3.6, fat_g: 0.4, calcium_mg: 110 },
  'Chicken breast': { calories: 165, protein_g: 31, carbs_g: 0, fat_g: 3.6 },
  Banana: { calories: 89, protein_g: 1.1, carbs_g: 23, fat_g: 0.3, fiber_g: 2.6, potassium_mg: 358 },
};

const recipes = [
  {
    id: 'r1',
    title: 'Chicken & Broccoli Stir-Fry',
    ingredients: [
      { name: 'Chicken breast', qty: 2, unit: 'pcs' },
      { name: 'Broccoli', qty: 1, unit: 'head' },
      { name: 'Soy sauce', qty: 2, unit: 'tbsp' },
    ],
    steps: ['Slice chicken', 'Stir-fry with broccoli', 'Add soy sauce'],
    nutrition: { calories: 420, protein_g: 45, carbs_g: 18, fat_g: 18, fiber_g: 5, iron_mg: 2 },
  },
  {
    id: 'r2',
    title: 'Banana Yogurt Parfait',
    ingredients: [
      { name: 'Banana', qty: 1, unit: 'pcs' },
      { name: 'Greek yogurt', qty: 1, unit: 'cup' },
      { name: 'Honey', qty: 1, unit: 'tbsp' },
    ],
    steps: ['Layer yogurt and banana', 'Drizzle honey'],
    nutrition: { calories: 230, protein_g: 12, carbs_g: 38, fat_g: 2, fiber_g: 3, calcium_mg: 120 },
  },
];

app.get('/health', (_req, res) => res.json({ ok: true }));

app.get('/upc/:code', (req, res) => {
  const p = products[req.params.code];
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

app.get('/recipes', (_req, res) => res.json(recipes));

app.get('/nutrients/:name', (req, res) => {
  const key = decodeURIComponent(req.params.name);
  const n = nutrients[key];
  if (!n) return res.status(404).json({ error: 'No nutrient data' });
  res.json(n);
});

app.listen(PORT, () => console.log(`Mock API listening on ${PORT}`));
