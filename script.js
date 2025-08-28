let products = [];

// Fetch products from API
async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    products = await response.json();
    renderProducts(products);
  } catch (error) {
    console.error('Error fetching products:', error);
  }
}

// Render products to the page
function renderProducts(productsArray) {
  const container = document.getElementById('products');
  container.innerHTML = '';

  productsArray.forEach(product => {
    const card = `
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <img src="${product.image}" alt="${product.title}" class="w-full h-48 object-contain p-4">
        <div class="p-4">
          <h2 class="font-bold text-lg mb-2">${product.title.slice(0, 40)}...</h2>
          <p class="text-gray-600 mb-4">${product.description.slice(0, 60)}...</p>
          <p class="text-gray-800 font-bold">$${product.price}</p>
          <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700">${product.category}</span>
        </div>
      </div>
    `;
    container.innerHTML += card;
  });
}

// Filter products by category
function filterProducts(category) {
  if (category === 'all') {
    renderProducts(products);
  } else {
    const filtered = products.filter(product => product.category === category);
    renderProducts(filtered);
  }
}

// Sort products by price
function sortProducts(order) {
  let sortedProducts = [...products];
  if (order === 'lowToHigh') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (order === 'highToLow') {
    sortedProducts.sort((a, b) => b.price - a.price);
  }
  renderProducts(sortedProducts);
}

// Start the app
fetchProducts();