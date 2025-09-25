// Função para destacar a página ativa no menu
function highlightActivePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if ((currentPage === 'index.html' && linkPage === '#') || 
            (linkPage && currentPage === linkPage)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Chamar a função quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    highlightActivePage();
    // ... resto do código de inicialização
});

// Dados dos produtos (em uma aplicação real, viriam de um banco de dados)
const productsData = [
    {
        id: 1,
        name: "iPhone 13 Pro",
        price: 4999.99,
        category: "telefones",
        image: "images/produtos/iphone.jpg",
        rating: 4.8,
        reviews: 125,
        description: "O iPhone 13 Pro apresenta uma tela Super Retina XDR de 6,1 polegadas com ProMotion, chip A15 Bionic, sistema de câmera tripla com novas capacidades fotográficas e videográficas."
    },
    {
        id: 2,
        name: "Samsung Galaxy S21",
        price: 3499.99,
        category: "telefones",
        image: "images/produtos/galaxy-s21.jpg", // CAMINHO DA IMAGEM
        rating: 4.6,
        reviews: 98,
        description: "O Samsung Galaxy S21 possui uma tela Dynamic AMOLED 2X de 6,2 polegadas, processador Exynos 2100, câmera tripla de 64MP e bateria de 4000mAh."
    },
    {
        id: 3,
        name: "Geladeira Frost Free",
        price: 2899.99,
        category: "eletrodomesticos",
        image: "images/produtos/geladeira.jpg", // CAMINHO DA IMAGEM
        rating: 4.5,
        reviews: 76,
        description: "Geladeira Frost Free com capacidade de 375 litros, prateleiras em vidro temperado, freezer com organizador e design moderno com acabamento em inox."
    },
    {
        id: 4,
        name: "Micro-ondas 30L",
        price: 599.99,
        category: "eletrodomesticos",
        image: "images/produtos/microondas.jpg", // CAMINHO DA IMAGEM
        rating: 4.3,
        reviews: 45,
        description: "Micro-ondas de 30 litros com função grill, painel digital, 10 níveis de potência e funções pré-programadas para facilitar o seu dia a dia."
    },
    {
        id: 5,
        name: "Camiseta Básica",
        price: 49.99,
        category: "roupas",
        image: "images/produtos/camiseta.jpg", // CAMINHO DA IMAGEM
        rating: 4.2,
        reviews: 132,
        description: "Camiseta básica em algodão 100%, disponível em diversas cores, corte regular e durabilidade garantida. Perfeita para o uso diário."
    },
    {
        id: 6,
        name: "Calça Jeans",
        price: 129.99,
        category: "roupas",
        image: "images/produtos/calca-jeans.jpg", // CAMINHO DA IMAGEM
        rating: 4.4,
        reviews: 87,
        description: "Calça jeans de alta qualidade, com modelagem moderna, tecido resistente e confortável. Disponível em vários tamanhos e lavagens."
    },
    {
        id: 7,
        name: "Pizza Congelada",
        price: 19.99,
        category: "comidas",
        image: "images/produtos/pizza.jpg", // CAMINHO DA IMAGEM
        rating: 4.1,
        reviews: 56,
        description: "Pizza congelada sabor marguerita, feita com ingredientes selecionados, massa fina e crocante. Pronta em minutos no forno ou micro-ondas."
    },
    {
        id: 8,
        name: "Chocolate Belga",
        price: 29.99,
        category: "comidas",
        image: "images/produtos/chocolate.jpg", // CAMINHO DA IMAGEM
        rating: 4.7,
        reviews: 201,
        description: "Chocolate belga premium com 70% de cacau, produzido artesanalmente. Textura suave e sabor intenso, perfeito para presentear ou degustar."
    },
    {
        id: 9,
        name: "Fone de Ouvido Bluetooth",
        price: 299.99,
        category: "eletronicos",
        image: "images/produtos/fone-bluetooth.jpg", // CAMINHO DA IMAGEM
        rating: 4.6,
        reviews: 156,
        description: "Fone de ouvido Bluetooth com cancelamento de ruído ativo, bateria de longa duração (até 30 horas) e qualidade de som premium."
    },
    {
        id: 10,
        name: "Smartwatch",
        price: 899.99,
        category: "eletronicos",
        image: "images/produtos/smartwatch.jpg", // CAMINHO DA IMAGEM
        rating: 4.5,
        reviews: 92,
        description: "Smartwatch com monitoramento de atividades físicas, frequência cardíaca, GPS integrado, resistente à água e notificações de smartphone."
    }
];

