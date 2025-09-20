import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Load .env file
dotenv.config();

// Initialize app
const app = express();
app.use(express.json()); // parse JSON body
app.use(cors());         // allow frontend to connect later

app.use(cors({
  origin: "http://127.0.0.1:5173", // frontend URL
  methods: ["GET","POST","PUT","DELETE"],
  allowedHeaders: ["Content-Type","Authorization"]
}));



// Test route
app.get("/", (req, res) => {
  res.send("🚀 Backend is working!");
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error(err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


import itemRoutes from "./routes/itemRoutes.js";

app.use("/api/items", itemRoutes);


import authRoutes from "./routes/authRoutes.js";
app.use("/api/auth", authRoutes);



