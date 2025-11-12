const express = require("express");

const bodyParser = require("body-parser");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());
app.use(cors());

const posts = {};

app.get("/posts", (req, res) => {
  res.status(200).send(posts);
});

const handleEvents = (type, data) => {
  if (type === "PostCreated") {
    const { id, title } = data;
    posts[id] = { id, title, comments: [] };
  } else if (type === "CommentCreated") {
    const { id, content, postId, status } = data;
    const post = posts[postId];
    if (post) {
      post.comments.push({ id, content, status });
    }
  } else if (type === "CommentUpdated") {
    const { id, content, postId, status } = data;
    const post = posts[postId];
    if (post) {
      const comment = post.comments.find((comment) => comment.id === id);
      if (comment) {
        comment.status = status;
        comment.content = content;
      }
    }
  }
};

app.post("/events", (req, res) => {
  const { type, data } = req.body;
  console.log("Query Post: Received Event:", type);
  handleEvents(type, data);
  console.log("Current Posts:", posts);
  res.send({ status: "OK" });
});

app.listen(4005, async () => {
  try {
    const res = await axios.get("http://event-bus-srv:4002/events");
    for (let event of res.data) {
      console.log("Processing event", event.type);
      handleEvents(event);
    }
  } catch (error) {
    console.log(error.message);
  }
  console.log("Event Bus listening on port 4005");
});
