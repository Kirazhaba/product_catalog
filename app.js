import { products, categories } from './data.js';
import { renderProducts } from './ui.js';

console.log('[app.js] модуль загружен. Товаров в data.js:', products.length);

const container      = document.getElementById('product-container');
const searchInput    = document.getElementById('search-input');
const categorySelect = document.getElementById('category-select');
const sortSelect     = document.getElementById('sort-select');

if (!container || !searchInput || !categorySelect || !sortSelect) {
  console.error('[app.js] Не найдены элементы. Сверьте id в index.html.');
} else {
  categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });

  function updateCatalog() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categorySelect.value;
    const sortValue = sortSelect.value;

    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm);
      const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortValue === 'asc')  filtered.sort((a, b) => a.price - b.price);
    if (sortValue === 'desc') filtered.sort((a, b) => b.price - a.price);

    renderProducts(filtered, container);
  }

  searchInput.addEventListener('input',  updateCatalog);
  categorySelect.addEventListener('change', updateCatalog);
  sortSelect.addEventListener('change', updateCatalog);

  updateCatalog(); 
}