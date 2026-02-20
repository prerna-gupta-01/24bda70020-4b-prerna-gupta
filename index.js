import express from "express";
import cors from "cors";
import cardRoutes from "./routes/card.routes.js";

const app = express();

// ✅ ADD THIS LINE
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to Card API");
});

app.use("/cards", cardRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});