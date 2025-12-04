let cartCount = 0;

/**
 * Fungsi untuk menambahkan item ke keranjang (simulasi)
 * @param {string} productName - Nama produk yang ditambahkan
 * @param {number} productPrice - Harga produk
 */
function addToCart(productName, productPrice) {
    cartCount++;
    document.getElementById('cart-count').textContent = cartCount;

    // Pemberitahuan sederhana
    console.log(`Produk ditambahkan: ${productName} (Rp ${productPrice.toLocaleString('id-ID')})`);
    alert(`${productName} telah ditambahkan ke keranjang!`);
}