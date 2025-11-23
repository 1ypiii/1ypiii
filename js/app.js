// ===== LUXE Fashion - Main JavaScript =====

// Product Data
const products = [
    {
        id: 1,
        name: "Elegant Silk Blouse",
        category: "women",
        subcategory: "tops",
        price: 129,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop"
        ],
        rating: 4.8,
        reviews: 124,
        colors: ["#fff", "#000", "#f8b4c4"],
        sizes: ["XS", "S", "M", "L", "XL"],
        stock: 15,
        description: "Luxurious silk blouse with a relaxed fit. Perfect for both office and evening wear. Features a classic collar and button-front closure.",
        badge: "new",
        isNew: true,
        onSale: false
    },
    {
        id: 2,
        name: "Classic Denim Jacket",
        category: "women",
        subcategory: "outerwear",
        price: 189,
        originalPrice: 249,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&h=600&fit=crop"
        ],
        rating: 4.9,
        reviews: 89,
        colors: ["#4169e1", "#000"],
        sizes: ["S", "M", "L", "XL"],
        stock: 8,
        description: "Timeless denim jacket with a modern cut. Features classic button closure, chest pockets, and adjustable button cuffs.",
        badge: "sale",
        isNew: false,
        onSale: true
    },
    {
        id: 3,
        name: "Tailored Wool Blazer",
        category: "men",
        subcategory: "suits",
        price: 299,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&h=600&fit=crop"
        ],
        rating: 4.7,
        reviews: 56,
        colors: ["#1a1a1a", "#1a237e", "#5d4e37"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 12,
        description: "Sophisticated wool blazer with notch lapels. Perfect for formal occasions and business settings. Fully lined for comfort.",
        badge: "hot",
        isNew: false,
        onSale: false
    },
    {
        id: 4,
        name: "Floral Midi Dress",
        category: "women",
        subcategory: "dresses",
        price: 159,
        originalPrice: 199,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop"
        ],
        rating: 4.6,
        reviews: 203,
        colors: ["#f0e68c", "#f8b4c4", "#87ceeb"],
        sizes: ["XS", "S", "M", "L"],
        stock: 5,
        description: "Beautiful floral print midi dress with flowing silhouette. Features adjustable straps and a flattering wrap design.",
        badge: "sale",
        isNew: false,
        onSale: true
    },
    {
        id: 5,
        name: "Premium Cotton T-Shirt",
        category: "men",
        subcategory: "tshirts",
        price: 49,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=500&h=600&fit=crop"
        ],
        rating: 4.5,
        reviews: 342,
        colors: ["#fff", "#000", "#808080", "#1a237e"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 50,
        description: "Essential crew neck t-shirt crafted from premium organic cotton. Soft, breathable, and perfect for everyday wear.",
        badge: null,
        isNew: false,
        onSale: false
    },
    {
        id: 6,
        name: "Leather Crossbody Bag",
        category: "accessories",
        subcategory: "bags",
        price: 219,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=600&fit=crop"
        ],
        rating: 4.9,
        reviews: 78,
        colors: ["#8b4513", "#000", "#d2b48c"],
        sizes: ["One Size"],
        stock: 20,
        description: "Elegant leather crossbody bag with adjustable strap. Features multiple compartments and gold-tone hardware.",
        badge: "new",
        isNew: true,
        onSale: false
    },
    {
        id: 7,
        name: "Slim Fit Chinos",
        category: "men",
        subcategory: "pants",
        price: 89,
        originalPrice: 119,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=600&fit=crop"
        ],
        rating: 4.4,
        reviews: 167,
        colors: ["#d2b48c", "#1a1a1a", "#1a237e", "#556b2f"],
        sizes: ["30", "32", "34", "36", "38"],
        stock: 25,
        description: "Modern slim fit chinos in stretch cotton. Versatile style perfect for both casual and smart casual occasions.",
        badge: "sale",
        isNew: false,
        onSale: true
    },
    {
        id: 8,
        name: "Cashmere Sweater",
        category: "women",
        subcategory: "tops",
        price: 249,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=600&fit=crop"
        ],
        rating: 4.8,
        reviews: 92,
        colors: ["#f5f5dc", "#f8b4c4", "#808080"],
        sizes: ["XS", "S", "M", "L"],
        stock: 10,
        description: "Luxuriously soft cashmere sweater with a relaxed fit. Features ribbed trim and a classic crew neckline.",
        badge: "hot",
        isNew: false,
        onSale: false
    },
    {
        id: 9,
        name: "Aviator Sunglasses",
        category: "accessories",
        subcategory: "sunglasses",
        price: 159,
        originalPrice: 199,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=600&fit=crop"
        ],
        rating: 4.7,
        reviews: 134,
        colors: ["#ffd700", "#c0c0c0"],
        sizes: ["One Size"],
        stock: 30,
        description: "Classic aviator sunglasses with UV protection. Timeless design with metal frame and polarized lenses.",
        badge: "sale",
        isNew: false,
        onSale: true
    },
    {
        id: 10,
        name: "High-Waist Jeans",
        category: "women",
        subcategory: "pants",
        price: 129,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop"
        ],
        rating: 4.6,
        reviews: 278,
        colors: ["#4169e1", "#000", "#f5f5f5"],
        sizes: ["24", "26", "28", "30", "32"],
        stock: 35,
        description: "Flattering high-waist jeans with a straight leg silhouette. Made from premium stretch denim for ultimate comfort.",
        badge: "new",
        isNew: true,
        onSale: false
    },
    {
        id: 11,
        name: "Linen Button-Down Shirt",
        category: "men",
        subcategory: "shirts",
        price: 99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&h=600&fit=crop"
        ],
        rating: 4.5,
        reviews: 89,
        colors: ["#fff", "#87ceeb", "#f5f5dc"],
        sizes: ["S", "M", "L", "XL"],
        stock: 22,
        description: "Breathable linen shirt perfect for warm weather. Features a relaxed fit with a classic collar and chest pocket.",
        badge: null,
        isNew: false,
        onSale: false
    },
    {
        id: 12,
        name: "Gold Chain Necklace",
        category: "accessories",
        subcategory: "jewelry",
        price: 179,
        originalPrice: 229,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=600&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=600&fit=crop",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=600&fit=crop"
        ],
        rating: 4.8,
        reviews: 45,
        colors: ["#ffd700", "#c0c0c0"],
        sizes: ["One Size"],
        stock: 15,
        description: "Elegant gold-plated chain necklace. Adjustable length with lobster clasp closure. Perfect for layering.",
        badge: "sale",
        isNew: false,
        onSale: true
    }
];

