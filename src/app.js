// ========================================
// FETCH PRODUCTS FROM API
// ========================================
const getData = async () => {
  try {
    // Fetch products from local backend API
    const response = await fetch("http://localhost:3000/products/getProducts");
    if (!response.ok) throw new Error(`Response status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(error.message);
    return []; // Return empty array on error
  }
};

// ========================================
// DOM ELEMENTS & INITIAL STATE
// ========================================
const viewBtn = document.getElementById("viewBtn"); // Toggle button
const container = document.getElementById("innerContainer"); // Products grid

// HIDE GRID INITIALLY
container.style.display = "none";

let isVisible = false; // Track toggle state

// ========================================
// MAIN TOGGLE FUNCTIONALITY
// ========================================
viewBtn.addEventListener("click", async () => {
  // HIDE LOGIC: If already visible, collapse
  if (isVisible) {
    container.style.display = "none";
    isVisible = false;
    viewBtn.textContent = "View Products";
    return;
  }

  // SHOW LOGIC: Fetch & render products
  const products = await getData();

  // Reset & show grid container
  container.style.display = "grid";
  container.innerHTML = ""; // Clear previous content

  // ========================================
  // DYNAMIC PRODUCT CARD GENERATION
  // ========================================
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    // Generate card HTML with conditional stock styling
    card.innerHTML = `
      <h3>${product.productName}</h3>
      <p>${product.description}</p>
      <button class="${product.Stock ? "in" : "out"}">
        ${product.Stock ? "In Stock" : "Out of Stock"}
      </button>
    `;

    container.appendChild(card);
  });

  // Update toggle state & button text
  isVisible = true;
  viewBtn.textContent = "Hide Products";
});
