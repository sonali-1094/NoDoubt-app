const axios = require("axios");
const Post = require("../models/Post");

const fetchAndSavePosts = async () => {
  try {
    const count = await Post.countDocuments();
    if (count > 0) {
      console.log(`📦 ${count} posts already in DB, skipping fetch.`);
      return;
    }
    console.log("🌐 Fetching from JSONPlaceholder...");
    const { data } = await axios.get("https://jsonplaceholder.typicode.com/posts");
    const docs = data.map((p) => ({
      externalId: p.id,
      userId: p.userId,
      title: p.title,
      body: p.body,
    }));
    await Post.insertMany(docs, { ordered: false });
    console.log(`✅ Saved ${docs.length} posts to MongoDB`);
  } catch (err) {
    console.error("Fetch/save error:", err.message);
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ externalId: 1 });
    res.json({ success: true, count: posts.length, data: posts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findOne({ externalId: Number(req.params.id) });
    if (!post) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: post });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const triggerFetch = async (req, res) => {
  try {
    await Post.deleteMany({});
    await fetchAndSavePosts();
    const count = await Post.countDocuments();
    res.json({ success: true, message: `Fetched and saved ${count} posts` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { fetchAndSavePosts, getAllPosts, getPostById, triggerFetch };
