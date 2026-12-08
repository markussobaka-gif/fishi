document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('catalog-list');
  try {
    const res = await fetch('data/fish.json');
    const items = await res.json();
    container.innerHTML = items.map(it => `
      <article class="card">
        <h3>${it.name}</h3>
        <p class="author">${it.category}</p>
        <p class="meta">${it.price} ${it.unit}</p>
      </article>
    `).join('');
  } catch (e) {
    container.textContent = 'Не удалось загрузить каталог.';
    console.error(e);
  }
});