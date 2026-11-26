const express = require("express");
const cors = require("cors");
const path = require("path");
const { exec } = require("child_process");   // ✅ keep this at the top

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, "..")));

// API Routes
const apiRoutes = require("./routes/api");
app.use("/api", apiRoutes);

// ✅ Place your /run route here, BEFORE app.listen
app.post("/run", (req, res) => {
  const code = req.body.code;
  const fs = require("fs");
  fs.writeFileSync("temp.c", code);

  exec("gcc temp.c -o temp && ./temp", (error, stdout, stderr) => {
    if (error) return res.json({ error: stderr });
    res.json({ output: stdout });
  });
});

// Start server (this must always be last)
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
