// بيانات المنتجات
const products = [
    // الإلكترونيات
    {
        id: 'iphone-15',
        name: 'آيفون 15 برو',
        price: 999,
        category: 'electronics',
        brand: 'Apple',
        image: 'https://kimi-web-img.moonshot.cn/img/cdn.thewirecutter.com/65bf1748006f1cd1965f6eba9fb919442924742c.jpg',
        description: 'أحدث آيفون مع نظام كاميرا متقدم وشريحة A17 Pro',
        rating: 4.8,
        isNew: true
    },
    {
        id: 'airpods-pro',
        name: 'إير بودز برو',
        price: 249,
        category: 'electronics',
        brand: 'Apple',
        image: 'https://kimi-web-img.moonshot.cn/img/img.freepik.com/1328f671fbe8a1ef5b56f2776ee745dd5859959a.jpg',
        description: 'سماعات أذن لاسلكية فاخرة مع إلغاء الضوضاء النشط',
        rating: 4.7,
        isNew: false
    },
    {
        id: 'macbook-air',
        name: 'ماك بوك إير M2',
        price: 1299,
        category: 'electronics',
        brand: 'Apple',
        image: 'https://kimi-web-img.moonshot.cn/img/img.freepik.com/1b849f03bdb58146d46695fbd38431b5b742ddb0.jpg',
        description: 'لابتوب رفيع جداً مع شريحة M2 وعمر بطارية طوال اليوم',
        rating: 4.9,
        isNew: true
    },
    {
        id: 'wireless-charger',
        name: 'وسادة شحن لاسلكي',
        price: 49,
        category: 'electronics',
        brand: 'Belkin',
        image: 'https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/60c477edc58ad6321d178fa73f02cc7a16b9643d.jpg',
        description: 'شحن لاسلكي سريع لجميع الأجهزة المدعومة بتقنية Qi',
        rating: 4.5,
        isNew: false
    },
    {
        id: 'smart-watch',
        name: 'ساعة ذكية سيريز 9',
        price: 399,
        category: 'electronics',
        brand: 'Apple',
        image: 'https://kimi-web-img.moonshot.cn/img/thegreytechnologies.com/7894cde99667feaaa9a7e7c2447b5ce56c9d9c0c.png',
        description: 'ساعة ذكية متقدمة لتتبع الصحة واللياقة البدنية',
        rating: 4.6,
        isNew: true
    },
    {
        id: 'bluetooth-speaker',
        name: 'مكبر صوت بلوتوث محمول',
        price: 79,
        category: 'electronics',
        brand: 'JBL',
        image: 'https://kimi-web-img.moonshot.cn/img/thegreytechnologies.com/0bd2d6724f29ca320655647a66e67fae751f1f05.webp',
        description: 'مكبر صوت محمول مقاوم للماء مع عمر بطارية 12 ساعة',
        rating: 4.4,
        isNew: false
    },

    // الموضة
    {
        id: 'designer-dress-1',
        name: 'فستان أناقة مسائية',
        price: 299,
        category: 'fashion',
        brand: 'Chanel',
        image: 'https://kimi-web-img.moonshot.cn/img/hulaglobal.com/d8b55e38d79fd87a290182e80540b2b857e0b8ff.webp',
        description: 'فستان مسائي أنيق مثالي للمناسبات الخاصة',
        rating: 4.8,
        isNew: true
    },
    {
        id: 'luxury-handbag',
        name: 'حقيبة جلد فاخرة',
        price: 599,
        category: 'fashion',
        brand: 'Louis Vuitton',
        image: 'https://kimi-web-img.moonshot.cn/img/media.blackandwhite-ff.com/5bcc06399d91dcf29e0b437990bc79a65bca8725.gif',
        description: 'حقيبة جلد فاخرة بتصميم خالد',
        rating: 4.9,
        isNew: false
    },
    {
        id: 'designer-sneakers',
        name: 'حذاء رياضي مصمم',
        price: 450,
        category: 'fashion',
        brand: 'Balenciaga',
        image: 'https://kimi-web-img.moonshot.cn/img/www.darveys.com/776c252041693634243087e63ac11099a45f15bd.jpg',
        description: 'حذاء رياضي عالي الموضة مع تقنية الراحة',
        rating: 4.6,
        isNew: true
    },
    {
        id: 'silk-blouse',
        name: 'بلوزة حرير',
        price: 189,
        category: 'fashion',
        brand: 'Hermès',
        image: 'https://kimi-web-img.moonshot.cn/img/www.designscene.net/494c7c307625b6180b257d7bea04e0050669687c.jpg',
        description: 'بلوزة حرير فاخرة بتصميم كلاسيكي',
        rating: 4.7,
        isNew: false
    },
    {
        id: 'cashmere-sweater',
        name: 'سترة كشمير',
        price: 350,
        category: 'fashion',
        brand: 'Brunello Cucinelli',
        image: 'https://kimi-web-img.moonshot.cn/img/anneklein.com/3204c7d7249a25c7be12261d0f4b1e585744fdc5.jpg',
        description: 'سترة كشمير فاخرة للراحة القصوى',
        rating: 4.8,
        isNew: true
    },

    // المنزل والمعيشة
    {
        id: 'modern-sofa',
        name: 'أريكة قسمية حديثة',
        price: 2499,
        category: 'home',
        brand: 'West Elm',
        image: 'https://kimi-web-img.moonshot.cn/img/olivias.com/3944960df3d78a0479bdd364943f47a59a809679.jpg',
        description: 'أريكة قسمية معاصرة بقماش فاخر',
        rating: 4.7,
        isNew: true
    },
    {
        id: 'coffee-table',
        name: 'طاولة قهوة رخامية',
        price: 899,
        category: 'home',
        brand: 'CB2',
        image: 'https://kimi-web-img.moonshot.cn/img/res.cloudinary.com/7d699637fdca9f6ff91fb587164e40b830d03adf.jpg',
        description: 'طاولة قهوة أنيقة بسطح رخامي وقاعدة معدنية',
        rating: 4.6,
        isNew: false
    },
    {
        id: 'dining-set',
        name: 'طقم طعام حديث',
        price: 1599,
        category: 'home',
        brand: 'Article',
        image: 'https://kimi-web-img.moonshot.cn/img/mooreshomefurnishings.com/345ba667cab7ab444d9e85c552545ae5883d93ac.jpg',
        description: 'طقم طعام من 6 قطع بتصميم معاصر',
        rating: 4.8,
        isNew: true
    },
    {
        id: 'floor-lamp',
        name: 'مصباح أرضي مصمم',
        price: 299,
        category: 'home',
        brand: 'Flos',
        image: 'https://kimi-web-img.moonshot.cn/img/www.lovethispic.com/78bdf9681c784e268fb331dd40a4dea5a216679f.jpg',
        description: 'مصباح أرضي معماري قابل لتعديل الارتفاع',
        rating: 4.5,
        isNew: false
    },
    {
        id: 'wall-art',
        name: 'لوحة فن تجريدي',
        price: 199,
        category: 'home',
        brand: 'Saatchi Art',
        image: 'https://kimi-web-img.moonshot.cn/img/antonovich-design.com/f0047db418a838ce51bb3bf39c770f10a3d1f9eb.jpg',
        description: 'عمل فني تجريدي معاصر للمساحات الحديثة',
        rating: 4.4,
        isNew: true
    },
    {
        id: 'throw-pillows',
        name: 'وسائد زخرفية مصممة',
        price: 89,
        category: 'home',
        brand: 'Jonathan Adler',
        image: 'https://kimi-web-img.moonshot.cn/img/www.thewowstyle.com/dfa9e7cce0e787460e733287686395ee3063b291.jpg',
        description: 'طقم من 2 وسادة زخرفية بغطاء قابل للإزالة',
        rating: 4.3,
        isNew: false
    },

    // الجمال
    {
        id: 'luxury-skincare-set',
        name: 'مجموعة عناية بالبشرة الفاخرة',
        price: 450,
        category: 'beauty',
        brand: 'La Mer',
        image: 'https://kimi-web-img.moonshot.cn/img/cdn.thewirecutter.com/cadf185d0a687c72c5c4fa056a8bd2aaf26662ba.jpg',
        description: 'روتين عناية بالبشرة كامل مع مكونات فاخرة',
        rating: 4.9,
        isNew: true
    },
    {
        id: 'designer-fragrance',
        name: 'عطر مميز',
        price: 180,
        category: 'beauty',
        brand: 'Chanel',
        image: 'https://kimi-web-img.moonshot.cn/img/www.home-storage-solutions-101.com/9d1b85d183488206f4026d423c910f1debb69d37.jpg',
        description: 'عطر أيقوني بروائح زهرية وخشبية',
        rating: 4.8,
        isNew: false
    },
    {
        id: 'makeup-palette',
        name: 'لوحة مكياج احترافية',
        price: 125,
        category: 'beauty',
        brand: 'Charlotte Tilbury',
        image: 'https://kimi-web-img.moonshot.cn/img/www.bhg.com/930bbbdb9d2e6739b76b3a0d1f72e58df21b5a6e.jpg',
        description: 'لوحة ظلال عيون 12 لون لمظاهر متنوعة',
        rating: 4.7,
        isNew: true
    },

    // الرياضة واللياقة البدنية
    {
        id: 'yoga-mat-premium',
        name: 'حصيرة يوغا فاخرة',
        price: 89,
        category: 'sports',
        brand: 'Liforme',
        image: 'https://kimi-web-img.moonshot.cn/img/cdn1.epicgames.com/42dbbf9de37149cadf81803ad22ac723d782f571.png',
        description: 'حصيرة يوغا سميكة جداً مع دليل المحاذاة',
        rating: 4.6,
        isNew: false
    },
    {
        id: 'fitness-tracker',
        name: 'جهاز تتبع لياقة بدنية متقدم',
        price: 299,
        category: 'sports',
        brand: 'Garmin',
        image: 'https://kimi-web-img.moonshot.cn/img/supplymaster.store/772ffa623243eca40c39ed6b5fee6e43fdebd40e.jpg',
        description: 'جهاز تتبع لياقة بدنية بـ GPS ومراقبة معدل ضربات القلب',
        rating: 4.5,
        isNew: true
    },
    {
        id: 'running-shoes',
        name: 'حذاء ركض أداء عالي',
        price: 160,
        category: 'sports',
        brand: 'Nike',
        image: 'https://kimi-web-img.moonshot.cn/img/marvel-b1-cdn.bc0a.com/598d420ddfffe5abeb39cc9c2361502a8a85e1d3.jpg',
        description: 'حذاء ركض خفيف الوزن مع وسادة استجابة',
        rating: 4.4,
        isNew: false
    },

    // الإكسسوارات
    {
        id: 'luxury-watch',
        name: 'ساعة سويسرية فاخرة',
        price: 2500,
        category: 'accessories',
        brand: 'Rolex',
        image: 'https://kimi-web-img.moonshot.cn/img/i.ebayimg.com/7457e93bd521be30917f2b2680f375f6caf7e028.jpg',
        description: 'ساعة سويسرية خالدة بحركة أوتوماتيكية',
        rating: 4.9,
        isNew: false
    },
    {
        id: 'designer-sunglasses',
        name: 'نظارات شمسية مصممة',
        price: 350,
        category: 'accessories',
        brand: 'Gucci',
        image: 'https://kimi-web-img.moonshot.cn/img/img4.dhresource.com/88b68f41e22eb13763af65e492b8e45e4328b29b.jpg',
        description: 'نظارات شمسية أنيقة مع حماية من الأشعة فوق البنفسجية',
        rating: 4.7,
        isNew: true
    },
    {
        id: 'leather-wallet',
        name: 'محفظة جلد فاخرة',
        price: 180,
        category: 'accessories',
        brand: 'Montblanc',
        image: 'https://kimi-web-img.moonshot.cn/img/anneklein.com/3204c7d7249a25c7be12261d0f4b1e585744fdc5.jpg',
        description: 'محفظة جلد أصلي مع فتحات بطاقات متعددة',
        rating: 4.6,
        isNew: false
    },
    {
        id: 'gold-necklace',
        name: 'قلادة ذهب 18 قيراط',
        price: 1200,
        category: 'accessories',
        brand: 'Tiffany & Co.',
        image: 'https://kimi-web-img.moonshot.cn/img/i5.walmartimages.com/59399d2914ef6fcdf41df8cfd55abb1ca0933314.jpeg',
        description: 'قلادة ذهب أنيقة بتصميم كلاسيكي',
        rating: 4.8,
        isNew: true
    },
    {
        id: 'silk-scarf',
        name: 'وشاح حرير مصمم',
        price: 220,
        category: 'accessories',
        brand: 'Hermès',
        image: 'https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/302fc54eff01fb8cbe4fbf779484382f6060e5ff.jpg',
        description: 'وشاح حرير فاخر بنمط مميز',
        rating: 4.9,
        isNew: false
    },
    {
        id: 'cufflinks',
        name: 'أزرار أكمام فضة استرليني',
        price: 150,
        category: 'accessories',
        brand: 'David Yurman',
        image: 'https://kimi-web-img.moonshot.cn/img/www.sanfrandesign.com/1082f4e044af4ea6a6ed7bafbbe2b8d11c3f468a.jpg',
        description: 'أزرار أكمام فضة استرليني كلاسيكية للمناسبات الرسمية',
        rating: 4.5,
        isNew: true
    }
];

