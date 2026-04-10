const Post = require("./models/Post");

const setupWebSocket = (wss) => {
  wss.on("connection", (ws) => {
    console.log("🔌 WS client connected");

    ws.on("message", async (message) => {
      try {
        const { query } = JSON.parse(message.toString());
        if (typeof query !== "string") {
          ws.send(JSON.stringify({ error: "Invalid query" }));
          return;
        }
        const searchRegex = new RegExp(query.trim(), "i");
        const results = await Post.find({
          $or: [{ title: searchRegex }, { body: searchRegex }],
        }).sort({ externalId: 1 }).limit(20);

        ws.send(JSON.stringify({ query, count: results.length, data: results }));
      } catch (err) {
        ws.send(JSON.stringify({ error: "Search failed" }));
      }
    });

    ws.on("close", () => console.log("🔌 WS client disconnected"));
  });
};

module.exports = { setupWebSocket };
