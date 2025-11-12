const express = require("express");

const bodyParser = require("body-parser");
const cors = require("cors");
const { randomBytes } = require("crypto");
const axios = require("axios");

const app = express();

app.use(bodyParser.json());
app.use(cors());

const commentsByPost = {};

app.get("/posts/:id/comments", (req, res) => {
  res.status(200).send(comments);
});

app.post("/posts/:id/comments", (req, res) => {
  const postId = req.params.id;
  const { content } = req.body;
  const id = randomBytes(4).toString("hex");
  const comments = commentsByPost[postId] || [];
  const status = "pending";
  comments.push({ id, content, status });
  commentsByPost[postId] = comments;
  axios.post("http://event-bus-srv:4002/events", {
    type: "CommentCreated",
    data: { id, content, postId, status },
  });
  res.status(201).json(comments);
});

app.post("/events", async (req, res) => {
  const { type, data } = req.body;
  console.log("event received", type);
  if (type === "CommentModerated") {
    const { id, content, postId, status } = data;
    const comments = commentsByPost[postId];
    const comment = comments.find((comment) => comment.id === id);
    comment.status = status;
    await axios.post("http://event-bus-srv:4002/events", {
      type: "CommentUpdated",
      data: {
        postId,
        ...comment,
      },
    });
  }
  res.send({ status: "OK" });
});

app.listen(4001, () => {
  console.log("comments is running on port 4001");
});
