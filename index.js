////
const express = require("express");
const cors = require("cors");

const app = express();

//  Middleware
app.use(cors({ optionsSuccessStatus: 200 })); // FCC CORS
app.use(express.json());

// Logger (just for showing professional touch)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Home route
app.get("/", (req, res) => {
  res.send(`
    <h2>Request Header Parser Microservice</h2>
    <p>Use <code>/api/whoami</code> to get your IP, language and software details.</p>
  `);
});

//  API route
app.get("/api/whoami", (req, res) => {
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0] || req.socket.remoteAddress;

  res.json({
    ipaddress: ip,
    language: req.headers["accept-language"] || "Not available",
    software: req.headers["user-agent"] || "Not available",
  });
});

// ✅ Error handling
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
