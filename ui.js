export function renderProducts(productsList, container) {
  container.innerHTML = ""; 

  if (productsList.length === 0) {
    container.innerHTML = "<p class='no-products'>Товары не найдены</p>";
    return;
  }

  productsList.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p class="category">${product.category}</p>
      <p class="price">${product.price.toLocaleString('ru-RU')} ₽</p>
    `;
    container.appendChild(card);
  });
}