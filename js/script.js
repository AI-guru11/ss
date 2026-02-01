// Initialize Lucide Icons
lucide.createIcons();

// ============================================
// CONFIGURATION - قابل للتعديل
// ============================================
const CONFIG = {
  whatsappNumber: '966500000000', // رقم الواتساب
  currency: {
    ar: 'ريال',
    en: 'SAR'
  },
  storageKeys: {
    cart: 'nextgen_cart',
    theme: 'nextgen_theme',
    lang: 'nextgen_lang'
  }
};

// ============================================
// STATE MANAGEMENT - إدارة الحالة
// ============================================
let currentStep = 1;
const totalSteps = 5;
let cart = [];
let currentLang = 'ar';
let currentTheme = 'dark';

// --- DATA: Services ---
const servicesData = [
  {
    id: 'branding'
    , icon: 'palette'
    , title: 'Brand Identity'
    , titleAr: 'الهوية البصرية'
    , desc: 'تصميم شعارات وهويات بصرية مميزة تعكس قيم علامتك.'
    , descFull: 'نحن لا نصمم مجرد شعارات، بل نبني هويات تجارية كاملة تتحدث بلسان علامتك. تتضمن العملية البحث، وتطوير المفهوم، واختيار الألوان والخطوط بدقة علمية.'
    , features: ['تصميم الشعار (Logo Design)', 'دليل الهوية (Brand Guidelines)', 'المطبوعات والقرطاسية', 'هوية منصات التواصل']
    , color: 'from-scarlet to-purple'
    }
  , {
    id: 'web'
    , icon: 'monitor'
    , title: 'Web Design'
    , titleAr: 'تصميم المواقع'
    , desc: 'تجارب رقمية تفاعلية بتصاميم عصرية وتقنيات متقدمة.'
    , descFull: 'نصمم مواقع إلكترونية تركز على تجربة المستخدم (UI/UX). مواقعنا متجاوبة مع جميع الشاشات وسريعة التحميل.'
    , features: ['تصميم واجهة المستخدم (UI/UX)', 'برمجة (Frontend)', 'متاجر إلكترونية', 'تحسين محركات البحث (SEO)']
    , color: 'from-aqua to-purple'
    }
  , {
    id: 'motion'
    , icon: 'video'
    , title: 'Motion Graphics'
    , titleAr: 'الموشن جرافيك'
    , desc: 'رسوم متحركة وفيديوهات إعلانية بجودة سينمائية.'
    , descFull: 'نحول الأفكار المعقدة إلى قصص مرئية جذابة ومتحركة. الفيديو هو الأداة الأقوى في التسويق الحديث.'
    , features: ['فيديوهات توضيحية', 'إعلانات السوشيال ميديا', 'تحريك الشعارات', 'مؤثرات بصرية (VFX)']
    , color: 'from-purple to-scarlet'
    }
, ];

