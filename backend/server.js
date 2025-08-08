import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/db/db.js";
import studentRoutes from "./src/routes/studentRoutes.js";
import paymentRoutes from "./src/routes/paymentRoutes.js";
import cors from "cors";

dotenv.config();
connectDB();

const app = express();
app.get("/", (req, res) => {
  res.send("Welcome to the Fees Tracker API");
});
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/students", studentRoutes);
app.use("/api/payments", paymentRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
