// ============================================================
// ДАННЫЕ ТОВАРОВ — используем Telegram-подарки как изображения
// ============================================================
const products = [
  {
    id: 1,
    name: "Eternal Star",
    category: "Лимитированная серия",
    price: 12900,
    image: "https://telegram.org/file/464001106/1/4wYGqhm3FZI.109485/4f5c2a4b1c72b13be7",
    // fallback — Telegram sticker pack preview
    imageFallback: "https://telegra.ph/file/8f5d3a7b9e4c2d1f0a6b8.jpg",
    description: "Лимитированная коллекция, вдохновлённая ночным небом. Материал: итальянская кожа с перламутровым напылением. Подошва: EVA с пятислойной амортизацией. Идеально для городских прогулок и вечерних выходов.",
    sizes: [36, 37, 38, 39, 40, 41, 42],
    tag: "Хит",
  },
  {
    id: 2,
    name: "Crypto Bear",
    category: "Спортивный стиль",
    price: 8490,
    image: "https://telegram.org/file/464001843/1/hjuOg5l_JNQ.10861/1f29b4f97b5c7aef71",
    imageFallback: "https://telegra.ph/file/crypto-bear.jpg",
    description: "Смелый дизайн для тех, кто не боится выделяться. Верх из технологичной сетки с вставками из искусственной кожи. Рефлективные детали делают вас заметными в темноте.",
    sizes: [38, 39, 40, 41, 42, 43, 44],
    tag: "Новинка",
  },
  {
    id: 3,
    name: "Diamond Paws",
    category: "Премиум",
    price: 19900,
    image: "https://telegram.org/file/464001648/1/bXExMjNHpAE.58163/95f3fe6ba2e7e9a282",
    imageFallback: "https://telegra.ph/file/diamond-paws.jpg",
    description: "Роскошь на каждом шагу. Верхний материал отделан кристальными вставками ручной работы. Ограниченный тираж — 500 пар в мире. Поставляется в фирменной коробке с сертификатом подлинности.",
    sizes: [36, 37, 38, 39, 40, 41],
    tag: "Эксклюзив",
  },
  {
    id: 4,
    name: "Loot Box Runner",
    category: "Беговые",
    price: 6990,
    image: "https://telegram.org/file/464001885/1/QI_mzaJrX6c.10924/e3b3c1c0a1e4a46c75",
    imageFallback: "https://telegra.ph/file/lootbox.jpg",
    description: "Каждый день — новый приз. Технология умной подошвы адаптируется под ваш шаг. Сетчатый верх обеспечивает максимальную воздухопроницаемость. Для марафона и повседневной жизни.",
    sizes: [39, 40, 41, 42, 43, 44, 45],
    tag: "Популярное",
  },
  {
    id: 5,
    name: "Golden Trophy",
    category: "Классика",
    price: 15500,
    image: "https://telegram.org/file/464001688/1/HfpjE4B-fI8.10534/8d0c09e5de9d7f5b93",
    imageFallback: "https://telegra.ph/file/trophy.jpg",
    description: "Победа начинается с правильной обуви. Классический силуэт с современными технологиями. Золотые детали подчёркивают статус. Кожаная стелька с памятью формы.",
    sizes: [40, 41, 42, 43, 44],
    tag: "Бестселлер",
  },
  {
    id: 6,
    name: "Neon Rocket",
    category: "Lifestyle",
    price: 9800,
    image: "image/Снимок экрана 2024-12-21 в 22.04.44 — копия.png",
    imageFallback: "https://telegra.ph/file/rocket.jpg",
    description: "Взлетай выше. Кислотно-яркие цвета, невесомая конструкция. Подошва из переработанных материалов — забота об экологии в стиле будущего.",
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
    tag: "Эко",
  },
  {
    id: 7,
    name: "Plush Dragon",
    category: "Лимитированная серия",
    price: 22000,
    image: "image/Снимок экрана 2025-07-07 в 15.14.54 — копия.png",
    imageFallback: "https://telegra.ph/file/dragon.jpg",
    description: "Для настоящих коллекционеров. Бархатный верх ручной окраски, каждая пара уникальна. Внутри — натуральная замша. Нумерованное издание.",
    sizes: [37, 38, 39, 40, 41, 42],
    tag: "Коллекция",
  },
  {
    id: 8,
    name: "Sakura Spirit",
    category: "Женская коллекция",
    price: 7650,
    image: "image/Снимок экрана 2025-07-10 в 14.11.13 — копия.png",
    imageFallback: "https://telegra.ph/file/sakura.jpg",
    description: "Нежность и сила в одном силуэте. Розовые градиентные вставки, лёгкий носок. Идеальная пара для весны и лета. Стелька из натурального кокосового волокна.",
    sizes: [35, 36, 37, 38, 39, 40],
    tag: "Весна",
  },
  {
    id: 9,
    name: "Sakura",
    category: "Женская коллекция",
    price: 7650,
    image: "image/Снимок экрана 2026-02-11 в 01.34.24.png",
    imageFallback: "image/Снимок экрана 2026-02-11 в 01.34.24.png",
    description: "Нежность и сила в одном силуэте. Розовые градиентные вставки, лёгкий носок. Идеальная пара для весны и лета. Стелька из натурального кокосового волокна.",
    sizes: [35, 36, 37, 38, 39, 40],
    tag: "Весна",
  },
];

