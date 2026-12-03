const express = require("express");
const Supplier = require("../models/supplier");
const Product = require("../models/product");
const escapeRegex = require("../utils/escapeRegex");

const supplierRouter = express.Router();

// GET /supplier (avec le nombre de produits par fournisseur)
supplierRouter.get("/", async (req, res) => {
  const suppliers = await Supplier.find().sort({ name: 1 }).lean();

  const counts = await Product.aggregate([
    { $match: { supplier: { $ne: null } } },
    { $group: { _id: "$supplier", count: { $sum: 1 } } },
  ]);
  const countBySupplier = new Map(counts.map((item) => [String(item._id), item.count]));

  res.json({
    suppliers: suppliers.map((supplier) => ({
      ...supplier,
      productCount: countBySupplier.get(String(supplier._id)) || 0,
    })),
    message: "Liste des fournisseurs",
  });
});

// POST /supplier
supplierRouter.post("/", async (req, res) => {
  const name = req.body.name?.trim();

  if (!name) {
    return res.status(400).json({ message: "Le nom du fournisseur est obligatoire" });
  }

  const existing = await Supplier.findOne({ name: new RegExp(`^${escapeRegex(name)}$`, "i") });
  if (existing) {
    return res.status(400).json({ message: "Ce fournisseur existe déjà" });
  }

  const supplier = await Supplier.create({
    name,
    email: req.body.email?.trim().toLowerCase() || "",
    phone: req.body.phone?.trim() || "",
    address: req.body.address?.trim() || "",
  });

  res.status(201).json({ supplier, message: "Fournisseur ajouté avec succès" });
});

// PUT /supplier/:id
supplierRouter.put("/:id", async (req, res) => {
  const name = req.body.name?.trim();

  if (!name) {
    return res.status(400).json({ message: "Le nom du fournisseur est obligatoire" });
  }

  const existing = await Supplier.findOne({
    _id: { $ne: req.params.id },
    name: new RegExp(`^${escapeRegex(name)}$`, "i"),
  });
  if (existing) {
    return res.status(400).json({ message: "Un autre fournisseur porte déjà ce nom" });
  }

  const supplier = await Supplier.findByIdAndUpdate(
    req.params.id,
    {
      name,
      email: req.body.email?.trim().toLowerCase() || "",
      phone: req.body.phone?.trim() || "",
      address: req.body.address?.trim() || "",
    },
    { new: true, runValidators: true }
  );

  if (!supplier) {
    return res.status(404).json({ message: "Fournisseur introuvable" });
  }

  res.json({ supplier, message: "Fournisseur modifié avec succès" });
});

// DELETE /supplier/:id
supplierRouter.delete("/:id", async (req, res) => {
  const productCount = await Product.countDocuments({ supplier: req.params.id });
  if (productCount > 0) {
    return res.status(400).json({
      message: `Impossible de supprimer : ${productCount} produit(s) utilisent ce fournisseur`,
    });
  }

  const supplier = await Supplier.findByIdAndDelete(req.params.id);
  if (!supplier) {
    return res.status(404).json({ message: "Fournisseur introuvable" });
  }

  res.json({ message: "Fournisseur supprimé avec succès" });
});

module.exports = supplierRouter;
