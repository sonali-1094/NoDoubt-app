const express = require("express");
const router = express.Router();
const { getAllPosts, getPostById, triggerFetch } = require("../controllers/postController");

router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.post("/fetch", triggerFetch);

module.exports = router;
