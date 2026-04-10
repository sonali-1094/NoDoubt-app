require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const dns = require("dns");
const mongoose = require("mongoose");
const { WebSocketServer } = require("ws");
const postRoutes = require("./routes/posts");
const { setupWebSocket } = require("./websocket");
const { fetchAndSavePosts } = require("./controllers/postController");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "NoDoubt API is running 🚀" });
});

app.use("/api/posts", postRoutes);

const wss = new WebSocketServer({ server });
setupWebSocket(wss);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (typeof MONGO_URI === "string" && MONGO_URI.startsWith("mongodb+srv://")) {
  // Work around local resolver issues where Node cannot resolve Atlas SRV records.
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const getMongoHelpMessage = (err) => {
  const text = `${err?.message || ""} ${err?.code || ""}`.toLowerCase();

  if (text.includes("querysrv") || text.includes("econnrefused") || text.includes("enotfound")) {
    return [
      "Atlas SRV lookup failed from Node.",
      "Try switching DNS to 8.8.8.8 or 1.1.1.1, disabling VPN/proxy,",
      "or using the non-SRV MongoDB Atlas connection string temporarily.",
    ].join(" ");
  }

  if (text.includes("authentication failed")) {
    return "MongoDB authentication failed. Verify the Atlas username, password, and database access settings.";
  }

  return "Check your MongoDB connection string and network access settings, then restart the backend.";
};

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB connected");
    await fetchAndSavePosts();
    server.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB error:", err.message);
    console.error("ℹ️ Help:", getMongoHelpMessage(err));
    process.exit(1);
  });
