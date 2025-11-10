const products = [
  {
    id: 1,
    name: "Tolakangin @15ml /1",
    price: "Rp6.000",
    category: "fashion",
    image: "https://i.pinimg.com/1200x/74/4c/26/744c26f69318983e25d1a732b1709b5f.jpg"
  },
  {
    id: 2,
    name: "Habatussaudah. isi 210, 600 mg ",
    price: "Rp 110.000",  
    category: "electronics",
    image: " https://i.pinimg.com/1200x/fe/f1/b9/fef1b93de73c739ca9566940c21217f3.jpg"
  },
  {
    id: 3,
    name: "Madu Syamil @200 ml/280 gr",
    price: "Rp 34.300",
    category: "fashion",
    image: "https://i.pinimg.com/736x/24/47/24/244724dc3118a0512b476da3a825b15e.jpg"
  },
  {
    id: 4,
    name: "XAM thone @300ml",
    price: "Rp 303.000",
    category: "fashion",
    image: "https://i.pinimg.com/1200x/66/f2/36/66f236e12a751cddcc0b7798b007c99b.jpg"
  },
  {
    id: 5,
    name: "Komix Herbal @15ml /1 ",
    price: "Rp 16.300",
    category: "home",
    image: "https://i.pinimg.com/1200x/21/fa/5c/21fa5c8b7600268205a0ecfbc2c30aed.jpg"
  },
  {
    id: 6,
    name: "Minyak Herba Sinergi @100ml",
    price: "Rp 30.500",
    category: "home",
    image: "https://i.pinimg.com/736x/f6/4b/84/f64b842dd709e164a7382e566ecc1c62.jpg"
  },
  {
    id: 7,
    name: "Minyak Zaitun @200mg)",
    price: "Rp 23.400",
    category: "electronics",
    image: "https://i.pinimg.com/1200x/e4/a2/0c/e4a20c2137c9d7d733e308c75cedefee.jpg"
  },
  {
    id: 8,
    name: "Etta goat (susu kambing) @21gr",
    price: "Rp 50.000",
    category: "electronics",
    image: "https://i.pinimg.com/736x/b7/39/a1/b739a145e3b1406e8bff67e2ee5a0941.jpg"
  }
  
];

// Render produk
function renderProducts(productsToShow) {
  const container = document.querySelector('.shop-container');
  container.innerHTML = '';


  productsToShow.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" onerror="this.parentElement.textContent='Gambar tidak tersedia'">
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-price">${product.price}</p>
        <button class="add-to-cart" onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// Filter produk
document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const category = button.dataset.category;
    const filtered = category === 'all' 
      ? products 
      : products.filter(p => p.category === category);
    
    renderProducts(filtered);
  });
});

// Fungsi tambah ke keranjang (placeholder)
function addToCart(productId) {
  alert(`Produk ID ${productId} ditambahkan ke keranjang!`);
  // Di sini bisa dikembangkan: simpan ke localStorage, kirim ke API, dll.
}

// Render semua produk saat pertama kali
renderProducts(products);