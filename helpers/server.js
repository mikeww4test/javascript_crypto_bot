const express = require("express");
const path = require("path");
const http = require("http");
const cors = require("cors");

// SERVER CONFIG
const PORT = process.env.PORT || 5220;
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(cors({ credentials: true, origin: "*" }));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const server = http
  .createServer(app)
  .listen(PORT, () => console.log(`Listening on ${PORT}\n`));
