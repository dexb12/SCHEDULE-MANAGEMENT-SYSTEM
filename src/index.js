import "../src/config/db.js";
import express from "express";
import dotenv from "dotenv";
import nurseRoutes from "./routes/nurseRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use("/nurses", nurseRoutes);

app.get("/api", (req, res) => {
  res.send("Schedule API is running...");
});

app.listen(PORT, () => console.log("Server is running on port", PORT));
