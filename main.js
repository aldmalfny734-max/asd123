// Global Variables
let cart = JSON.parse(localStorage.getItem('luxe-cart')) || [];
let isAnimating = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateCartCount();
    initializeAnimations();
    initializeCarousel();
    initializeMobileMenu();
    initializeScrollEffects();
    
    // Page-specific initializations
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'index':
            initializeHomePage();
            break;
        case 'products':
            initializeProductsPage();
            break;
        case 'cart':
            initializeCartPage();
            break;
        case 'about':
            initializeAboutPage();
            break;
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('products.html')) return 'products';
    if (path.includes('cart.html')) return 'cart';
    if (path.includes('about.html')) return 'about';
    return 'index';
}

// Cart Management Functions
function addToCart(id, name, price, image = null) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image || getDefaultImage(id),
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showCartNotification(name);
    
    // Add bounce animation to cart icon
    const cartIcon = document.getElementById('cart-btn');
    if (cartIcon) {
        cartIcon.style.animation = 'bounce 1s ease-in-out';
        setTimeout(() => cartIcon.style.animation = '', 1000);
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartCount();
    
    // Refresh cart display if on cart page
    if (getCurrentPage() === 'cart') {
        displayCartItems();
        updateCartSummary();
    }
}

function updateQuantity(id, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(id);
        return;
    }
    
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartCount();
        
        // Update cart display if on cart page
        if (getCurrentPage() === 'cart') {
            updateCartSummary();
        }
    }
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartCount();
    
    // Refresh cart display if on cart page
    if (getCurrentPage() === 'cart') {
        displayCartItems();
        updateCartSummary();
    }
}

function saveCart() {
    localStorage.setItem('luxe-cart', JSON.stringify(cart));
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
        
        // Animate count update
        if (totalItems > 0) {
            element.classList.add('animate-pulse');
            setTimeout(() => element.classList.remove('animate-pulse'), 500);
        }
    });
}

function getDefaultImage(productId) {
    const defaultImages = {
        'tech-bundle': 'https://kimi-web-img.moonshot.cn/img/cdn.thewirecutter.com/65bf1748006f1cd1965f6eba9fb919442924742c.jpg',
        'designer-dress': 'https://kimi-web-img.moonshot.cn/img/hulaglobal.com/d8b55e38d79fd87a290182e80540b2b857e0b8ff.webp',
        'modern-furniture': 'https://kimi-web-img.moonshot.cn/img/olivias.com/3944960df3d78a0479bdd364943f47a59a809679.jpg',
        'premium-skincare': 'https://kimi-web-img.moonshot.cn/img/cdn.thewirecutter.com/cadf185d0a687c72c5c4fa056a8bd2aaf26662ba.jpg',
        'wireless-earbuds': 'https://kimi-web-img.moonshot.cn/img/cdn.thewirecutter.com/65bf1748006f1cd1965f6eba9fb919442924742c.jpg',
        'skincare-set': 'https://kimi-web-img.moonshot.cn/img/cdn.thewirecutter.com/cadf185d0a687c72c5c4fa056a8bd2aaf26662ba.jpg'
    };
    
    return defaultImages[productId] || 'https://via.placeholder.com/200x200?text=Product';
}

// Animation Functions
function initializeAnimations() {
    // Stagger animations for elements with stagger-animation class
    const staggerElements = document.querySelectorAll('.stagger-animation');
    
    if (staggerElements.length > 0) {
        anime({
            targets: staggerElements,
            opacity: [0, 1],
            translateY: [30, 0],
            delay: anime.stagger(100),
            duration: 800,
            easing: 'easeOutCubic'
        });
    }
}

function initializeScrollEffects() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    document.querySelectorAll('.stagger-animation').forEach(el => {
        observer.observe(el);
    });
}

// Carousel Functions
function initializeCarousel() {
    const carousel = document.getElementById('featured-carousel');
    if (carousel && typeof Splide !== 'undefined') {
        new Splide('#featured-carousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                768: {
                    perPage: 1,
                    gap: '1rem'
                },
                1024: {
                    perPage: 2
                }
            }
        }).mount();
    }
}

