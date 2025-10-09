// src/server.js
import express from "express";
import notesRoutes from "./Routes/notesRoutes.js";
import connectDB  from "./config/db.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import rateLimiter from "./middleware/rateLimiter.js";

const app = express();

// Get directory name in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//dotenv - look for .env in parent directory (backend folder)
dotenv.config({ path: path.join(__dirname, '..', '.env') })

const PORT = process.env.PORT || 5001

connectDB();
// Middleware for JSON body parsing
app.use(express.json());
app.use(rateLimiter)

// Routes
app.use("/api/notes", notesRoutes);

app.listen(PORT, () => {
  console.log("Server running on",PORT);
});