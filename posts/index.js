const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { randomBytes } = require("crypto");
const axios = require("axios");

const app = express();
const posts = {};

app.use(bodyParser.json());
app.use(cors());

app.post("/posts/create", async (req, res) => {
  const { title } = req.body;
  const id = randomBytes(4).toString("hex");
  posts[id] = { id, title };

  await axios.post("http://event-bus-srv:4002/events", {
    type: "PostCreated",
    data: { id, title },
  });
  res.status(201).json({ id, title });
});

app.post("/events", (req, res) => {
  const { type, data } = req.body;
  console.log("Received Event:", type);
  res.send({ status: "OK" });
});

app.listen(4004, () => {
  console.log("POST server is running on port 4004");
});
