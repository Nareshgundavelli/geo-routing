const express = require("express");
const path = require("path");

const app = express();

const buildPath = "/home/ubuntu/geo-birthday-app/backend/backend/build";

app.use(express.json());

// 1️⃣ Serve static files with absolute path
app.use("/static", express.static(path.join(buildPath, "static")));
app.use(express.static(buildPath));

// 2️⃣ Login API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "naresh" && password === "1234") {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

// 3️⃣ Geo redirect
app.get("/", (req, res) => {
  const country = req.headers["cf-ipcountry"];

  if (country === "US") {
    return res.redirect("/us");
  }

  return res.redirect("/in");
});

// 4️⃣ Region routes
app.get("/in", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

app.get("/us", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

app.listen(80, "0.0.0.0", () => {
  console.log("Server running on port 80");
});
