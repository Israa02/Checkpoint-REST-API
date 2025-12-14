const mongoose = require("mongoose");

// Définir le schema d'un utilisateur
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Exporter le modèle User pour l'utiliser dans server.js
module.exports = mongoose.model("User", userSchema);
