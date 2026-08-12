import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import bookingRouter from "./router/bookingRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", bookingRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Manzil topilmadi (404 Not Found)",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda muvaffaqiyatli ishga tushdi!`);
});
