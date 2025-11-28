/* ============================
   MANEJO DEL CARRITO
============================ */

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(prod, qty = 1, note = "") {
    let cart = getCart();

    // Si existe el mismo producto + misma nota, solo se suma la cantidad
    const existing = cart.find(
        p => p.id === prod.id && p.note === note
    );

    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ ...prod, qty: qty, note: note });
    }

    saveCart(cart);
    updateCartCount();
}

/* ============================
   ACTUALIZAR ICONO DEL CARRITO
============================ */

function updateCartCount() {
    const count = getCart().reduce((acc, p) => acc + p.qty, 0);
    const span = document.getElementById("cart-count");

    if (!span) return;

    if (count > 0) {
        span.style.display = "flex";   // Mostrar badge
        span.textContent = count;
    } else {
        span.style.display = "none";   // Ocultar cuando está vacío
    }
}

/* ============================
   FUNCIONES PARA CARRITO.HTML
============================ */

function removeItem(id, note = "") {
    let cart = getCart();
    cart = cart.filter(p => !(p.id === id && p.note === note));
    saveCart(cart);
    updateCartCount(); // ⬅ importante
}

function changeQty(id, note, change) {
    let cart = getCart();
    cart = cart.map(item => {
        if (item.id === id && item.note === note) {
            item.qty += change;
            if (item.qty < 1) item.qty = 1;
        }
        return item;
    });
    saveCart(cart);
    updateCartCount(); // ⬅ importante
}
