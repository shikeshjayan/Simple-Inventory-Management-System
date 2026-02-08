// ========================================
// REQUIRED FIELD VALIDATION MIDDLEWARE
// ========================================
const validateProducts = (req, res, next) => {
  if (!req.body || typeof req.body !== "object") {
    return res.status(400).json({ error: "Request body must be JSON" });
  }

  const { productName, description, Stock } = req.body;

  if (
    productName === undefined &&
    description === undefined &&
    Stock === undefined
  ) {
    return res
      .status(400)
      .json({ error: "At least one field must be provided" });
  }

  next();
};

module.exports = validateProducts; // Used in POST/PUT routes
