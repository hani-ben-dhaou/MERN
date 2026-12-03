const mongoose = require("mongoose");

const db_connect = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes("<user>") || uri.includes("xxxxx")) {
    console.error(
      "\n[MongoDB] URI manquante ou non configurée.\n" +
        "1. Copie `.env.example` vers `.env`\n" +
        "2. Crée un cluster gratuit sur https://cloud.mongodb.com\n" +
        "3. Colle ta chaîne de connexion dans MONGODB_URI (base : magasin)\n" +
        "4. Redémarre le serveur.\n"
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log(`[MongoDB] Connecté à la base "${mongoose.connection.name}"`);
  } catch (error) {
    console.error("[MongoDB] Erreur de connexion :", error.message);
    process.exit(1);
  }
};

module.exports = db_connect;