// Global State
let cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('luxe_wishlist')) || [];
let currentFilter = 'all';
let currentSort = 'featured';
let displayedProducts = 8;
let currentQuickViewProduct = null;

// DOM Elements
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const searchBtn = document.getElementById('searchBtn');
const searchModal = document.getElementById('searchModal');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistSidebar = document.getElementById('wishlistSidebar');
const wishlistClose = document.getElementById('wishlistClose');
const accountBtn = document.getElementById('accountBtn');
const accountModal = document.getElementById('accountModal');
const accountClose = document.getElementById('accountClose');
const quickViewModal = document.getElementById('quickViewModal');
const quickViewClose = document.getElementById('quickViewClose');
const sizeGuideModal = document.getElementById('sizeGuideModal');
const sizeGuideClose = document.getElementById('sizeGuideClose');
const overlay = document.getElementById('overlay');
const backToTop = document.getElementById('backToTop');
const productsGrid = document.getElementById('productsGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const filterToggle = document.getElementById('filterToggle');
const filtersPanel = document.getElementById('filtersPanel');
const toastContainer = document.getElementById('toastContainer');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initHeroSlider();
    initNavigation();
    initSearch();
    initCart();
    initWishlist();
    initProducts();
    initFilters();
    initQuickView();
    initSizeGuide();
    initAccount();
    initForms();
    initCountdown();
    initBackToTop();
    initSliders();
    updateCartUI();
    updateWishlistUI();
});

// Header Scroll Effect
function initHeader() {
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.querySelector('.hero-prev');
    const nextBtn = document.querySelector('.hero-next');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });

        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 6000);
    }

    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    prevBtn?.addEventListener('click', () => {
        prevSlide();
        stopAutoSlide();
        startAutoSlide();
    });

    nextBtn?.addEventListener('click', () => {
        nextSlide();
        stopAutoSlide();
        startAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });

    startAutoSlide();
}

