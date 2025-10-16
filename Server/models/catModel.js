const mongoose = require("mongoose");

const catSchema = new mongoose.Schema({
  name: String,
  image: String,
  score: Number,
  dateCreated: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Cat", catSchema, "Cats");
 