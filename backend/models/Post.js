const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  externalId: { type: Number, unique: true },
  userId: Number,
  title: String,
  body: String,
});

module.exports = mongoose.model("Post", postSchema);
