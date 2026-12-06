
const STORAGE_KEY = "aadiShopProducts";
const container = document.getElementById("dynamicProducts");

function displayProducts() {
  let products = [];

  try {
    products = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(products)) products = [];
  } catch {
    products = [];
  }

  container.replaceChildren();

  products.forEach(product => {
    const card = document.createElement("article");
    card.className = "shop-card";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = `₹${product.price}`;

    card.append(img, name, price);

    if (product.oldPrice !== null && product.oldPrice !== undefined) {
      const oldPrice = document.createElement("p");
      oldPrice.textContent = `MRP: ₹${product.oldPrice}`;
      oldPrice.style.textDecoration = "line-through";
      card.append(oldPrice);
    }

    const category = document.createElement("small");
    category.textContent = product.category;
    card.append(category);

    container.append(card);
  });
}

displayProducts();