// --- DATA: Portfolio ---
const portfolioData = [
  { id: 101, title: 'Brand Identity', titleAr: 'هوية بصرية لشركة تقنية', client: 'TechFuture Co.', year: '2024', image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&q=80', desc: 'إعادة تصميم شاملة للهوية البصرية لشركة رائدة في الذكاء الاصطناعي.' }
  , { id: 102, title: 'E-commerce UI', titleAr: 'تصميم متجر أثاث', client: 'Modern Home', year: '2023', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80', desc: 'تجربة تسوق سلسة تركز على عرض المنتجات بطريقة فنية.' }
  , { id: 103, title: 'Packaging Design', titleAr: 'تصميم تغليف قهوة', client: 'Bean & Brew', year: '2024', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80', desc: 'تصميم عبوات قهوة مختصة يعكس الفخامة وجودة المنتج.' }
];

// --- DATA: Products ---
const products = [
  { id: 1, name: 'Custom Neon Sign', nameAr: 'لافتة نيون مخصصة', category: 'neon', price: 450, oldPrice: 600, rating: 4.8, reviews: 124, badge: 'sale', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=400&q=80' }
  , { id: 2, name: 'Abstract Canvas Art', nameAr: 'لوحة كانفاس تجريدية', category: 'canvas', price: 320, rating: 4.5, reviews: 85, badge: 'new', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&q=80' }
  , { id: 3, name: 'Premium Roll-up', nameAr: 'ستاند رول أب فاخر', category: 'stands', price: 280, oldPrice: 350, rating: 4.9, reviews: 200, badge: 'sale', image: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?w=400&q=80' }
  , { id: 4, name: 'Corporate Mug', nameAr: 'مج هوية تجارية', category: 'gifts', price: 45, rating: 4.2, reviews: 40, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80' }
  , { id: 5, name: '3D LED Logo', nameAr: 'شعار نيون LED 3D', category: 'neon', price: 890, oldPrice: 1200, rating: 5.0, reviews: 15, badge: 'hot', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' }
];

let activeCategory = 'all';
let searchQuery = '';

// ============================================
// INITIALIZATION - التهيئة
// ============================================

// تحميل الإعدادات من localStorage
function loadSettings() {
  try {
    // تحميل اللغة
    const savedLang = localStorage.getItem(CONFIG.storageKeys.lang);
    if (savedLang && ['ar', 'en'].includes(savedLang)) {
      currentLang = savedLang;
      applyLanguage();
    }
    
    // تحميل الثيم
    const savedTheme = localStorage.getItem(CONFIG.storageKeys.theme);
    if (savedTheme && ['dark', 'light'].includes(savedTheme)) {
      currentTheme = savedTheme;
      if (currentTheme === 'light') {
        document.body.classList.add('light-mode');
      }
    }
  } catch (e) {
    console.warn('Could not load settings:', e);
  }
}

// تطبيق اللغة على العناصر
function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar][data-en]').forEach(el => {
    el.textContent = currentLang === 'ar' ? el.dataset.ar : el.dataset.en;
  });
  const langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.textContent = currentLang === 'ar' ? 'EN' : 'AR';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // تحميل البيانات المحفوظة
  loadSettings();
  loadCart();
  
  // عرض المحتوى
  renderServices();
  renderPortfolio();
  renderProducts('all');
  
  // تهيئة التفاعلات
  initBeforeAfter();
  init3DTilt();
  
  // تحديث واجهة السلة
  updateCartUI();
});

// --- RENDER FUNCTIONS ---
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  grid.innerHTML = '';
  servicesData.forEach(service => {
    const div = document.createElement('div');
    div.className = 'glass-card p-8 group hover:bg-white/5 cursor-pointer transition-all duration-300';
    div.onclick = () => openUniversalModal('service', service.id);
    div.innerHTML = `
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <i data-lucide="${service.icon}" class="w-7 h-7 text-white"></i>
            </div>
            <h3 class="text-2xl font-bold mb-3 group-hover:text-scarlet transition-colors">${currentLang === 'ar' ? service.titleAr : service.title}</h3>
            <p class="text-[var(--text-secondary)]">${service.desc}</p>
            <div class="mt-4 flex items-center text-sm font-bold text-aqua opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                <span>${currentLang === 'ar' ? 'عرض التفاصيل' : 'View Details'}</span>
                <i data-lucide="arrow-up-right" class="w-4 h-4 mx-1"></i>
            </div>
        `;
    grid.appendChild(div);
  });
  lucide.createIcons();
}

function renderPortfolio() {
  const gallery = document.getElementById('masonryGallery');
  if (!gallery) return;
  gallery.innerHTML = '';
  portfolioData.forEach(item => {
    const div = document.createElement('div');
    div.className = 'masonry-item glass-card overflow-hidden group cursor-pointer relative';
    div.onclick = () => openUniversalModal('project', item.id);
    div.innerHTML = `
            <div class="relative overflow-hidden">
                <img src="${item.image}" alt="${item.title}" class="w-full transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1">
                <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span class="text-aqua text-xs font-bold uppercase tracking-wider mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">${item.client}</span>
                    <h4 class="text-white font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">${currentLang === 'ar' ? item.titleAr : item.title}</h4>
                </div>
            </div>
        `;
    gallery.appendChild(div);
  });
}

function renderProducts(category = 'all') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  
  // تصفية المنتجات
  let filtered = products.filter(p => {
    const matchCategory = category === 'all' || p.category === category;
    const matchSearch = p.nameAr.includes(searchQuery) || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });
  
  // تطبيق الترتيب على النسخة المصفاة
  filtered = getSortedProducts(filtered);

  document.getElementById('resultCount').textContent = filtered.length;

  filtered.forEach(product => {
    let discountBadge = '';
    if (product.oldPrice) {
      const percent = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
      discountBadge = `<span class="absolute top-3 left-3 bg-scarlet text-white text-xs font-bold px-2 py-1 rounded-md z-10 sale-badge">-${percent}%</span>`;
    } else if (product.badge === 'new') {
      discountBadge = `<span class="absolute top-3 left-3 bg-aqua text-dark text-xs font-bold px-2 py-1 rounded-md z-10">جديد</span>`;
    } else if (product.badge === 'hot') {
      discountBadge = `<span class="absolute top-3 left-3 bg-purple text-white text-xs font-bold px-2 py-1 rounded-md z-10">HOT</span>`;
    }

    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
      starsHTML += `<i data-lucide="star" class="w-3 h-3 ${i <= Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}"></i>`;
    }

    const card = document.createElement('div');
    // Updated classNames for 72vw width
    card.className = 'horizontal-item glass-card overflow-hidden group product-card tilt-card relative flex flex-col h-[400px]';
    card.innerHTML = `
            <div class="relative overflow-hidden h-64 bg-black/20">
                ${discountBadge}
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                <div class="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button onclick="addToCart(${product.id})" class="bg-white text-dark p-3 rounded-full hover:bg-scarlet hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300" title="أضف للسلة"><i data-lucide="shopping-cart" class="w-5 h-5"></i></button>
                    <button onclick="openModal(${product.id})" class="bg-white text-dark p-3 rounded-full hover:bg-aqua hover:text-dark transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75" title="عرض التفاصيل"><i data-lucide="eye" class="w-5 h-5"></i></button>
                </div>
            </div>
            <div class="p-5 flex flex-col flex-grow">
                <div class="text-xs text-[var(--text-secondary)] mb-2 uppercase tracking-wider">${product.category}</div>
                <h3 class="text-lg font-bold mb-2 line-clamp-1 group-hover:text-scarlet transition-colors">${currentLang === 'ar' ? product.nameAr : product.name}</h3>
                <div class="flex items-center gap-1 mb-3"><div class="flex">${starsHTML}</div><span class="text-xs text-[var(--text-secondary)]">(${product.reviews})</span></div>
                <div class="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
                    <div class="flex flex-col">
                        ${product.oldPrice ? `<span class="text-xs text-[var(--text-secondary)] line-through">${product.oldPrice}</span>` : ''}
                        <span class="text-xl font-bold text-aqua">${product.price} <small class="text-xs">ريال</small></span>
                    </div>
                    <button onclick="addToCart(${product.id})" class="text-sm font-bold border-b-2 border-scarlet pb-0.5 hover:text-scarlet transition-colors">${currentLang === 'ar' ? 'أضف للسلة' : 'Add to Cart'}</button>
                </div>
            </div>
        `;
    grid.appendChild(card);
  });
  lucide.createIcons();
  init3DTilt();
}