// Função para renderizar estrelas de avaliação
function renderStars(rating) {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars.push('<span class="stars">★</span>');
    }
    
    if (hasHalfStar) {
        stars.push('<span class="stars">★</span>');
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
        stars.push('<span class="stars">☆</span>');
    }
    
    return stars.join('');
}

// Função para renderizar produtos
function renderProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">R$ ${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${renderStars(product.rating)} 
                    <span>(${product.reviews})</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        Adicionar ao Carrinho
                    </button>
                    <button class="btn btn-outline" onclick="toggleFavorite(${product.id})">
                        ♡
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filtrar e ordenar produtos
function filterAndSortProducts() {
    const category = document.getElementById('category').value;
    const sort = document.getElementById('sort').value;
    
    let filteredProducts = [...productsData];
    
    // Aplicar filtro de categoria
    if (category !== 'todos') {
        filteredProducts = filteredProducts.filter(product => 
            product.category === category
        );
    }
    
    // Aplicar ordenação
    if (sort === 'price_asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }
    
    renderProducts(filteredProducts);
}

// Inicializar produtos quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(productsData);
    
    // Adicionar event listeners aos filtros
    document.getElementById('category').addEventListener('change', filterAndSortProducts);
    document.getElementById('sort').addEventListener('change', filterAndSortProducts);
});
// Função para buscar produtos
function searchProducts(query) {
    if (!query.trim()) {
        return productsData;
    }
    
    const searchTerm = query.toLowerCase();
    return productsData.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
}

// Função para exibir resultados da pesquisa
function showSearchResults(query) {
    const results = searchProducts(query);
    const searchResults = document.getElementById('search-results');
    
    if (!searchResults) {
        const searchBar = document.querySelector('.search-bar');
        const resultsDiv = document.createElement('div');
        resultsDiv.id = 'search-results';
        resultsDiv.className = 'search-results';
        searchBar.appendChild(resultsDiv);
    }
    
    const searchResultsElement = document.getElementById('search-results');
    searchResultsElement.innerHTML = '';
    
    if (results.length === 0) {
        searchResultsElement.innerHTML = '<div class="search-result-item">Nenhum produto encontrado</div>';
    } else {
        results.forEach(product => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="search-result-info">
                    <div class="search-result-name">${product.name}</div>
                    <div class="search-result-price">R$ ${product.price.toFixed(2)}</div>
                </div>
            `;
            resultItem.addEventListener('click', () => {
                openProductModal(product.id);
                hideSearchResults();
            });
            searchResultsElement.appendChild(resultItem);
        });
    }
    
    searchResultsElement.classList.add('open');
}

// Função para esconder resultados da pesquisa
function hideSearchResults() {
    const searchResults = document.getElementById('search-results');
    if (searchResults) {
        searchResults.classList.remove('open');
    }
}

// Função para abrir modal de produto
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
            <p class="product-modal-description">${product.description}</p>
            <div class="product-modal-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeProductModal()">
                    Adicionar ao Carrinho
                </button>
                <button class="btn btn-outline" onclick="toggleFavorite(${product.id})">
                    ♡
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

// Função para fechar modal de produto
function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
}

// Atualizar a função renderProducts para incluir clique no produto
function renderProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onclick="openProductModal(${product.id})">
            <div class="product-info">
                <h3 class="product-title" onclick="openProductModal(${product.id})" style="cursor: pointer;">${product.name}</h3>
                <div class="product-price">R$ ${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${renderStars(product.rating)} 
                    <span>(${product.reviews})</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        Adicionar ao Carrinho
                    </button>
                    <button class="btn btn-outline" onclick="toggleFavorite(${product.id})">
                        ♡
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}
