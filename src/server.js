// ========================================
// EXPRESS SERVER SETUP - MAIN ENTRY POINT
// ========================================
const express = require("express"); // Web framework
const cors = require("cors"); // Cross-origin resource sharing
const productRoutes = require("./routes/productsRoutes"); // Product API routes

// ========================================
// APP INITIALIZATION & MIDDLEWARE
// ========================================
const app = express();

// REQUIRED: Enable CORS for frontend-backend communication
app.use(cors());

// REQUIRED: Parse JSON request bodies
app.use(express.json());

// ========================================
// ROUTE MOUNTING
// ========================================
app.use("/products", productRoutes); // All product endpoints at /products/*

const PORT = 3000; // Development server port

// ========================================
// SERVER START
// ========================================
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
