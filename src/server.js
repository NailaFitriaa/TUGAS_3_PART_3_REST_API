import express from "express";
import dotenv from "dotenv";
import sepatuRoutes from "./routes/sepatu.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 2500;

app.use(express.json());

app.use("/sepatu", sepatuRoutes);

app.get("/", (req, res) => {
  res.send("WELCOME Sepatu jalan 🚀");
});

app.listen(port, () => {
  console.log(`Server jalan di port ${port}`);
});