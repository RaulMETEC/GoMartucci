// Estado do carrinho
let cart = [];
let favorites = [];

// Elementos do DOM
const cartSidebar = document.getElementById('cart-sidebar');
const cartItems = document.getElementById('cart-items');
const cartTotalValue = document.getElementById('cart-total-value');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');

// Adicionar produto ao carrinho
function addToCart(productId) {
    if (!currentUser) {
        alert('Por favor, faça login para adicionar produtos ao carrinho');
        openAuthModal();
        return;
    }
    
    const product = productsData.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    alert(`${product.name} adicionado ao carrinho!`);
}

// Remover produto do carrinho
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Alterar quantidade no carrinho
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        
        if (item.quantity < 1) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

// Atualizar UI do carrinho
function updateCartUI() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Seu carrinho está vazio.</p>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                    <div class="cart-item-actions">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span style="margin: 0 10px;">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button onclick="removeFromCart(${item.id})" style="margin-left: 15px; color: #ff4d4f;">
                            Remover
                        </button>
                    </div>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    // Atualizar total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalValue.textContent = total.toFixed(2);
}

// Alternar favorito
function toggleFavorite(productId) {
    if (!currentUser) {
        alert('Por favor, faça login para favoritar produtos');
        openAuthModal();
        return;
    }
    
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
        alert('Produto removido dos favoritos');
    } else {
        favorites.push(productId);
        alert('Produto adicionado aos favoritos');
    }
}

// Finalizar compra
function checkout() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    
    alert('Compra finalizada com sucesso! Obrigado pela preferência.');
    cart = [];
    updateCartUI();
    closeCart();
}

// Abrir carrinho
function openCart() {
    cartSidebar.classList.add('open');
}

// Fechar carrinho
function closeCart() {
    cartSidebar.classList.remove('open');
}

// Inicializar eventos do carrinho
document.addEventListener('DOMContentLoaded', function() {
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    checkoutBtn.addEventListener('click', checkout);
    
    // Fechar carrinho ao clicar fora dele
    document.addEventListener('click', function(e) {
        if (cartSidebar.classList.contains('open') && 
            !cartSidebar.contains(e.target) && 
            e.target !== cartBtn) {
            closeCart();
        }
    });
});

// Toggle do tema claro/escuro
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
}

// Verificar tema salvo
function checkSavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    }
}

// Inicializar eventos
document.addEventListener('DOMContentLoaded', function() {
    // ... código existente ...
    
    // Event listeners para tema e pesquisa
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('search-btn').addEventListener('click', function() {
        const query = document.getElementById('search-input').value;
        showSearchResults(query);
    });
    
    document.getElementById('search-input').addEventListener('input', function(e) {
        if (e.target.value.trim()) {
            showSearchResults(e.target.value);
        } else {
            hideSearchResults();
        }
    });
    
    document.getElementById('search-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = e.target.value;
            if (query.trim()) {
                const results = searchProducts(query);
                renderProducts(results);
                hideSearchResults();
            }
        }
    });
    
    document.addEventListener('click', function(e) {
        // Fechar resultados de pesquisa ao clicar fora
        const searchResults = document.getElementById('search-results');
        const searchInput = document.getElementById('search-input');
        
        if (searchResults && searchResults.classList.contains('open') && 
            !searchResults.contains(e.target) && 
            e.target !== searchInput) {
            hideSearchResults();
        }
        
        // Fechar modal de produto ao clicar fora
        const productModal = document.getElementById('product-modal');
        if (productModal && productModal.style.display === 'flex' && 
            e.target === productModal) {
            closeProductModal();
        }
    });
    
    // Event listener para fechar modal de produto
    document.getElementById('close-product-modal').addEventListener('click', closeProductModal);
    
    // Verificar tema salvo
    checkSavedTheme();
});
// Melhorar a abertura do modal de produto
function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const modalContent = document.getElementById('product-modal-content');
    
    modalContent.innerHTML = `
        <div class="product-modal-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-modal-details">
            <h2 class="product-modal-title">${product.name}</h2>
            <div class="product-modal-price">R$ ${product.price.toFixed(2)}</div>
            <div class="product-modal-rating">
                ${renderStars(product.rating)} 
                <span>(${product.reviews} avaliações)</span>
            </div>
            <div class="product-modal-description">
                <p>${product.description}</p>
                <p><strong>Categoria:</strong> ${product.category}</p>
            </div>
            <div class="product-modal-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeProductModal()">
                    Adicionar ao Carrinho
                </button>
                <button class="btn btn-outline" onclick="toggleFavorite(${product.id})">
                    ♡ Favoritar
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
    
    // Impedir que a rolagem da página principal aconteça quando o modal estiver aberto
    document.body.style.overflow = 'hidden';
}

// Atualizar a função para fechar o modal
function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaurar a rolagem
}