// Global variables for products page
let filteredProducts = [...products];
let currentFilters = {
    categories: [],
    priceRange: [0, 1000],
    search: '',
    sort: 'featured'
};

// Initialize products page
function initializeProductsPage() {
    displayProducts();
    initializeFilters();
    initializeSearch();
    checkURLParams();
}

// Display products in grid
function displayProducts() {
    const productsGrid = document.getElementById('products-grid');
    const loadingEl = document.getElementById('loading');
    const noResultsEl = document.getElementById('no-results');
    
    if (!productsGrid) return;
    
    // Show loading
    if (loadingEl) loadingEl.classList.remove('hidden');
    
    setTimeout(() => {
        if (loadingEl) loadingEl.classList.add('hidden');
        
        if (filteredProducts.length === 0) {
            productsGrid.innerHTML = '';
            if (noResultsEl) noResultsEl.classList.remove('hidden');
            return;
        }
        
        if (noResultsEl) noResultsEl.classList.add('hidden');
        
        productsGrid.innerHTML = filteredProducts.map(product => `
            <div class="card-hover bg-white rounded-2xl shadow-lg overflow-hidden stagger-animation">
                <div class="relative">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
                    ${product.isNew ? '<span class="absolute top-4 left-4 bg-sage text-white px-3 py-1 rounded-full text-sm font-semibold">New</span>' : ''}
                    <div class="absolute top-4 right-4">
                        <button onclick="toggleWishlist('${product.id}')" class="w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="p-6">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm text-gray-500 uppercase tracking-wide">${product.brand}</span>
                        <div class="flex items-center">
                            ${Array.from({length: 5}, (_, i) => `
                                <svg class="w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                                </svg>
                            `).join('')}
                            <span class="text-sm text-gray-500 ml-1">(${product.rating})</span>
                        </div>
                    </div>
                    <h3 class="text-xl font-semibold mb-2">${product.name}</h3>
                    <p class="text-gray-600 text-sm mb-4">${product.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-2xl font-bold text-sage">$${product.price}</span>
                        <button onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}')"
                                class="btn-primary text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all">
                            إضافة إلى السلة
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Update results count
        updateResultsCount();
        
        // Re-initialize animations for new elements
        setTimeout(() => {
            const newElements = document.querySelectorAll('.stagger-animation');
            if (newElements.length > 0) {
                anime({
                    targets: newElements,
                    opacity: [0, 1],
                    translateY: [30, 0],
                    delay: anime.stagger(100),
                    duration: 600,
                    easing: 'easeOutCubic'
                });
            }
        }, 100);
    }, 500);
}

// Initialize filters
function initializeFilters() {
    // Category filters
    const categoryCheckboxes = document.querySelectorAll('input[data-filter="category"]');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleCategoryFilter);
    });
    
    // Price range sliders
    const priceMinSlider = document.getElementById('price-min');
    const priceMaxSlider = document.getElementById('price-max');
    const priceMinValue = document.getElementById('price-min-value');
    const priceMaxValue = document.getElementById('price-max-value');
    
    if (priceMinSlider && priceMaxSlider) {
        priceMinSlider.addEventListener('input', handlePriceFilter);
        priceMaxSlider.addEventListener('input', handlePriceFilter);
    }
    
    // Sort dropdown
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
    
    // Clear filters button
    const clearFiltersBtn = document.getElementById('clear-filters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearAllFilters);
    }
    
    // View toggle buttons
    const gridViewBtn = document.getElementById('grid-view');
    const listViewBtn = document.getElementById('list-view');
    
    if (gridViewBtn) gridViewBtn.addEventListener('click', () => setViewMode('grid'));
    if (listViewBtn) listViewBtn.addEventListener('click', () => setViewMode('list'));
}

// Initialize search
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                currentFilters.search = e.target.value.toLowerCase();
                applyFilters();
            }, 300);
        });
    }
}

// Filter handlers
function handleCategoryFilter(e) {
    const category = e.target.value;
    const isChecked = e.target.checked;
    
    if (isChecked) {
        currentFilters.categories.push(category);
    } else {
        currentFilters.categories = currentFilters.categories.filter(c => c !== category);
    }
    
    applyFilters();
}

function handlePriceFilter() {
    const priceMin = parseInt(document.getElementById('price-min').value);
    const priceMax = parseInt(document.getElementById('price-max').value);
    
    // Update display values
    document.getElementById('price-min-value').textContent = priceMin;
    document.getElementById('price-max-value').textContent = priceMax;
    
    currentFilters.priceRange = [priceMin, priceMax];
    applyFilters();
}

function handleSort(e) {
    currentFilters.sort = e.target.value;
    applyFilters();
}

// Apply all filters
function applyFilters() {
    filteredProducts = products.filter(product => {
        // Category filter
        if (currentFilters.categories.length > 0 && !currentFilters.categories.includes(product.category)) {
            return false;
        }
        
        // Price range filter
        if (product.price < currentFilters.priceRange[0] || product.price > currentFilters.priceRange[1]) {
            return false;
        }
        
        // Search filter
        if (currentFilters.search && !product.name.toLowerCase().includes(currentFilters.search)) {
            return false;
        }
        
        return true;
    });
    
    // Apply sorting
    sortProducts();
    
    // Re-display products
    displayProducts();
}

// Sort products
function sortProducts() {
    switch (currentFilters.sort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.isNew - a.isNew);
            break;
        case 'featured':
        default:
            // Keep original order for featured
            break;
    }
}

// Clear all filters
function clearAllFilters() {
    // Reset filter state
    currentFilters = {
        categories: [],
        priceRange: [0, 1000],
        search: '',
        sort: 'featured'
    };
    
    // Reset UI
    document.querySelectorAll('input[data-filter="category"]').forEach(checkbox => {
        checkbox.checked = false;
        checkbox.nextElementSibling.classList.remove('bg-sage', 'text-white');
    });
    
    document.getElementById('price-min').value = 0;
    document.getElementById('price-max').value = 1000;
    document.getElementById('price-min-value').textContent = '0';
    document.getElementById('price-max-value').textContent = '1000';
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = 'featured';
    
    // Apply filters
    applyFilters();
}

// Update results count
function updateResultsCount() {
    const resultsCountEl = document.getElementById('results-count');
    if (resultsCountEl) {
        const count = filteredProducts.length;
        resultsCountEl.textContent = `Showing ${count} product${count !== 1 ? 's' : ''}`;
    }
}

// Set view mode (grid/list)
function setViewMode(mode) {
    const productsGrid = document.getElementById('products-grid');
    const gridViewBtn = document.getElementById('grid-view');
    const listViewBtn = document.getElementById('list-view');
    
    if (mode === 'grid') {
        productsGrid.className = 'product-grid';
        gridViewBtn.classList.add('text-sage', 'bg-sage/10');
        gridViewBtn.classList.remove('text-gray-400');
        listViewBtn.classList.remove('text-sage', 'bg-sage/10');
        listViewBtn.classList.add('text-gray-400');
    } else {
        productsGrid.className = 'space-y-4';
        listViewBtn.classList.add('text-sage', 'bg-sage/10');
        listViewBtn.classList.remove('text-gray-400');
        gridViewBtn.classList.remove('text-sage', 'bg-sage/10');
        gridViewBtn.classList.add('text-gray-400');
    }
}

// Check URL parameters for initial filters
function checkURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        const categoryCheckbox = document.querySelector(`input[value="${category}"]`);
        if (categoryCheckbox) {
            categoryCheckbox.checked = true;
            categoryCheckbox.nextElementSibling.classList.add('bg-sage', 'text-white');
            currentFilters.categories = [category];
            applyFilters();
        }
    }
}

// Wishlist functionality
function toggleWishlist(productId) {
    // This would typically interact with a backend service
    console.log('Toggle wishlist for product:', productId);
    
    // إظهار الإشعار
    showNotification('تم إضافته إلى قائمة الرغبات!');
}

// إظهار الإشعار
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-sage text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.remove('translate-x-full'), 100);
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 2000);
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-sage text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.remove('translate-x-full'), 100);
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 2000);
}

// Make functions globally available
window.toggleWishlist = toggleWishlist;
window.showNotification = showNotification;