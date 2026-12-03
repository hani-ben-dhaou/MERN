require("dotenv").config({ quiet: true });

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/user");
const Category = require("./models/category");
const Supplier = require("./models/supplier");
const Product = require("./models/product");

const catalog = async () => {
  if ((await Product.countDocuments()) > 0) {
    console.log("[Seed] Des produits existent déjà : catalogue ignoré.");
    return;
  }

  const [boissons, epicerie, hygiene] = await Category.create([
    { name: "Boissons", description: "Eaux, sodas, jus et cafés" },
    { name: "Épicerie", description: "Produits alimentaires secs" },
    { name: "Hygiène", description: "Produits de soin et d'entretien" },
  ]);

  const [distriMaroc, atlasFoods, coopBio] = await Supplier.create([
    {
      name: "DistriMaroc",
      email: "contact@distrimaroc.ma",
      phone: "05 22 00 11 22",
      address: "Casablanca, Zone industrielle",
    },
    {
      name: "Atlas Foods",
      email: "ventes@atlasfoods.ma",
      phone: "05 37 00 33 44",
      address: "Rabat, Agdal",
    },
    {
      name: "Coop Bio",
      email: "hello@coopbio.ma",
      phone: "06 12 34 56 78",
      address: "Marrakech, Médina",
    },
  ]);

  await Product.create([
    {
      name: "Eau minérale 1,5 L",
      description: "Bouteille d'eau minérale naturelle de 1,5 litre.",
      price: 6,
      quantity: 40,
      category: boissons._id,
      supplier: distriMaroc._id,
      image: "/products/eau-minerale.jpg",
    },
    {
      name: "Jus d'orange 1 L",
      description: "Jus d'orange en bouteille, 1 litre.",
      price: 12,
      quantity: 3,
      category: boissons._id,
      supplier: atlasFoods._id,
      image: "/products/jus-orange.jpg",
    },
    {
      name: "Café Arabica 500 g",
      description: "Grains de café arabica torréfiés, 500 g.",
      price: 45,
      quantity: 0,
      category: boissons._id,
      supplier: coopBio._id,
      image: "/products/cafe-arabica.jpg",
    },
    {
      name: "Riz long grain 1 kg",
      description: "Riz long grain blanc de qualité supérieure, 1 kg.",
      price: 15,
      quantity: 25,
      category: epicerie._id,
      supplier: distriMaroc._id,
      image: "/products/riz-long-grain.jpg",
    },
    {
      name: "Huile d'olive 1 L",
      description: "Huile d'olive vierge extra, première pression à froid, 1 litre.",
      price: 70,
      quantity: 12,
      category: epicerie._id,
      supplier: coopBio._id,
      image: "/products/huile-olive.jpg",
    },
    {
      name: "Pâtes 500 g",
      description: "Pâtes alimentaires au blé dur, 500 g.",
      price: 9,
      quantity: 30,
      category: epicerie._id,
      supplier: atlasFoods._id,
      image: "/products/pates.jpg",
    },
    {
      name: "Savon de Marseille",
      description: "Savon de Marseille traditionnel à l'huile d'olive.",
      price: 18,
      quantity: 8,
      category: hygiene._id,
      supplier: atlasFoods._id,
      image: "/products/savon-marseille.jpg",
    },
    {
      name: "Dentifrice menthe",
      description: "Dentifrice à la menthe pour une haleine fraîche.",
      price: 22,
      quantity: 2,
      category: hygiene._id,
      supplier: distriMaroc._id,
      image: "/products/dentifrice-menthe.jpg",
    },
  ]);

  console.log("[Seed] Catalogue de démonstration inséré.");
};

const demoUsers = async () => {
  const users = [
    { name: "Admin GestiMag", email: "admin@magasin.ma", password: "admin123", isAdmin: true },
    { name: "Vendeur GestiMag", email: "vendeur@magasin.ma", password: "vendeur123", isAdmin: false },
  ];

  for (const user of users) {
    const exists = await User.findOne({ email: user.email });
    if (exists) {
      console.log(`[Seed] Le compte ${user.email} existe déjà.`);
      continue;
    }

    await User.create({
      ...user,
      password: await bcrypt.hash(user.password, 10),
    });
    console.log(`[Seed] Compte ${user.email} créé.`);
  }
};

const run = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes("<user>") || uri.includes("xxxxx")) {
    console.error("[Seed] Configure d'abord MONGODB_URI dans le fichier .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log(`[Seed] Connecté à la base "${mongoose.connection.name}"`);

    await catalog();
    await demoUsers();

    console.log("\n[Seed] Terminé.");
    console.log("  Admin   : admin@magasin.ma / admin123");
    console.log("  Vendeur : vendeur@magasin.ma / vendeur123\n");
  } finally {
    await mongoose.disconnect();
  }
};

run().catch((error) => {
  console.error("[Seed] Erreur :", error.message);
  process.exit(1);
});