// --- MODAL LOGIC ---
function openUniversalModal(type, id) {
  const modal = document.getElementById('universalModal');
  const imageEl = document.getElementById('uniModalImage');
  const titleEl = document.getElementById('uniModalTitle');
  const descEl = document.getElementById('uniModalDesc');
  const featuresEl = document.getElementById('uniModalFeatures');
  const metaEl = document.getElementById('uniModalMeta');
  const overlayTitle = document.getElementById('uniModalOverlayTitle');
  const subtitle = document.getElementById('uniModalSubtitle');

  let data;
  featuresEl.classList.add('hidden');
  metaEl.classList.add('hidden');
  metaEl.classList.remove('grid');

  if (type === 'service') {
    data = servicesData.find(s => s.id === id);
    if (!data) return;
    imageEl.src = `https://source.unsplash.com/random/800x600/?${data.title}`;
    titleEl.textContent = currentLang === 'ar' ? data.titleAr : data.title;
    descEl.textContent = data.descFull;
    subtitle.textContent = 'SERVICE';
    overlayTitle.textContent = currentLang === 'ar' ? data.titleAr : data.title;
    featuresEl.innerHTML = `<h4 class="font-bold text-white mb-4 border-b border-white/10 pb-2">${currentLang === 'ar' ? 'ماذا نقدم؟' : 'What is included?'}</h4>`;
    data.features.forEach(feat => {
      featuresEl.innerHTML += `<div class="flex items-center gap-3 text-[var(--text-secondary)]"><i data-lucide="check-circle" class="w-5 h-5 text-aqua"></i><span>${feat}</span></div>`;
    });
    featuresEl.classList.remove('hidden');

  } else if (type === 'project') {
    data = portfolioData.find(p => p.id === id);
    if (!data) return;
    imageEl.src = data.image;
    titleEl.textContent = currentLang === 'ar' ? data.titleAr : data.title;
    descEl.textContent = data.desc;
    subtitle.textContent = 'PROJECT';
    overlayTitle.textContent = data.client;
    document.getElementById('metaClient').textContent = data.client;
    document.getElementById('metaYear').textContent = data.year;
    metaEl.classList.remove('hidden');
    metaEl.classList.add('grid');
  }

  modal.classList.add('modal-open');
  lucide.createIcons();
}

function closeUniversalModal() {
  document.getElementById('universalModal').classList.remove('modal-open');
}

function openModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const modal = document.getElementById('productModal');
  document.getElementById('modalImage').src = product.image;
  document.getElementById('modalTitle').textContent = currentLang === 'ar' ? product.nameAr : product.name;
  document.getElementById('modalCategory').textContent = product.category;
  document.getElementById('modalPrice').textContent = `${product.price} ${currentLang === 'ar' ? 'ريال' : 'SAR'}`;
  const badgeEl = document.getElementById('modalBadge');
  badgeEl.innerHTML = '';
  if (product.oldPrice) {
    const percent = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    badgeEl.innerHTML = `<span class="bg-scarlet text-white text-xs font-bold px-3 py-1 rounded-md shadow-lg">-${percent}%</span>`;
  }
  const oldPriceEl = document.getElementById('modalOldPrice');
  if (product.oldPrice) {
    oldPriceEl.textContent = `${product.oldPrice} ${currentLang === 'ar' ? 'ريال' : 'SAR'}`;
    oldPriceEl.classList.remove('hidden');
  } else {
    oldPriceEl.classList.add('hidden');
  }
  let starsHTML = '';
  for (let i = 1; i <= 5; i++) {
    starsHTML += `<i data-lucide="star" class="w-4 h-4 ${i <= Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}"></i>`;
  }
  document.getElementById('modalStars').innerHTML = starsHTML;
  document.getElementById('modalReviews').textContent = `(${product.reviews} ${currentLang === 'ar' ? 'تقييم' : 'reviews'})`;
  const addBtn = document.getElementById('modalAddToCartBtn');
  addBtn.onclick = function () { addToCart(product.id);
    closeModal(); };
  modal.classList.add('modal-open');
  lucide.createIcons();
}

function closeModal() {
  document.getElementById('productModal').classList.remove('modal-open');
}

// ============================================
// CART SYSTEM - نظام السلة المحسّن
// ============================================

// تحميل السلة من localStorage
function loadCart() {
  try {
    const savedCart = localStorage.getItem(CONFIG.storageKeys.cart);
    if (savedCart) {
      cart = JSON.parse(savedCart);
    }
  } catch (e) {
    console.warn('Could not load cart from localStorage:', e);
    cart = [];
  }
}

// حفظ السلة في localStorage
function saveCart() {
  try {
    localStorage.setItem(CONFIG.storageKeys.cart, JSON.stringify(cart));
  } catch (e) {
    console.warn('Could not save cart to localStorage:', e);
  }
}

// إضافة منتج للسلة مع دعم الكمية
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  // البحث عن المنتج في السلة
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
    showNotification(currentLang === 'ar' ? `تم زيادة الكمية (${existingItem.quantity})` : `Quantity increased (${existingItem.quantity})`);
  } else {
    cart.push({ ...product, quantity: 1 });
    showNotification(currentLang === 'ar' ? 'تمت الإضافة للسلة' : 'Added to cart');
  }
  
  saveCart();
  updateCartUI();
}

// إزالة منتج من السلة
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
  showNotification(currentLang === 'ar' ? 'تم الحذف من السلة' : 'Removed from cart');
}

// تحديث واجهة السلة
function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartCount').classList.toggle('hidden', count === 0);
  document.getElementById('floatingCartCount').textContent = count;
  document.getElementById('cartTotal').textContent = `${total} ${CONFIG.currency[currentLang]}`;
  
  const floatingCart = document.getElementById('floatingCart');
  if (count > 0) {
    floatingCart.classList.remove('hidden');
    setTimeout(() => floatingCart.classList.remove('translate-y-full', 'opacity-0'), 10);
  } else {
    floatingCart.classList.add('translate-y-full', 'opacity-0');
    setTimeout(() => floatingCart.classList.add('hidden'), 300);
  }
}

function toggleCart() {
  const floatingCart = document.getElementById('floatingCart');
  floatingCart.classList.toggle('translate-y-full');
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    showNotification(currentLang === 'ar' ? 'السلة فارغة' : 'Cart is empty');
    return;
  }
  
  const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const items = cart.map(item => {
    const name = currentLang === 'ar' ? item.nameAr : item.name;
    const qty = item.quantity || 1;
    return qty > 1 ? `${name} (×${qty})` : name;
  }).join(', ');
  
  const currency = CONFIG.currency[currentLang];
  const message = currentLang === 'ar' 
    ? `مرحباً، أرغب في طلب المنتجات التالية:\n${items}\n\nالإجمالي: ${total} ${currency}` 
    : `Hello, I would like to order:\n${items}\n\nTotal: ${total} ${currency}`;
  
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
}

