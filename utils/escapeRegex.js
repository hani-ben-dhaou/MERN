// Échappe les caractères spéciaux d'une chaîne pour l'utiliser dans une RegExp.
const escapeRegex = (value = "") => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

module.exports = escapeRegex;
