const express = require("express");
const Category = require("../models/category");
const Product = require("../models/product");
const escapeRegex = require("../utils/escapeRegex");

const categoryRouter = express.Router();

// GET /category (avec le nombre de produits par catégorie)
categoryRouter.get("/", async (req, res) => {
  const categories = await Category.find().sort({ name: 1 }).lean();

  const counts = await Product.aggregate([
    { $match: { category: { $ne: null } } },
    { $group: { _id: "$category", count: { $sum: 1 } } },
  ]);
  const countByCategory = new Map(counts.map((item) => [String(item._id), item.count]));

  res.json({
    categories: categories.map((category) => ({
      ...category,
      productCount: countByCategory.get(String(category._id)) || 0,
    })),
    message: "Liste des catégories",
  });
});

// POST /category
categoryRouter.post("/", async (req, res) => {
  const name = req.body.name?.trim();
  const description = req.body.description?.trim() || "";

  if (!name) {
    return res.status(400).json({ message: "Le nom de la catégorie est obligatoire" });
  }

  const existing = await Category.findOne({ name: new RegExp(`^${escapeRegex(name)}$`, "i") });
  if (existing) {
    return res.status(400).json({ message: "Cette catégorie existe déjà" });
  }

  const category = await Category.create({ name, description });
  res.status(201).json({ category, message: "Catégorie ajoutée avec succès" });
});

// PUT /category/:id
categoryRouter.put("/:id", async (req, res) => {
  const name = req.body.name?.trim();
  const description = req.body.description?.trim() || "";

  if (!name) {
    return res.status(400).json({ message: "Le nom de la catégorie est obligatoire" });
  }

  const existing = await Category.findOne({
    _id: { $ne: req.params.id },
    name: new RegExp(`^${escapeRegex(name)}$`, "i"),
  });
  if (existing) {
    return res.status(400).json({ message: "Une autre catégorie porte déjà ce nom" });
  }

  const category = await Category.findByIdAndUpdate(
    req.params.id,
    { name, description },
    { new: true, runValidators: true }
  );

  if (!category) {
    return res.status(404).json({ message: "Catégorie introuvable" });
  }

  res.json({ category, message: "Catégorie modifiée avec succès" });
});

// DELETE /category/:id
categoryRouter.delete("/:id", async (req, res) => {
  const productCount = await Product.countDocuments({ category: req.params.id });
  if (productCount > 0) {
    return res.status(400).json({
      message: `Impossible de supprimer : ${productCount} produit(s) utilisent cette catégorie`,
    });
  }

  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) {
    return res.status(404).json({ message: "Catégorie introuvable" });
  }

  res.json({ message: "Catégorie supprimée avec succès" });
});

module.exports = categoryRouter;
