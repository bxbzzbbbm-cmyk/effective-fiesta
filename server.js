const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Predefined RAM configurations (MB)
const RAM_PROFILES = [
  { totalMB: 1024, usedMB: 512 },
  { totalMB: 2048, usedMB: 1024 },
  { totalMB: 4096, usedMB: 1536 }
];

app.get("/api/get-ram", (req, res) => {
  const id = Number(req.query.id ?? 0);

  const profile = RAM_PROFILES[id] || RAM_PROFILES[0];

  res.json({
    status: "success",
    totalMB: profile.totalMB,
    usedMB: profile.usedMB,
    freeMB: profile.totalMB - profile.usedMB
  });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
