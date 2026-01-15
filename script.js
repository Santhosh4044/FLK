const API_URL = "https://fakestoreapi.com/products";
const productList = document.getElementById("productList");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");
const form = document.getElementById("productForm");
const searchInput = document.getElementById("searchInput");

let products = [];

// Fetch Products
async function fetchProducts() {
  loading.style.display = "block";
  try {
    const res = await fetch(API_URL);
    products = await res.json();
    displayProducts(products);
  } catch (error) {
    errorBox.textContent = "Failed to load products!";
  }
  loading.style.display = "none";
}

// Display Products
function displayProducts(data) {
  productList.innerHTML = "";
  data.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.image}">
      <h4>${product.title}</h4>
      <p>₹ ${product.price}</p>
      <p>${product.category}</p>
      <button class="edit" onclick="editProduct(${product.id})">Edit</button>
      <button class="delete" onclick="deleteProduct(${product.id})">Delete</button>
    `;
    productList.appendChild(div);
  });
}

// Add / Update Product
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("productId").value;
  const productData = {
    title: title.value,
    price: price.value,
    category: category.value,
    description: description.value,
    image: image.value
  };

  try {
    if (id) {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(productData),
        headers: { "Content-Type": "application/json" }
      });
    } else {
      await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(productData),
        headers: { "Content-Type": "application/json" }
      });
    }
    fetchProducts();
    form.reset();
    productId.value = "";
  } catch {
    errorBox.textContent = "Error saving product!";
  }
});

// Edit Product
function editProduct(id) {
  const product = products.find(p => p.id === id);
  productId.value = product.id;
  title.value = product.title;
  price.value = product.price;
  category.value = product.category;
  image.value = product.image;
  description.value = product.description;
}

// Delete Product
async function deleteProduct(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    products = products.filter(p => p.id !== id);
    displayProducts(products);
  } catch {
    errorBox.textContent = "Error deleting product!";
  }
}

// Search Product
searchInput.addEventListener("input", () => {
  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(searchInput.value.toLowerCase())
  );
  displayProducts(filtered);
});

fetchProducts();
