const express = require("express");
const Product = require("../models/product");
const Category = require("../models/category");
const Supplier = require("../models/supplier");
const escapeRegex = require("../utils/escapeRegex");

const productRouter = express.Router();

const POPULATE = [
  { path: "category", select: "name" },
  { path: "supplier", select: "name" },
];

const SORTS = {
  recent: { createdAt: -1 },
  price_asc: { price: 1 },
  price_desc: { price: -1 },
  name_asc: { name: 1 },
  quantity_asc: { quantity: 1 },
};

// Nettoie le corps de la requête : on n'accepte que les champs du modèle.
const pickProductData = (body) => {
  const data = {};
  const fields = ["name", "description", "price", "quantity", "category", "supplier", "image"];

  fields.forEach((field) => {
    if (body[field] !== undefined) {
      data[field] = body[field] === "" && (field === "category" || field === "supplier")
        ? null
        : body[field];
    }
  });

  return data;
};

const checkRelations = async (data) => {
  if (data.category) {
    const category = await Category.findById(data.category);
    if (!category) {
      const error = new Error("La catégorie sélectionnée n'existe pas");
      error.status = 400;
      throw error;
    }
  }

  if (data.supplier) {
    const supplier = await Supplier.findById(data.supplier);
    if (!supplier) {
      const error = new Error("Le fournisseur sélectionné n'existe pas");
      error.status = 400;
      throw error;
    }
  }
};

// GET /product?search=&category=&supplier=&sort=
productRouter.get("/", async (req, res) => {
  const { search, category, supplier, sort } = req.query;
  const filter = {};

  if (search?.trim()) {
    filter.name = { $regex: escapeRegex(search.trim()), $options: "i" };
  }
  if (category) {
    filter.category = category;
  }
  if (supplier) {
    filter.supplier = supplier;
  }

  const products = await Product.find(filter)
    .populate(POPULATE)
    .sort(SORTS[sort] || SORTS.recent);

  res.json({ products, message: "Liste des produits" });
});

// GET /product/:id
productRouter.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id).populate(POPULATE);

  if (!product) {
    return res.status(404).json({ message: "Produit introuvable" });
  }

  res.json({ product, message: "Produit trouvé" });
});

// POST /product
productRouter.post("/", async (req, res) => {
  const data = pickProductData(req.body);

  if (!data.name?.trim()) {
    return res.status(400).json({ message: "Le nom du produit est obligatoire" });
  }
  if (data.price === undefined || data.price === "" || Number.isNaN(Number(data.price))) {
    return res.status(400).json({ message: "Le prix est obligatoire et doit être un nombre" });
  }

  await checkRelations(data);

  const product = await Product.create(data);
  await product.populate(POPULATE);

  res.status(201).json({ product, message: "Produit ajouté avec succès" });
});

// PUT /product/:id
productRouter.put("/:id", async (req, res) => {
  const data = pickProductData(req.body);

  if (data.name !== undefined && !data.name?.trim()) {
    return res.status(400).json({ message: "Le nom du produit ne peut pas être vide" });
  }
  if (data.price !== undefined && (data.price === "" || Number.isNaN(Number(data.price)))) {
    return res.status(400).json({ message: "Le prix doit être un nombre valide" });
  }

  await checkRelations(data);

  const product = await Product.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  }).populate(POPULATE);

  if (!product) {
    return res.status(404).json({ message: "Produit introuvable" });
  }

  res.json({ product, message: "Produit modifié avec succès" });
});

// DELETE /product/:id
productRouter.delete("/:id", async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Produit introuvable" });
  }

  res.json({ message: "Produit supprimé avec succès" });
});

module.exports = productRouter;