// Navigation
function initNavigation() {
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    // Mobile dropdown toggle
    const dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');
    dropdownItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (window.innerWidth <= 992) {
                item.classList.toggle('active');
            }
        });
    });

    overlay?.addEventListener('click', closeAllSidebars);
}

// Search
function initSearch() {
    searchBtn?.addEventListener('click', () => {
        searchModal.classList.add('active');
        searchInput.focus();
    });

    searchClose?.addEventListener('click', () => {
        searchModal.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    });

    searchInput?.addEventListener('input', debounce(handleSearch, 300));

    // Suggestion tags
    document.querySelectorAll('.suggestion-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            searchInput.value = tag.dataset.search;
            handleSearch();
        });
    });
}

function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();

    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }

    const results = products.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
    ).slice(0, 5);

    if (results.length > 0) {
        searchResults.innerHTML = results.map(product => `
            <div class="search-result-item" data-product-id="${product.id}">
                <img src="${product.image}" alt="${product.name}">
                <div class="search-result-info">
                    <h4>${product.name}</h4>
                    <span>$${product.price}</span>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const productId = parseInt(item.dataset.productId);
                openQuickView(productId);
                searchModal.classList.remove('active');
                searchInput.value = '';
                searchResults.innerHTML = '';
            });
        });
    } else {
        searchResults.innerHTML = '<p style="padding: 20px; color: var(--text-light);">No products found</p>';
    }
}

// Cart Functions
function initCart() {
    cartBtn?.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        overlay.classList.add('active');
    });

    cartClose?.addEventListener('click', closeAllSidebars);

    document.getElementById('continueShopping')?.addEventListener('click', closeAllSidebars);
    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
        showToast('info', 'Checkout', 'Redirecting to secure checkout...');
        setTimeout(() => {
            showToast('success', 'Demo Mode', 'This is a demo. Checkout is not available.');
        }, 1500);
    });
}

function addToCart(productId, quantity = 1, size = null, color = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const selectedSize = size || product.sizes[0];
    const selectedColor = color || product.colors[0];

    const existingItem = cart.find(item =>
        item.id === productId &&
        item.size === selectedSize &&
        item.color === selectedColor
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size: selectedSize,
            color: selectedColor,
            quantity: quantity
        });
    }

    localStorage.setItem('luxe_cart', JSON.stringify(cart));
    updateCartUI();
    showToast('success', 'Added to Cart', `${product.name} has been added to your cart.`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        localStorage.setItem('luxe_cart', JSON.stringify(cart));
        updateCartUI();
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartCount = document.querySelectorAll('.cart-count');
    const cartItemCount = document.getElementById('cartItemCount');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.forEach(count => count.textContent = totalItems);
    if (cartItemCount) cartItemCount.textContent = totalItems;

    if (cart.length === 0) {
        if (cartItems) cartItems.style.display = 'none';
        if (cartEmpty) cartEmpty.style.display = 'flex';
        if (cartFooter) cartFooter.style.display = 'none';
    } else {
        if (cartItems) {
            cartItems.style.display = 'block';
            cartItems.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <p class="cart-item-variant">Size: ${item.size}</p>
                        <p class="cart-item-price">$${item.price}</p>
                        <div class="cart-item-quantity">
                            <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, -1)">-</button>
                            <span class="cart-item-qty">${item.quantity}</span>
                            <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `).join('');
        }
        if (cartEmpty) cartEmpty.style.display = 'none';
        if (cartFooter) cartFooter.style.display = 'block';
        if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        if (cartTotal) cartTotal.textContent = `$${subtotal.toFixed(2)}`;
    }
}

// Wishlist Functions
function initWishlist() {
    wishlistBtn?.addEventListener('click', () => {
        wishlistSidebar.classList.add('active');
        overlay.classList.add('active');
    });

    wishlistClose?.addEventListener('click', closeAllSidebars);
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = wishlist.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showToast('info', 'Removed from Wishlist', `${product.name} has been removed.`);
    } else {
        wishlist.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image
        });
        showToast('success', 'Added to Wishlist', `${product.name} has been saved.`);
    }

    localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    renderProducts();
}

