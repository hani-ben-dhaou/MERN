// Gestion centralisée des erreurs : renvoie toujours un message clair au frontend.
const errorHandler = (err, req, res, next) => {
  console.error(`[Erreur] ${req.method} ${req.originalUrl} -`, err.message);

  if (err.name === "ValidationError") {
    const firstError = Object.values(err.errors)[0];
    return res.status(400).json({ message: firstError?.message || "Données invalides" });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Identifiant invalide" });
  }

  if (err.code === 11000) {
    return res.status(400).json({ message: "Cette valeur existe déjà" });
  }

  res.status(err.status || 500).json({
    message: err.message || "Erreur interne du serveur",
  });
};

module.exports = errorHandler;
