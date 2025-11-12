const express = require("express");

const bodyParser = require("body-parser");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());
app.use(cors());

app.post("/events", (req, res) => {
  const { type, data } = req.body;
  console.log("event received", type);
  if (type === "CommentCreated") {
    const { id, content, postId, status } = data;
    const updatedStatus = content.includes("vulgar") ? "rejected" : "approved";

    // Emit CommentModerated event
    axios.post("http://comments-srv:4001/events", {
      type: "CommentModerated",
      data: { id, content, postId, status: updatedStatus },
    });
  }
  res.send({ status: "OK" });
});

app.listen(4003, () => {
  console.log("Moderation Service listening on port 4003");
});