function removeFromWishlist(index) {
    wishlist.splice(index, 1);
    localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    renderProducts();
}

function updateWishlistUI() {
    const wishlistItems = document.getElementById('wishlistItems');
    const wishlistEmpty = document.getElementById('wishlistEmpty');
    const wishlistCount = document.querySelectorAll('.wishlist-count');
    const wishlistItemCount = document.getElementById('wishlistItemCount');

    wishlistCount.forEach(count => count.textContent = wishlist.length);
    if (wishlistItemCount) wishlistItemCount.textContent = wishlist.length;

    if (wishlist.length === 0) {
        if (wishlistItems) wishlistItems.style.display = 'none';
        if (wishlistEmpty) wishlistEmpty.style.display = 'flex';
    } else {
        if (wishlistItems) {
            wishlistItems.style.display = 'block';
            wishlistItems.innerHTML = wishlist.map((item, index) => `
                <div class="wishlist-item">
                    <div class="wishlist-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="wishlist-item-details">
                        <h4 class="wishlist-item-title">${item.name}</h4>
                        <p class="wishlist-item-price">$${item.price}</p>
                        <div class="wishlist-item-actions">
                            <button class="btn btn-primary" onclick="addToCartFromWishlist(${item.id}, ${index})">Add to Cart</button>
                            <button class="btn btn-secondary" onclick="removeFromWishlist(${index})">Remove</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        if (wishlistEmpty) wishlistEmpty.style.display = 'none';
    }

    // Update wishlist buttons on products
    document.querySelectorAll('.wishlist-toggle').forEach(btn => {
        const productId = parseInt(btn.dataset.productId);
        const isInWishlist = wishlist.some(item => item.id === productId);
        btn.classList.toggle('in-wishlist', isInWishlist);
        btn.innerHTML = isInWishlist ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
    });
}

function addToCartFromWishlist(productId, wishlistIndex) {
    addToCart(productId);
    removeFromWishlist(wishlistIndex);
}

// Products
function initProducts() {
    renderProducts();
    renderNewArrivals();
    renderSaleProducts();

    loadMoreBtn?.addEventListener('click', () => {
        displayedProducts += 4;
        renderProducts();
        if (displayedProducts >= getFilteredProducts().length) {
            loadMoreBtn.style.display = 'none';
        }
    });
}

function getFilteredProducts() {
    let filtered = [...products];

    if (currentFilter !== 'all') {
        if (currentFilter === 'sale') {
            filtered = filtered.filter(p => p.onSale);
        } else {
            filtered = filtered.filter(p => p.category === currentFilter);
        }
    }

    // Apply sorting
    switch (currentSort) {
        case 'newest':
            filtered = filtered.filter(p => p.isNew).concat(filtered.filter(p => !p.isNew));
            break;
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }

    return filtered;
}

function renderProducts() {
    if (!productsGrid) return;

    const filtered = getFilteredProducts().slice(0, displayedProducts);

    productsGrid.innerHTML = filtered.map(product => createProductCard(product)).join('');

    // Add event listeners
    attachProductEvents();

    // Update load more button
    if (loadMoreBtn) {
        loadMoreBtn.style.display = displayedProducts >= getFilteredProducts().length ? 'none' : 'inline-flex';
    }
}

function createProductCard(product) {
    const isInWishlist = wishlist.some(item => item.id === product.id);

    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.hoverImage ? `<img src="${product.hoverImage}" alt="${product.name}" class="hover-image">` : ''}
                <div class="product-badges">
                    ${product.badge === 'new' ? '<span class="product-badge badge-new">New</span>' : ''}
                    ${product.badge === 'sale' ? '<span class="product-badge badge-sale">Sale</span>' : ''}
                    ${product.badge === 'hot' ? '<span class="product-badge badge-hot">Hot</span>' : ''}
                    ${product.stock <= 0 ? '<span class="product-badge badge-soldout">Sold Out</span>' : ''}
                </div>
                <div class="product-actions">
                    <button class="product-action-btn quick-view-btn" data-product-id="${product.id}" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-action-btn wishlist-toggle ${isInWishlist ? 'in-wishlist' : ''}" data-product-id="${product.id}" title="Add to Wishlist">
                        <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="product-action-btn add-to-cart" data-product-id="${product.id}" title="Add to Cart" ${product.stock <= 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                    <span class="${product.originalPrice ? 'sale-price' : ''}">$${product.price}</span>
                </div>
                <div class="product-colors">
                    ${product.colors.slice(0, 4).map(color => `
                        <span class="product-color" style="background: ${color}"></span>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function attachProductEvents() {
    document.querySelectorAll('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.productId);
            openQuickView(productId);
        });
    });

    document.querySelectorAll('.wishlist-toggle').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.productId);
            toggleWishlist(productId);
        });
    });

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.productId);
            addToCart(productId);
        });
    });

    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const productId = parseInt(card.dataset.productId);
            openQuickView(productId);
        });
    });
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return `
        ${'<i class="fas fa-star"></i>'.repeat(fullStars)}
        ${hasHalfStar ? '<i class="fas fa-star-half-alt"></i>' : ''}
        ${'<i class="far fa-star"></i>'.repeat(emptyStars)}
    `;
}

