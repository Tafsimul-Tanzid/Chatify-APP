import express from "express";
import dotenv from "dotenv";
import messageRoutes from "./routes/message/message.route.js";
import authRoutes from "./routes/auth/auth.route.js";
import { connectDB } from "./lib/db.js";

const app = express();

dotenv.config();
app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/messages", messageRoutes);

// Connect to MongoDB, then start the server
connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(
      `Server is running on port http://localhost:${process.env.PORT}/api/v1`
    );
  });
});
