// ========================================
// FILE-BASED PRODUCT CONTROLLER (JSON storage)
// ========================================
const express = require("express");
const fs = require("fs").promises;
const path = require("path");

// CRITICAL: Path to products.json file (JSON database)
const productPath = path.join(__dirname, "../../products.json");
const products = require(productPath); // Loads entire products array into memory

// ========================================
// GET All Products (Frontend: /getProducts)
// ========================================
const getProducts = (req, res) => {
  const { product } = req.query; // Query param (unused currently)
  res.json(products); // Returns entire products array
};
// ========================================
// CREATE Product (POST /createProduct)
// ========================================
const addProduct = async (req, res) => {
  try {
    const { productName, description, Stock } = req.body;

    // Generate sequential ID
    const newId =
      products.length > 0 ? products[products.length - 1].productId + 1 : 1;

    const newProduct = { productId: newId, productName, description, Stock };
    products.push(newProduct);

    // PERSIST TO FILE: Critical for data durability
    await fs.writeFile(productPath, JSON.stringify(products, null, 2));
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: "Failed to create product" });
  }
};

// ========================================
// GET Product By ID (GET /getProduct/:productId)
// ========================================
const getProductById = (req, res) => {
  const product = products.find(
    (product) => product.productId === parseInt(req.params.productId),
  );
  if (!product) return res.status(404).send("Product not found");
  res.json(product);
};

// ========================================
// UPDATE Product by ID (PUT /updateProduct/:productId)
// ========================================
const updateProductById = async (req, res) => {
  try {
    const id = parseInt(req.params.productId);
    const productIndex = products.findIndex((p) => p.productId === id);
    if (productIndex === -1) return res.status(404).send("Product not found");

    const { productName, description, Stock } = req.body;

    if (productName !== undefined)
      products[productIndex].productName = productName;
    if (description !== undefined)
      products[productIndex].description = description;
    if (Stock !== undefined) products[productIndex].Stock = Stock;

    await fs.writeFile(productPath, JSON.stringify(products, null, 2));
    res.json(products[productIndex]);
  } catch (error) {
    console.error("Update error:", error);
    res
      .status(500)
      .json({ error: "Failed to update product", details: error.message });
  }
};

// ========================================
// DELETE Product by ID (DELETE /deleteProduct/:productId)
// ========================================
const deleteProductById = async (req, res) => {
  try {
    const id = parseInt(req.params.productId);
    const productIndex = products.findIndex(
      (product) => product.productId === id,
    );

    if (productIndex === -1) {
      return res.status(404).json({ message: "Product not found" });
    }

    // CAPTURE DELETED PRODUCT INFO BEFORE REMOVAL
    const deletedProduct = products[productIndex];

    products.splice(productIndex, 1); // Remove from array

    // PERSIST TO FILE
    await fs.writeFile(productPath, JSON.stringify(products, null, 2));

    // SUCCESS MESSAGE WITH PRODUCT DETAILS
    res.status(200).json({
      message: `Product "${deletedProduct.productName}" (ID: ${deletedProduct.productId}) deleted successfully`,
      deletedId: deletedProduct.productId,
      deletedName: deletedProduct.productName,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete product" });
  }
};

// ========================================
// EXPORT ALL CRUD FUNCTIONS
// ========================================
module.exports = {
  getProducts,
  addProduct,
  getProductById,
  updateProductById,
  deleteProductById,
};