function renderNewArrivals() {
    const slider = document.getElementById('arrivalsSlider');
    if (!slider) return;

    const newProducts = products.filter(p => p.isNew || p.badge === 'new').slice(0, 8);
    slider.innerHTML = newProducts.map(product => createProductCard(product)).join('');
    attachProductEvents();
}

function renderSaleProducts() {
    const grid = document.getElementById('saleProductsGrid');
    if (!grid) return;

    const saleProducts = products.filter(p => p.onSale).slice(0, 4);
    grid.innerHTML = saleProducts.map(product => createProductCard(product)).join('');
    attachProductEvents();
}

// Filters
function initFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const sortSelect = document.getElementById('sortSelect');
    const viewBtns = document.querySelectorAll('.view-btn');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            displayedProducts = 8;
            renderProducts();
        });
    });

    sortSelect?.addEventListener('change', () => {
        currentSort = sortSelect.value;
        renderProducts();
    });

    filterToggle?.addEventListener('click', () => {
        filtersPanel.classList.toggle('active');
    });

    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            productsGrid.classList.toggle('list-view', btn.dataset.view === 'list');
        });
    });

    // Price range
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const priceMinValue = document.getElementById('priceMinValue');
    const priceMaxValue = document.getElementById('priceMaxValue');

    priceMin?.addEventListener('input', () => {
        priceMinValue.textContent = priceMin.value;
    });

    priceMax?.addEventListener('input', () => {
        priceMaxValue.textContent = priceMax.value;
    });

    // Clear filters
    document.getElementById('clearFilters')?.addEventListener('click', () => {
        document.querySelectorAll('.size-checkbox input').forEach(cb => cb.checked = false);
        document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
        if (priceMin) priceMin.value = 0;
        if (priceMax) priceMax.value = 500;
        if (priceMinValue) priceMinValue.textContent = '0';
        if (priceMaxValue) priceMaxValue.textContent = '500';
        document.getElementById('inStockOnly').checked = false;
    });

    // Color filter buttons
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
        });
    });
}

// Quick View
function initQuickView() {
    quickViewClose?.addEventListener('click', () => {
        quickViewModal.classList.remove('active');
    });

    quickViewModal?.addEventListener('click', (e) => {
        if (e.target === quickViewModal) {
            quickViewModal.classList.remove('active');
        }
    });

    // Quantity controls
    document.getElementById('qtyMinus')?.addEventListener('click', () => {
        const input = document.getElementById('quickViewQty');
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    });

    document.getElementById('qtyPlus')?.addEventListener('click', () => {
        const input = document.getElementById('quickViewQty');
        if (parseInt(input.value) < 10) {
            input.value = parseInt(input.value) + 1;
        }
    });

    // Add to cart from quick view
    document.getElementById('quickViewAddToCart')?.addEventListener('click', () => {
        if (!currentQuickViewProduct) return;

        const quantity = parseInt(document.getElementById('quickViewQty').value);
        const selectedSize = document.querySelector('#quickViewSizes .size-option.active')?.textContent;
        const selectedColor = document.querySelector('#quickViewColors .color-option.active')?.dataset.color;

        addToCart(currentQuickViewProduct.id, quantity, selectedSize, selectedColor);
        quickViewModal.classList.remove('active');
    });

    // Add to wishlist from quick view
    document.getElementById('quickViewAddToWishlist')?.addEventListener('click', () => {
        if (!currentQuickViewProduct) return;
        toggleWishlist(currentQuickViewProduct.id);
        updateQuickViewWishlistBtn();
    });

    // Size guide link
    document.getElementById('sizeGuideLink')?.addEventListener('click', (e) => {
        e.preventDefault();
        sizeGuideModal.classList.add('active');
    });
}

