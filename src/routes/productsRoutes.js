// ========================================
// PRODUCT API ROUTES - RESTful Endpoints
// ========================================
const express = require("express");
const router = express.Router();

// ========================================
// IMPORT CONTROLLERS & MIDDLEWARE
// ========================================
const {
  getProducts, // GET all products
  addProduct, // POST new product
  getProductById, // GET single product
  updateProductById, // PUT update product
  deleteProductById, // DELETE product
} = require("../Controller/productController");

const validateProducts = require("../middleware/validateProducts"); // Input validation

// ========================================
// CRUD ROUTES (matches frontend fetch)
// ========================================
router.get("/getProducts", getProducts); // ✅ Frontend: http://localhost:3000/products/getProducts
router.get("/getProduct/:productId", getProductById); // GET /products/getProduct/123
router.post("/addProduct", validateProducts, addProduct); // POST with validation
router.put("/updateProduct/:productId", validateProducts, updateProductById); // PUT /products/updateProduct/123
router.delete("/deleteProduct/:productId", deleteProductById); // DELETE /products/deleteProduct/123

// ========================================
// EXPORT ROUTER (mounted at /products in server.js)
// ========================================
module.exports = router;