// Mobile Menu Functions
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
}

function toggleMobileMenu() {
    // Create mobile menu if it doesn't exist
    let mobileMenu = document.getElementById('mobile-menu');
    
    if (!mobileMenu) {
        mobileMenu = createMobileMenu();
        document.body.appendChild(mobileMenu);
    }
    
    mobileMenu.classList.toggle('hidden');
}

function createMobileMenu() {
    const menu = document.createElement('div');
    menu.id = 'mobile-menu';
    menu.className = 'fixed inset-0 z-50 bg-white md:hidden';
    menu.innerHTML = `
        <div class="flex justify-between items-center p-4 border-b">
            <h2 class="text-xl font-bold text-gradient">القائمة</h2>
            <button onclick="toggleMobileMenu()" class="text-gray-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
        <div class="p-4 space-y-4">
            <a href="index.html" class="block py-2 text-gray-700 hover:text-sage">الرئيسية</a>
            <a href="products.html" class="block py-2 text-gray-700 hover:text-sage">المنتجات</a>
            <a href="about.html" class="block py-2 text-gray-700 hover:text-sage">حولنا</a>
            <a href="cart.html" class="block py-2 text-gray-700 hover:text-sage">السلة</a>
        </div>
    `;

    return menu;
}

// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function showCartNotification(productName) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-sage text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>تم إضافة ${productName} إلى السلة!</span>
        </div>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);

    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Page-specific initialization functions
function initializeHomePage() {
    // Initialize any home page specific functionality
    console.log('Home page initialized');
}

function initializeProductsPage() {
    // This will be handled by products.js
    console.log('Products page initialized');
}

function initializeCartPage() {
    displayCartItems();
    updateCartSummary();
    initializeCartEventListeners();
}

function initializeAboutPage() {
    initializeStatsCounters();
}

// Cart Page Functions
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCartState = document.getElementById('empty-cart');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        if (emptyCartState) emptyCartState.classList.remove('hidden');
        return;
    }
    
    if (emptyCartState) emptyCartState.classList.add('hidden');
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
            <div class="flex-1">
                <h3 class="font-semibold text-lg">${item.name}</h3>
                <p class="text-sage font-bold text-xl">$${item.price}</p>
            </div>
            <div class="flex items-center space-x-3">
                <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})" class="quantity-btn w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-sage hover:text-white transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                    </svg>
                </button>
                <span class="w-8 text-center font-semibold">${item.quantity}</span>
                <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})" class="quantity-btn w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-sage hover:text-white transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                </button>
            </div>
            <button onclick="removeFromCart('${item.id}')" class="text-red-500 hover:text-red-700 p-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                </svg>
            </button>
        </div>
    `).join('');
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

function initializeCartEventListeners() {
    const clearCartBtn = document.getElementById('clear-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckoutBtn = document.getElementById('close-checkout');
    const customerForm = document.getElementById('customer-form');
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            if (confirm('هل أنت متأكد من أنك تريد مسح سلة التسوق؟')) {
                clearCart();
            }
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('سلة التسوق فارغة. أضف بعض المنتجات أولاً!');
                return;
            }
            if (checkoutModal) {
                checkoutModal.classList.remove('hidden');
            }
        });
    }
    
    if (closeCheckoutBtn) {
        closeCheckoutBtn.addEventListener('click', () => {
            if (checkoutModal) {
                checkoutModal.classList.add('hidden');
            }
        });
    }
    
    if (customerForm) {
        customerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleCheckout();
        });
    }
}

function handleCheckout() {
    // Show payment processing
    document.getElementById('step-1').classList.add('hidden');
    document.getElementById('step-2').classList.remove('hidden');
    
    // Simulate payment processing
    setTimeout(() => {
        document.getElementById('step-2').classList.add('hidden');
        document.getElementById('step-3').classList.remove('hidden');
        clearCart();
    }, 3000);
}

// About Page Functions
function initializeStatsCounters() {
    const counters = document.querySelectorAll('.stats-counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Make functions globally available
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.clearCart = clearCart;
window.scrollToSection = scrollToSection;