function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentQuickViewProduct = product;

    document.getElementById('quickViewMainImage').src = product.image;
    document.getElementById('quickViewCategory').textContent = product.category;
    document.getElementById('quickViewTitle').textContent = product.name;
    document.getElementById('quickViewDescription').textContent = product.description;

    // Rating
    document.getElementById('quickViewRating').innerHTML = `
        ${generateStars(product.rating)}
        <span>(${product.reviews} reviews)</span>
    `;

    // Price
    document.getElementById('quickViewPrice').innerHTML = product.originalPrice
        ? `<span class="original-price">$${product.originalPrice}</span> <span class="sale-price">$${product.price}</span>`
        : `$${product.price}`;

    // Colors
    document.getElementById('quickViewColors').innerHTML = product.colors.map((color, i) => `
        <button class="color-option ${i === 0 ? 'active' : ''}" style="background: ${color}" data-color="${color}"></button>
    `).join('');

    // Add color option click handlers
    document.querySelectorAll('#quickViewColors .color-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('#quickViewColors .color-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
        });
    });

    // Sizes
    document.getElementById('quickViewSizes').innerHTML = product.sizes.map((size, i) => `
        <button class="size-option ${i === 0 ? 'active' : ''}">${size}</button>
    `).join('');

    // Add size option click handlers
    document.querySelectorAll('#quickViewSizes .size-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('#quickViewSizes .size-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
        });
    });

    // Stock
    const stockEl = document.getElementById('quickViewStock');
    if (product.stock > 10) {
        stockEl.innerHTML = '<span class="stock-indicator in-stock"></span> In Stock';
    } else if (product.stock > 0) {
        stockEl.innerHTML = `<span class="stock-indicator low-stock"></span> Only ${product.stock} left`;
    } else {
        stockEl.innerHTML = '<span class="stock-indicator out-of-stock"></span> Out of Stock';
    }

    // Thumbnails
    document.getElementById('quickViewThumbnails').innerHTML = product.images.map((img, i) => `
        <div class="quick-view-thumbnail ${i === 0 ? 'active' : ''}" data-image="${img}">
            <img src="${img}" alt="${product.name}">
        </div>
    `).join('');

    // Thumbnail click handlers
    document.querySelectorAll('.quick-view-thumbnail').forEach(thumb => {
        thumb.addEventListener('click', () => {
            document.querySelectorAll('.quick-view-thumbnail').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            document.getElementById('quickViewMainImage').src = thumb.dataset.image;
        });
    });

    // Reset quantity
    document.getElementById('quickViewQty').value = 1;

    // Update wishlist button
    updateQuickViewWishlistBtn();

    quickViewModal.classList.add('active');
}

function updateQuickViewWishlistBtn() {
    if (!currentQuickViewProduct) return;
    const btn = document.getElementById('quickViewAddToWishlist');
    const isInWishlist = wishlist.some(item => item.id === currentQuickViewProduct.id);
    btn.classList.toggle('active', isInWishlist);
    btn.innerHTML = `<i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>`;
}

// Size Guide
function initSizeGuide() {
    sizeGuideClose?.addEventListener('click', () => {
        sizeGuideModal.classList.remove('active');
    });

    sizeGuideModal?.addEventListener('click', (e) => {
        if (e.target === sizeGuideModal) {
            sizeGuideModal.classList.remove('active');
        }
    });

    document.querySelectorAll('.size-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.size-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            // Could switch table data here for men/women
        });
    });
}