function showNotification(message) {
  const notif = document.createElement('div');
  notif.className = 'fixed top-24 right-6 z-50 glass-card px-6 py-4 bg-scarlet/90 text-white font-bold rounded-2xl transform translate-x-full transition-transform duration-300';
  notif.textContent = message;
  document.body.appendChild(notif);
  setTimeout(() => notif.classList.remove('translate-x-full'), 100);
  setTimeout(() => { notif.classList.add('translate-x-full');
    setTimeout(() => notif.remove(), 300); }, 2000);
}

function filterProducts(category) {
  activeCategory = category; // تحديث الفئة النشطة
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.filter === category) tab.classList.add('active');
  });
  renderProducts(category);
}

function handleSearch() {
  searchQuery = document.getElementById('searchInput').value;
  renderProducts(activeCategory);
}

// متغير لتتبع طريقة الترتيب الحالية
let currentSortMethod = 'default';

function sortProducts(method) {
  currentSortMethod = method;
  renderProducts(activeCategory);
}

// دالة مساعدة للحصول على المنتجات مرتبة
function getSortedProducts(productsArray) {
  const sorted = [...productsArray]; // نسخة جديدة
  if (currentSortMethod === 'price-low') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (currentSortMethod === 'price-high') {
    sorted.sort((a, b) => b.price - a.price);
  } else {
    sorted.sort((a, b) => a.id - b.id);
  }
  return sorted;
}

// 3D Tilt
function init3DTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)');
  });
}

// Before/After Slider
function initBeforeAfter() {
  const container = document.getElementById('beforeAfter');
  if (!container) return;
  const afterImage = document.getElementById('afterImage');
  const handle = document.getElementById('sliderHandle');
  let isDragging = false;
  const updateSlider = (x) => {
    const rect = container.getBoundingClientRect();
    let percentage = ((x - rect.left) / rect.width) * 100;
    percentage = Math.max(0, Math.min(100, percentage));
    afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
    handle.style.left = `${percentage}%`;
  };
  handle.addEventListener('mousedown', () => isDragging = true);
  document.addEventListener('mouseup', () => isDragging = false);
  document.addEventListener('mousemove', (e) => { if (isDragging) updateSlider(e.clientX); });
  handle.addEventListener('touchstart', () => isDragging = true);
  document.addEventListener('touchend', () => isDragging = false);
  document.addEventListener('touchmove', (e) => { if (isDragging) updateSlider(e.touches[0].clientX); });
}

// Theme/Language Toggles
function toggleTheme() {
  document.body.classList.toggle('light-mode');
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  // حفظ الثيم
  try {
    localStorage.setItem(CONFIG.storageKeys.theme, currentTheme);
  } catch (e) {
    console.warn('Could not save theme:', e);
  }
}

function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  applyLanguage();
  
  // حفظ اللغة
  try {
    localStorage.setItem(CONFIG.storageKeys.lang, currentLang);
  } catch (e) {
    console.warn('Could not save language:', e);
  }
  
  // إعادة عرض المحتوى
  renderServices();
  renderPortfolio();
  renderProducts(activeCategory);
  updateCartUI();
}

// Wizard Logic (Simplified)
function nextStep() {
  const currentStepEl = document.querySelector(`.wizard-step[data-step="${currentStep}"]`);
  const required = currentStepEl.querySelectorAll('[required]');
  let valid = true;
  required.forEach(f => { if (!f.value) { valid = false;
      f.classList.add('border-scarlet'); } else f.classList.remove('border-scarlet'); });
  if (!valid) { showNotification(currentLang === 'ar' ? 'الحقول مطلوبة' : 'Required fields'); return; }
  if (currentStep < totalSteps) { currentStep++;
    updateProgress(); }
}

function prevStep() { if (currentStep > 1) { currentStep--;
    updateProgress(); } }

function updateProgress() {
  document.getElementById('progressBar').style.width = `${((currentStep - 1) / (totalSteps - 1)) * 100}%`;
  document.querySelectorAll('.wizard-step').forEach((s, i) => s.classList.toggle('hidden', i + 1 !== currentStep));
  document.querySelectorAll('.progress-step').forEach((s, i) => s.classList.toggle('active', i + 1 <= currentStep));
  document.getElementById('prevBtn').classList.toggle('hidden', currentStep === 1);
  document.getElementById('nextBtn').classList.toggle('hidden', currentStep === totalSteps);
  document.getElementById('submitBtn').classList.toggle('hidden', currentStep !== totalSteps);
}

function handleWizardSubmit(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const msg = `New Request:\nType: ${data.projectType}\nName: ${data.name}`;
  window.open(`https://wa.me/966500000000?text=${encodeURIComponent(msg)}`, '_blank');
}
