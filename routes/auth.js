const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/user");

const authRouter = express.Router();

// POST /auth/register
// Le tout premier compte créé devient administrateur, les suivants sont simples utilisateurs.
authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ message: "Le nom, l'email et le mot de passe sont obligatoires" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Le mot de passe doit contenir au moins 6 caractères" });
  }

  const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
  if (existingUser) {
    return res.status(400).json({ message: "Un compte existe déjà avec cet email" });
  }

  const userCount = await User.countDocuments();

  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password: await bcrypt.hash(password, 10),
    isAdmin: userCount === 0,
  });

  res.status(201).json({
    user,
    message: "Compte créé avec succès",
  });
});

// POST /auth/login
authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email?.trim() || !password) {
    return res.status(400).json({ message: "L'email et le mot de passe sont obligatoires" });
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user) {
    return res.status(401).json({ message: "Email ou mot de passe incorrect" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Email ou mot de passe incorrect" });
  }

  res.json({
    user,
    message: "Connexion réussie",
  });
});

module.exports = authRouter;
