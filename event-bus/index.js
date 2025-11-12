const express = require("express");

const bodyParser = require("body-parser");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());
app.use(cors());

const events = [];

app.post("/events", (req, res) => {
  const event = req.body;
  events.push(event);
  console.log("event pushed", event);

  axios
    .post("http://posts-clusterip-srv:4004/events", event)
    .catch((err) => console.log(err.message));
  axios
    .post("http://comments-srv:4001/events", event)
    .catch((err) => console.log(err.message));
  axios
    .post("http://moderation-srv:4003/events", event)
    .catch((err) => console.log(err.message));
  axios
    .post("http://query-srv:4005/events", event)
    .catch((err) => console.log(err.message));

  res.send({ status: "OK" });
});

app.get("/events", (req, res) => {
  console.log("events list requested");
  res.send(events);
});

app.listen(4002, async () => {
  console.log("Event Bus listening on port 4002");
});
