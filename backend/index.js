import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import protectedRoutes from "./routes/protected.js";
import profileRoutes from "./routes/profile.js";
import dashboardRoutes from "./routes/dashboard.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/user", protectedRoutes);
app.use("/profile",profileRoutes ); 
app.use("/dashboard", dashboardRoutes); 

app.listen(process.env.PORT, () => console.log(`🚀 Server running on port ${process.env.PORT}`));
