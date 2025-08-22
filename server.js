// server.js
import express from "express";
import pkg from "body-parser";
import beamsRoutes from "./routes/beams.js";

const { json } = pkg;

const app = express();

// Middleware
app.use(json());

// Routes
app.use("/", beamsRoutes);

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
