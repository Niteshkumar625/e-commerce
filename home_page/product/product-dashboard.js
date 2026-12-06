
const STORAGE_KEY = "aadiShopProducts";

function getProducts() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

const form = document.getElementById("productForm");
const productList = document.getElementById("productList");
const message = document.getElementById("message");

function renderProducts() {
  const products = getProducts();
  productList.replaceChildren();

  if (!products.length) {
    productList.textContent = "Abhi koi product add nahi hua hai.";
    return;
  }

  products.forEach(product => {
    const row = document.createElement("div");
    row.className = "product";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.onerror = () => {
      img.onerror = null;
      img.src = "images/placeholder.png";
    };

    const details = document.createElement("div");
    details.className = "details";

    const name = document.createElement("strong");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = `₹${product.price} | ${product.category}`;

    details.append(name, price);

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "Delete";

    del.addEventListener("click", () => {
      const updated = getProducts().filter(p => p.id !== product.id);
      saveProducts(updated);
      renderProducts();
      message.textContent = "Product deleted.";
    });

    row.append(img, details, del);
    productList.append(row);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = Number(document.getElementById("price").value);
  const oldPriceInput = document.getElementById("oldPrice").value;
  const oldPrice = oldPriceInput ? Number(oldPriceInput) : null;
  const category = document.getElementById("category").value;
  const image = document.getElementById("image").value.trim();

  if (!name || !category || !image || !Number.isFinite(price) || price <= 0) {
    message.textContent = "Please enter valid product details.";
    return;
  }

  if (oldPrice !== null &&
      (!Number.isFinite(oldPrice) || oldPrice < 0)) {
    message.textContent = "Old price valid enter karo.";
    return;
  }

  const products = getProducts();

  products.unshift({
    id: Date.now().toString() + Math.random().toString(36).slice(2),
    name,
    price,
    oldPrice,
    category,
    image
  });

  try {
    saveProducts(products);
    form.reset();
    renderProducts();
    message.textContent = "Product successfully added!";
  } catch {
    message.textContent = "Storage full hai. Product save nahi hua.";
  }
});

renderProducts();