// Account Modal
function initAccount() {
    accountBtn?.addEventListener('click', () => {
        accountModal.classList.add('active');
    });

    accountClose?.addEventListener('click', () => {
        accountModal.classList.remove('active');
    });

    accountModal?.addEventListener('click', (e) => {
        if (e.target === accountModal) {
            accountModal.classList.remove('active');
        }
    });

    document.querySelectorAll('.account-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.account-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.account-form').forEach(f => f.classList.remove('active'));
            tab.classList.add('active');
            document.querySelector(`.${tab.dataset.tab}-form`).classList.add('active');
        });
    });
}

// Forms
function initForms() {
    // Contact form
    document.getElementById('contactForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('success', 'Message Sent', 'Thank you for your message. We\'ll get back to you soon!');
        e.target.reset();
    });

    // Newsletter form
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('success', 'Subscribed!', 'Thank you for subscribing to our newsletter.');
        e.target.reset();
    });

    // Promo form
    document.getElementById('promoForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('success', 'Welcome!', 'Your 20% discount code: LUXE20');
        e.target.reset();
    });

    // Login form
    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('info', 'Demo Mode', 'Login functionality is not available in demo mode.');
    });

    // Register form
    document.getElementById('registerForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('info', 'Demo Mode', 'Registration is not available in demo mode.');
    });
}

// Countdown Timer
function initCountdown() {
    // Set countdown to 7 days from now
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    function updateCountdown() {
        const now = new Date();
        const diff = endDate - now;

        if (diff <= 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Back to Top
function initBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Product Sliders
function initSliders() {
    // Arrivals slider
    const arrivalsSlider = document.getElementById('arrivalsSlider');
    const arrivalsPrev = document.querySelector('[data-slider="arrivals"].slider-prev');
    const arrivalsNext = document.querySelector('[data-slider="arrivals"].slider-next');

    arrivalsPrev?.addEventListener('click', () => {
        arrivalsSlider.scrollBy({ left: -300, behavior: 'smooth' });
    });

    arrivalsNext?.addEventListener('click', () => {
        arrivalsSlider.scrollBy({ left: 300, behavior: 'smooth' });
    });

    // Testimonials slider
    const testimonialsPrev = document.querySelector('[data-slider="testimonials"].slider-prev');
    const testimonialsNext = document.querySelector('[data-slider="testimonials"].slider-next');
    const testimonialsSlider = document.getElementById('testimonialsSlider');

    testimonialsPrev?.addEventListener('click', () => {
        testimonialsSlider?.scrollBy({ left: -350, behavior: 'smooth' });
    });

    testimonialsNext?.addEventListener('click', () => {
        testimonialsSlider?.scrollBy({ left: 350, behavior: 'smooth' });
    });
}

// Toast Notifications
function showToast(type, title, message) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let icon = 'fa-check';
    if (type === 'error') icon = 'fa-times';
    if (type === 'info') icon = 'fa-info';

    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${icon}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close">&times;</button>
    `;

    toastContainer.appendChild(toast);

    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 300);
    });

    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Helper Functions
function closeAllSidebars() {
    cartSidebar?.classList.remove('active');
    wishlistSidebar?.classList.remove('active');
    nav?.classList.remove('active');
    hamburger?.classList.remove('active');
    overlay?.classList.remove('active');
    document.body.style.overflow = '';
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllSidebars();
        searchModal?.classList.remove('active');
        quickViewModal?.classList.remove('active');
        sizeGuideModal?.classList.remove('active');
        accountModal?.classList.remove('active');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                closeAllSidebars();
            }
        }
    });
});

// Lazy loading images (Intersection Observer)
const lazyImages = document.querySelectorAll('img[data-src]');
if (lazyImages.length > 0) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

// Animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.category-card, .feature-card, .testimonial-card');

    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100;

        if (isVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

window.addEventListener('scroll', debounce(animateOnScroll, 50));
animateOnScroll();

// Make functions globally available
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.toggleWishlist = toggleWishlist;
window.removeFromWishlist = removeFromWishlist;
window.addToCartFromWishlist = addToCartFromWishlist;
window.openQuickView = openQuickView;
