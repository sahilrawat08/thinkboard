// src/server.js
import express from "express";
import notesRoutes from "./Routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

const app = express();

//dotenv
dotenv.config()

const PORT = process.env.PORT || 5001
connectDB();
// Middleware for JSON body parsing
app.use(express.json());

// Routes
app.use("/api/notes", notesRoutes);

app.listen(PORT, () => {
  console.log("Server running on",PORT);
});

//. mongodb+srv://rawatsahil1508:Fr7fynkYkS1JXRoX@cluster0.0byojrq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0