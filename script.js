// Buscador y filtro: los productos ya están escritos en el HTML.
const cards = document.querySelectorAll(".product-card");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const noResults = document.getElementById("noResults");

function filterProducts() {
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    let visible = 0;

    cards.forEach(function (card) {
        const name = card.dataset.name.toLowerCase();
        const cardCategory = card.dataset.category;
        const matchesSearch = name.includes(search);
        const matchesCategory = category === "todos" || category === cardCategory;
        const show = matchesSearch && matchesCategory;

        card.hidden = !show;
        if (show) visible++;
    });

    noResults.hidden = visible > 0;
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// Carrito sencillo: guarda los artículos mientras la página está abierta.
const cart = [];
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function money(amount) {
    return new Intl.NumberFormat("es-DO", {
        style: "currency",
        currency: "DOP",
        maximumFractionDigits: 0
    }).format(amount);
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    let quantity = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Todavía no has agregado productos.</p>';
    }

    cart.forEach(function (item) {
        total += item.price * item.quantity;
        quantity += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";
        row.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>
            <strong>${money(item.price * item.quantity)}</strong>
            <button type="button" data-remove="${item.name}">Quitar</button>
        `;
        cartItems.appendChild(row);
    });

    cartCount.textContent = quantity;
    cartTotal.textContent = money(total);
}

// Detecta en cuál tarjeta se pulsó el botón Agregar al carrito.
document.getElementById("productGrid").addEventListener("click", function (event) {
    const button = event.target.closest(".add-button");
    if (!button) return;

    const card = button.closest(".product-card");
    const name = card.dataset.name;
    const price = Number(card.dataset.price);
    const existing = cart.find(function (item) {
        return item.name === name;
    });

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    updateCart();
});

// Permite quitar un producto del carrito.
cartItems.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-remove]");
    if (!button) return;

    const index = cart.findIndex(function (item) {
        return item.name === button.dataset.remove;
    });

    if (index !== -1) cart.splice(index, 1);
    updateCart();
});

// Vacía todos los artículos del carrito.
document.getElementById("clearCart").addEventListener("click", function () {
    cart.length = 0;
    updateCart();
});