// ============================================================
// УТИЛИТЫ
// ============================================================

/** Форматирование цены */
function formatPrice(price) {
  return price.toLocaleString("ru-RU") + " ₽";
}

/** Получить товар по id */
function getProductById(id) {
  return products.find((p) => p.id === parseInt(id));
}

/** Получить избранное из localStorage */
function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites") || "[]");
}

/** Сохранить избранное */
function saveFavorites(favs) {
  localStorage.setItem("favorites", JSON.stringify(favs));
}

/** Переключить избранное */
function toggleFavorite(id) {
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx === -1) {
    favs.push(id);
  } else {
    favs.splice(idx, 1);
  }
  saveFavorites(favs);
  return favs.includes(id);
}

/** Проверить, в избранном ли товар */
function isFavorite(id) {
  return getFavorites().includes(id);
}

// ============================================================
// СОЗДАНИЕ КАРТОЧКИ ТОВАРА
// ============================================================
function createProductCard(product, limit = false) {
  const fav = isFavorite(product.id);
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <div class="card-image-wrap">
      <img 
        src="${product.image}"
        alt="${product.name}" 
        class="card-img"
        loading="lazy"
      />
      <span class="card-tag">${product.tag}</span>
      <button class="fav-btn ${fav ? "active" : ""}" data-id="${product.id}" aria-label="Добавить в избранное">
        <svg viewBox="0 0 24 24" fill="${fav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </div>
    <div class="card-body">
      <p class="card-category">${product.category}</p>
      <h3 class="card-name">${product.name}</h3>
      <div class="card-footer">
        <span class="card-price">${formatPrice(product.price)}</span>
        <a href="product.html?id=${product.id}" class="btn btn-primary">Подробнее</a>
      </div>
    </div>
  `;

  // Обработчик избранного
  card.querySelector(".fav-btn").addEventListener("click", (e) => {
    e.preventDefault();
    const btn = e.currentTarget;
    const isNowFav = toggleFavorite(product.id);
    btn.classList.toggle("active", isNowFav);
    btn.querySelector("svg path").setAttribute("fill", isNowFav ? "currentColor" : "none");
    // Анимация
    btn.style.transform = "scale(1.3)";
    setTimeout(() => (btn.style.transform = ""), 200);
  });

  return card;
}

// ============================================================
// TOAST УВЕДОМЛЕНИЕ
// ============================================================
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

// ============================================================
// РЕНДЕР КАРТОЧЕК В КОНТЕЙНЕР
// ============================================================
function renderCards(container, productList, limit) {
  const items = limit ? productList.slice(0, limit) : productList;
  container.innerHTML = "";
  items.forEach((p, i) => {
    const card = createProductCard(p);
    card.style.animationDelay = `${i * 0.07}s`;
    card.classList.add("fade-in");
    container.appendChild(card);
  });
}