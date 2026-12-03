require("dotenv").config({ quiet: true });

const express = require("express");
const cors = require("cors");

const db_connect = require("./connect_db");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

db_connect();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API GestiMag — gestion de magasin", status: "ok" });
});

app.use("/auth", require("./routes/auth"));
app.use("/product", require("./routes/product"));
app.use("/category", require("./routes/category"));
app.use("/supplier", require("./routes/supplier"));

// 404
app.use((req, res) => {
  res.status(404).json({ message: "Route introuvable" });
});

// Gestion des erreurs (doit être déclaré en dernier)
app.use(errorHandler);

app.listen(PORT, (err) =>
  err ? console.log(err) : console.log(`[Serveur] En écoute sur http://localhost:${PORT}`)
);
