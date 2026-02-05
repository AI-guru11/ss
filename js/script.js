/**
 * NEXTGEN Creative Agency - Enhanced JavaScript
 * Version 2.0 | ES6+ Clean Code Architecture
 * ============================================
 */

// ============================================
// CONFIGURATION MODULE
// ============================================
const CONFIG = Object.freeze({
  whatsappNumber: '966500000000',
  currency: { ar: 'ريال', en: 'SAR' },
  storageKeys: {
    cart: 'nextgen_cart',
    theme: 'nextgen_theme',
    lang: 'nextgen_lang'
  },
  animation: {
    duration: 300,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
  },
  toast: {
    duration: 3000,
    maxVisible: 5
  }
});

// ============================================
// STATE MANAGEMENT (Reactive Store)
// ============================================
const createStore = (initialState) => {
  let state = { ...initialState };
  const listeners = new Set();

  return {
    getState: () => ({ ...state }),
    setState: (newState) => {
      state = { ...state, ...newState };
      listeners.forEach(listener => listener(state));
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
};

const store = createStore({
  currentStep: 1,
  totalSteps: 5,
  cart: [],
  currentLang: 'ar',
  currentTheme: 'dark',
  activeCategory: 'all',
  searchQuery: '',
  sortMethod: 'default'
});

// ============================================
// DATA LAYER
// ============================================
const DATA = {
  services: [
    {
      id: 'branding',
      icon: 'palette',
      title: { en: 'Brand Identity', ar: 'الهوية البصرية' },
      desc: {
        ar: 'تصميم شعارات وهويات بصرية مميزة تعكس قيم علامتك.',
        en: 'Design distinctive logos and visual identities that reflect your brand values.'
      },
      descFull: {
        ar: 'نحن لا نصمم مجرد شعارات، بل نبني هويات تجارية كاملة تتحدث بلسان علامتك. تتضمن العملية البحث، وتطوير المفهوم، واختيار الألوان والخطوط بدقة علمية.',
        en: 'We don\'t just design logos, we build complete brand identities that speak your brand\'s language. The process includes research, concept development, and scientific selection of colors and fonts.'
      },
      features: {
        ar: ['تصميم الشعار (Logo Design)', 'دليل الهوية (Brand Guidelines)', 'المطبوعات والقرطاسية', 'هوية منصات التواصل'],
        en: ['Logo Design', 'Brand Guidelines', 'Print & Stationery', 'Social Media Identity']
      },
      color: 'from-scarlet to-purple'
    },
    {
      id: 'web',
      icon: 'monitor',
      title: { en: 'Web Design', ar: 'تصميم المواقع' },
      desc: {
        ar: 'تجارب رقمية تفاعلية بتصاميم عصرية وتقنيات متقدمة.',
        en: 'Interactive digital experiences with modern designs and advanced technologies.'
      },
      descFull: {
        ar: 'نصمم مواقع إلكترونية تركز على تجربة المستخدم (UI/UX). مواقعنا متجاوبة مع جميع الشاشات وسريعة التحميل.',
        en: 'We design websites focused on user experience (UI/UX). Our sites are responsive across all screens and fast-loading.'
      },
      features: {
        ar: ['تصميم واجهة المستخدم (UI/UX)', 'برمجة (Frontend)', 'متاجر إلكترونية', 'تحسين محركات البحث (SEO)'],
        en: ['UI/UX Design', 'Frontend Development', 'E-commerce', 'SEO Optimization']
      },
      color: 'from-aqua to-purple'
    },
    {
      id: 'motion',
      icon: 'video',
      title: { en: 'Motion Graphics', ar: 'الموشن جرافيك' },
      desc: {
        ar: 'رسوم متحركة وفيديوهات إعلانية بجودة سينمائية.',
        en: 'Animated graphics and advertising videos with cinematic quality.'
      },
      descFull: {
        ar: 'نحول الأفكار المعقدة إلى قصص مرئية جذابة ومتحركة. الفيديو هو الأداة الأقوى في التسويق الحديث.',
        en: 'We transform complex ideas into engaging animated visual stories. Video is the most powerful tool in modern marketing.'
      },
      features: {
        ar: ['فيديوهات توضيحية', 'إعلانات السوشيال ميديا', 'تحريك الشعارات', 'مؤثرات بصرية (VFX)'],
        en: ['Explainer Videos', 'Social Media Ads', 'Logo Animation', 'VFX Effects']
      },
      color: 'from-purple to-scarlet'
    }
  ],

  portfolio: [
    {
      id: 101,
      title: { en: 'Brand Identity', ar: 'هوية بصرية لشركة تقنية' },
      client: 'TechFuture Co.',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&q=80',
      desc: {
        ar: 'إعادة تصميم شاملة للهوية البصرية لشركة رائدة في الذكاء الاصطناعي.',
        en: 'Complete visual identity redesign for a leading AI company.'
      }
    },
    {
      id: 102,
      title: { en: 'E-commerce UI', ar: 'تصميم متجر أثاث' },
      client: 'Modern Home',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
      desc: {
        ar: 'تجربة تسوق سلسة تركز على عرض المنتجات بطريقة فنية.',
        en: 'Smooth shopping experience focused on artistic product display.'
      }
    },
    {
      id: 103,
      title: { en: 'Packaging Design', ar: 'تصميم تغليف قهوة' },
      client: 'Bean & Brew',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80',
      desc: {
        ar: 'تصميم عبوات قهوة مختصة يعكس الفخامة وجودة المنتج.',
        en: 'Specialty coffee packaging design reflecting luxury and product quality.'
      }
    }
  ],

  products: [
    {
      id: 1,
      name: { en: 'Custom Neon Sign', ar: 'لافتة نيون مخصصة' },
      category: 'neon',
      price: 450,
      oldPrice: 600,
      rating: 4.8,
      reviews: 124,
      badge: 'sale',
      image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=400&q=80'
    },
    {
      id: 2,
      name: { en: 'Abstract Canvas Art', ar: 'لوحة كانفاس تجريدية' },
      category: 'canvas',
      price: 320,
      rating: 4.5,
      reviews: 85,
      badge: 'new',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&q=80'
    },
    {
      id: 3,
      name: { en: 'Premium Roll-up', ar: 'ستاند رول أب فاخر' },
      category: 'stands',
      price: 280,
      oldPrice: 350,
      rating: 4.9,
      reviews: 200,
      badge: 'sale',
      image: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?w=400&q=80'
    },
    {
      id: 4,
      name: { en: 'Corporate Mug', ar: 'مج هوية تجارية' },
      category: 'gifts',
      price: 45,
      rating: 4.2,
      reviews: 40,
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80'
    },
    {
      id: 5,
      name: { en: '3D LED Logo', ar: 'شعار نيون LED 3D' },
      category: 'neon',
      price: 890,
      oldPrice: 1200,
      rating: 5.0,
      reviews: 15,
      badge: 'hot',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80'
    }
  ]
};

// ============================================
// UTILITY FUNCTIONS
// ============================================
const Utils = {
  /**
   * Safely get element by ID
   */
  $(id) {
    return document.getElementById(id);
  },

  /**
   * Query selector shorthand
   */
  $$(selector, parent = document) {
    return parent.querySelectorAll(selector);
  },

  /**
   * Debounce function for performance
   */
  debounce(fn, delay = 300) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  },

  /**
   * Throttle function for scroll events
   */
  throttle(fn, limit = 100) {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  /**
   * Safe localStorage operations
   */
  storage: {
    get(key, defaultValue = null) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
      } catch {
        console.warn(`Storage get error for key: ${key}`);
        return defaultValue;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        console.warn(`Storage set error for key: ${key}`);
        return false;
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
        return true;
      } catch {
        return false;
      }
    }
  },

  /**
   * Generate star rating HTML
   */
  generateStars(rating, size = 3) {
    return Array.from({ length: 5 }, (_, i) => {
      const filled = i < Math.round(rating);
      return `<i data-lucide="star" class="w-${size} h-${size} ${filled ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}"></i>`;
    }).join('');
  },

  /**
   * Calculate discount percentage
   */
  calcDiscount(oldPrice, newPrice) {
    return Math.round(((oldPrice - newPrice) / oldPrice) * 100);
  },

  /**
   * Format price with currency
   */
  formatPrice(price, lang = 'ar') {
    return `${price} ${CONFIG.currency[lang]}`;
  },

  /**
   * Get localized text
   */
  t(obj, lang) {
    if (typeof obj === 'string') return obj;
    return obj?.[lang] || obj?.ar || obj?.en || '';
  },

  /**
   * Smooth scroll to section
   */
  scrollTo(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
};

// ============================================
// TOAST NOTIFICATION SYSTEM
// ============================================
const Toast = (() => {
  let container = null;
  const toasts = [];

  const icons = {
    success: 'check-circle',
    error: 'x-circle',
    warning: 'alert-triangle',
    info: 'info'
  };

  const createContainer = () => {
    if (container) return container;
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('role', 'region');
    container.setAttribute('aria-label', 'Notifications');
    document.body.appendChild(container);
    return container;
  };

  const show = (message, type = 'info', duration = CONFIG.toast.duration) => {
    createContainer();

    // Remove excess toasts
    while (toasts.length >= CONFIG.toast.maxVisible) {
      const oldToast = toasts.shift();
      oldToast?.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
      <i data-lucide="${icons[type]}" class="toast-icon"></i>
      <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);
    toasts.push(toast);

    // Initialize Lucide icon
    if (window.lucide) lucide.createIcons({ nodes: [toast] });

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Auto remove
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
        const index = toasts.indexOf(toast);
        if (index > -1) toasts.splice(index, 1);
      }, 500);
    }, duration);

    return toast;
  };

  return {
    success: (msg, duration) => show(msg, 'success', duration),
    error: (msg, duration) => show(msg, 'error', duration),
    warning: (msg, duration) => show(msg, 'warning', duration),
    info: (msg, duration) => show(msg, 'info', duration)
  };
})();

// ============================================
// LANGUAGE MODULE
// ============================================
const Language = (() => {
  const apply = (lang) => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update all translatable elements
    Utils.$$('[data-ar][data-en]').forEach(el => {
      el.textContent = lang === 'ar' ? el.dataset.ar : el.dataset.en;
    });

    // Update lang button
    const langBtn = Utils.$('langBtn');
    if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'AR';

    // Update search placeholder
    const searchInput = Utils.$('searchInput');
    if (searchInput) {
      searchInput.placeholder = lang === 'ar' ? 'ابحث عن منتج...' : 'Search products...';
    }
  };

  const toggle = () => {
    const state = store.getState();
    const newLang = state.currentLang === 'ar' ? 'en' : 'ar';

    store.setState({ currentLang: newLang });
    Utils.storage.set(CONFIG.storageKeys.lang, newLang);
    apply(newLang);

    // Re-render dynamic content
    Render.services();
    Render.portfolio();
    Render.products();
    Cart.updateUI();

    Toast.success(newLang === 'ar' ? 'تم تغيير اللغة للعربية' : 'Language changed to English');
  };

  const load = () => {
    const savedLang = Utils.storage.get(CONFIG.storageKeys.lang, 'ar');
    if (['ar', 'en'].includes(savedLang)) {
      store.setState({ currentLang: savedLang });
      apply(savedLang);
    }
  };

  return { apply, toggle, load };
})();

// ============================================
// THEME MODULE
// ============================================
const Theme = (() => {
  const apply = (theme) => {
    document.body.classList.toggle('light-mode', theme === 'light');
  };

  const toggle = () => {
    const state = store.getState();
    const newTheme = state.currentTheme === 'dark' ? 'light' : 'dark';

    store.setState({ currentTheme: newTheme });
    Utils.storage.set(CONFIG.storageKeys.theme, newTheme);
    apply(newTheme);

    const { currentLang } = store.getState();
    Toast.success(
      newTheme === 'dark'
        ? (currentLang === 'ar' ? 'الوضع الداكن' : 'Dark Mode')
        : (currentLang === 'ar' ? 'الوضع الفاتح' : 'Light Mode')
    );
  };

  const load = () => {
    const savedTheme = Utils.storage.get(CONFIG.storageKeys.theme, 'dark');
    if (['dark', 'light'].includes(savedTheme)) {
      store.setState({ currentTheme: savedTheme });
      apply(savedTheme);
    }
  };

  return { apply, toggle, load };
})();

// ============================================
// CART MODULE
// ============================================
const Cart = (() => {
  const load = () => {
    const savedCart = Utils.storage.get(CONFIG.storageKeys.cart, []);
    store.setState({ cart: savedCart });
  };

  const save = () => {
    const { cart } = store.getState();
    Utils.storage.set(CONFIG.storageKeys.cart, cart);
  };

  const add = (productId) => {
    const product = DATA.products.find(p => p.id === productId);
    if (!product) return;

    const { cart, currentLang } = store.getState();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
      Toast.success(
        currentLang === 'ar'
          ? `تم زيادة الكمية (${existingItem.quantity})`
          : `Quantity increased (${existingItem.quantity})`
      );
    } else {
      cart.push({ ...product, quantity: 1 });
      Toast.success(
        currentLang === 'ar' ? 'تمت الإضافة للسلة' : 'Added to cart'
      );
    }

    store.setState({ cart: [...cart] });
    save();
    updateUI();
  };

  const remove = (productId) => {
    const { cart, currentLang } = store.getState();
    const newCart = cart.filter(item => item.id !== productId);

    store.setState({ cart: newCart });
    save();
    updateUI();

    Toast.info(
      currentLang === 'ar' ? 'تم الحذف من السلة' : 'Removed from cart'
    );
  };

  const updateUI = () => {
    const { cart, currentLang } = store.getState();

    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

    // Update cart count badges
    const cartCount = Utils.$('cartCount');
    const floatingCartCount = Utils.$('floatingCartCount');
    const cartTotal = Utils.$('cartTotal');
    const floatingCart = Utils.$('floatingCart');

    if (cartCount) {
      cartCount.textContent = count;
      cartCount.classList.toggle('hidden', count === 0);
    }

    if (floatingCartCount) {
      floatingCartCount.textContent = count;
    }

    if (cartTotal) {
      cartTotal.textContent = Utils.formatPrice(total, currentLang);
    }

    if (floatingCart) {
      if (count > 0) {
        floatingCart.classList.remove('hidden');
        requestAnimationFrame(() => {
          floatingCart.classList.remove('translate-y-full', 'opacity-0');
        });
      } else {
        floatingCart.classList.add('translate-y-full', 'opacity-0');
        setTimeout(() => floatingCart.classList.add('hidden'), 300);
      }
    }
  };

  const checkout = () => {
    const { cart, currentLang } = store.getState();

    if (cart.length === 0) {
      Toast.warning(currentLang === 'ar' ? 'السلة فارغة' : 'Cart is empty');
      return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const items = cart.map(item => {
      const name = Utils.t(item.name, currentLang);
      const qty = item.quantity || 1;
      return qty > 1 ? `${name} (×${qty})` : name;
    }).join(', ');

    const currency = CONFIG.currency[currentLang];
    const message = currentLang === 'ar'
      ? `مرحباً، أرغب في طلب المنتجات التالية:\n${items}\n\nالإجمالي: ${total} ${currency}`
      : `Hello, I would like to order:\n${items}\n\nTotal: ${total} ${currency}`;

    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const toggle = () => {
    const floatingCart = Utils.$('floatingCart');
    if (floatingCart) {
      floatingCart.classList.toggle('translate-y-full');
    }
  };

  return { load, save, add, remove, updateUI, checkout, toggle };
})();

// ============================================
// RENDER MODULE
// ============================================
const Render = (() => {
  const services = () => {
    const grid = Utils.$('servicesGrid');
    if (!grid) return;

    const { currentLang } = store.getState();

    grid.innerHTML = DATA.services.map((service, index) => `
      <div class="glass-card p-8 group hover:bg-white/5 cursor-pointer transition-all duration-300 animate-fade-in-up delay-${(index + 1) * 100}"
           onclick="Modal.openUniversal('service', '${service.id}')"
           tabindex="0"
           role="button"
           aria-label="${Utils.t(service.title, currentLang)}">
        <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
          <i data-lucide="${service.icon}" class="w-7 h-7 text-white"></i>
        </div>
        <h3 class="text-2xl font-bold mb-3 group-hover:text-scarlet transition-colors">
          ${Utils.t(service.title, currentLang)}
        </h3>
        <p class="text-[var(--text-secondary)]">${Utils.t(service.desc, currentLang)}</p>
        <div class="mt-4 flex items-center text-sm font-bold text-aqua opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
          <span>${currentLang === 'ar' ? 'عرض التفاصيل' : 'View Details'}</span>
          <i data-lucide="arrow-up-right" class="w-4 h-4 mx-1"></i>
        </div>
      </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
  };

  const portfolio = () => {
    const gallery = Utils.$('masonryGallery');
    if (!gallery) return;

    const { currentLang } = store.getState();

    gallery.innerHTML = DATA.portfolio.map(item => `
      <div class="masonry-item glass-card overflow-hidden group cursor-pointer relative"
           onclick="Modal.openUniversal('project', ${item.id})"
           tabindex="0"
           role="button"
           aria-label="${Utils.t(item.title, currentLang)}">
        <div class="relative overflow-hidden">
          <img src="${item.image}"
               alt="${Utils.t(item.title, currentLang)}"
               class="w-full transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
               loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
            <span class="text-aqua text-xs font-bold uppercase tracking-wider mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
              ${item.client}
            </span>
            <h4 class="text-white font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
              ${Utils.t(item.title, currentLang)}
            </h4>
          </div>
        </div>
      </div>
    `).join('');
  };

  const products = () => {
    const grid = Utils.$('productsGrid');
    if (!grid) return;

    const { currentLang, activeCategory, searchQuery, sortMethod } = store.getState();

    // Filter products
    let filtered = DATA.products.filter(p => {
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      const name = Utils.t(p.name, currentLang).toLowerCase();
      const matchSearch = name.includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });

    // Sort products
    filtered = sortProducts(filtered, sortMethod);

    // Update count
    const resultCount = Utils.$('resultCount');
    if (resultCount) resultCount.textContent = filtered.length;

    grid.innerHTML = filtered.map(product => {
      const name = Utils.t(product.name, currentLang);
      let badgeHTML = '';

      if (product.oldPrice) {
        const percent = Utils.calcDiscount(product.oldPrice, product.price);
        badgeHTML = `<span class="absolute top-3 left-3 bg-scarlet text-white text-xs font-bold px-2 py-1 rounded-md z-10 sale-badge">-${percent}%</span>`;
      } else if (product.badge === 'new') {
        badgeHTML = `<span class="absolute top-3 left-3 bg-aqua text-dark text-xs font-bold px-2 py-1 rounded-md z-10">${currentLang === 'ar' ? 'جديد' : 'NEW'}</span>`;
      } else if (product.badge === 'hot') {
        badgeHTML = `<span class="absolute top-3 left-3 bg-purple text-white text-xs font-bold px-2 py-1 rounded-md z-10">HOT</span>`;
      }

      return `
        <div class="horizontal-item glass-card overflow-hidden group product-card tilt-card relative flex flex-col h-[400px]">
          <div class="relative overflow-hidden h-64 bg-black/20">
            ${badgeHTML}
            <img src="${product.image}"
                 alt="${name}"
                 class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                 loading="lazy">
            <div class="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button onclick="event.stopPropagation(); Cart.add(${product.id})"
                      class="bg-white text-dark p-3 rounded-full hover:bg-scarlet hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                      aria-label="${currentLang === 'ar' ? 'أضف للسلة' : 'Add to cart'}">
                <i data-lucide="shopping-cart" class="w-5 h-5"></i>
              </button>
              <button onclick="event.stopPropagation(); Modal.openProduct(${product.id})"
                      class="bg-white text-dark p-3 rounded-full hover:bg-aqua hover:text-dark transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                      aria-label="${currentLang === 'ar' ? 'عرض التفاصيل' : 'View details'}">
                <i data-lucide="eye" class="w-5 h-5"></i>
              </button>
            </div>
          </div>
          <div class="p-5 flex flex-col flex-grow">
            <div class="text-xs text-[var(--text-secondary)] mb-2 uppercase tracking-wider">${product.category}</div>
            <h3 class="text-lg font-bold mb-2 line-clamp-1 group-hover:text-scarlet transition-colors">${name}</h3>
            <div class="flex items-center gap-1 mb-3">
              <div class="flex">${Utils.generateStars(product.rating)}</div>
              <span class="text-xs text-[var(--text-secondary)]">(${product.reviews})</span>
            </div>
            <div class="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
              <div class="flex flex-col">
                ${product.oldPrice ? `<span class="text-xs text-[var(--text-secondary)] line-through">${product.oldPrice}</span>` : ''}
                <span class="text-xl font-bold text-aqua">${product.price} <small class="text-xs">${CONFIG.currency[currentLang]}</small></span>
              </div>
              <button onclick="event.stopPropagation(); Cart.add(${product.id})"
                      class="text-sm font-bold border-b-2 border-scarlet pb-0.5 hover:text-scarlet transition-colors">
                ${currentLang === 'ar' ? 'أضف للسلة' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) lucide.createIcons();
    Interactions.init3DTilt();
  };

  const sortProducts = (products, method) => {
    const sorted = [...products];
    switch (method) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      default:
        return sorted.sort((a, b) => a.id - b.id);
    }
  };

  return { services, portfolio, products };
})();

// ============================================
// MODAL MODULE
// ============================================
const Modal = (() => {
  const openProduct = (productId) => {
    const product = DATA.products.find(p => p.id === productId);
    if (!product) return;

    const { currentLang } = store.getState();
    const modal = Utils.$('productModal');
    const name = Utils.t(product.name, currentLang);

    Utils.$('modalImage').src = product.image;
    Utils.$('modalTitle').textContent = name;
    Utils.$('modalCategory').textContent = product.category;
    Utils.$('modalPrice').textContent = Utils.formatPrice(product.price, currentLang);

    // Badge
    const badgeEl = Utils.$('modalBadge');
    badgeEl.innerHTML = '';
    if (product.oldPrice) {
      const percent = Utils.calcDiscount(product.oldPrice, product.price);
      badgeEl.innerHTML = `<span class="bg-scarlet text-white text-xs font-bold px-3 py-1 rounded-md shadow-lg">-${percent}%</span>`;
    }

    // Old price
    const oldPriceEl = Utils.$('modalOldPrice');
    if (product.oldPrice) {
      oldPriceEl.textContent = Utils.formatPrice(product.oldPrice, currentLang);
      oldPriceEl.classList.remove('hidden');
    } else {
      oldPriceEl.classList.add('hidden');
    }

    // Stars
    Utils.$('modalStars').innerHTML = Utils.generateStars(product.rating, 4);
    Utils.$('modalReviews').textContent = `(${product.reviews} ${currentLang === 'ar' ? 'تقييم' : 'reviews'})`;

    // Add to cart button
    const addBtn = Utils.$('modalAddToCartBtn');
    addBtn.onclick = () => {
      Cart.add(product.id);
      closeProduct();
    };

    modal.classList.add('modal-open');
    if (window.lucide) lucide.createIcons();
  };

  const closeProduct = () => {
    Utils.$('productModal')?.classList.remove('modal-open');
  };

  const openUniversal = (type, id) => {
    const { currentLang } = store.getState();
    const modal = Utils.$('universalModal');
    const featuresEl = Utils.$('uniModalFeatures');
    const metaEl = Utils.$('uniModalMeta');

    featuresEl.classList.add('hidden');
    metaEl.classList.add('hidden');
    metaEl.classList.remove('grid');

    let data;

    if (type === 'service') {
      data = DATA.services.find(s => s.id === id);
      if (!data) return;

      Utils.$('uniModalImage').src = `https://source.unsplash.com/random/800x600/?${data.title.en}`;
      Utils.$('uniModalTitle').textContent = Utils.t(data.title, currentLang);
      Utils.$('uniModalDesc').textContent = Utils.t(data.descFull, currentLang);
      Utils.$('uniModalSubtitle').textContent = 'SERVICE';
      Utils.$('uniModalOverlayTitle').textContent = Utils.t(data.title, currentLang);

      const features = Utils.t(data.features, currentLang);
      featuresEl.innerHTML = `
        <h4 class="font-bold text-white mb-4 border-b border-white/10 pb-2">
          ${currentLang === 'ar' ? 'ماذا نقدم؟' : 'What is included?'}
        </h4>
        ${features.map(feat => `
          <div class="flex items-center gap-3 text-[var(--text-secondary)]">
            <i data-lucide="check-circle" class="w-5 h-5 text-aqua"></i>
            <span>${feat}</span>
          </div>
        `).join('')}
      `;
      featuresEl.classList.remove('hidden');

    } else if (type === 'project') {
      data = DATA.portfolio.find(p => p.id === id);
      if (!data) return;

      Utils.$('uniModalImage').src = data.image;
      Utils.$('uniModalTitle').textContent = Utils.t(data.title, currentLang);
      Utils.$('uniModalDesc').textContent = Utils.t(data.desc, currentLang);
      Utils.$('uniModalSubtitle').textContent = 'PROJECT';
      Utils.$('uniModalOverlayTitle').textContent = data.client;
      Utils.$('metaClient').textContent = data.client;
      Utils.$('metaYear').textContent = data.year;

      metaEl.classList.remove('hidden');
      metaEl.classList.add('grid');
    }

    modal.classList.add('modal-open');
    if (window.lucide) lucide.createIcons();
  };

  const closeUniversal = () => {
    Utils.$('universalModal')?.classList.remove('modal-open');
  };

  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProduct();
      closeUniversal();
    }
  });

  return { openProduct, closeProduct, openUniversal, closeUniversal };
})();

// ============================================
// INTERACTIONS MODULE
// ============================================
const Interactions = (() => {
  const init3DTilt = () => {
    Utils.$$('.tilt-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      });
    });
  };

  const initBeforeAfter = () => {
    const container = Utils.$('beforeAfter');
    if (!container) return;

    const afterImage = Utils.$('afterImage');
    const handle = Utils.$('sliderHandle');
    let isDragging = false;

    const updateSlider = (x) => {
      const rect = container.getBoundingClientRect();
      let percentage = ((x - rect.left) / rect.width) * 100;
      percentage = Math.max(0, Math.min(100, percentage));
      afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
      handle.style.left = `${percentage}%`;
    };

    // Mouse events
    handle.addEventListener('mousedown', () => isDragging = true);
    document.addEventListener('mouseup', () => isDragging = false);
    document.addEventListener('mousemove', (e) => {
      if (isDragging) updateSlider(e.clientX);
    });

    // Touch events
    handle.addEventListener('touchstart', () => isDragging = true, { passive: true });
    document.addEventListener('touchend', () => isDragging = false);
    document.addEventListener('touchmove', (e) => {
      if (isDragging) updateSlider(e.touches[0].clientX);
    }, { passive: true });

    // Click on container
    container.addEventListener('click', (e) => {
      if (e.target !== handle && !handle.contains(e.target)) {
        updateSlider(e.clientX);
      }
    });
  };

  return { init3DTilt, initBeforeAfter };
})();

// ============================================
// WIZARD FORM MODULE
// ============================================
const Wizard = (() => {
  const { totalSteps } = store.getState();

  const updateProgress = () => {
    const { currentStep, currentLang } = store.getState();

    // Update progress bar
    const progressBar = Utils.$('progressBar');
    if (progressBar) {
      progressBar.style.width = `${((currentStep - 1) / (totalSteps - 1)) * 100}%`;
    }

    // Update steps visibility
    Utils.$$('.wizard-step').forEach((step, i) => {
      step.classList.toggle('hidden', i + 1 !== currentStep);
    });

    // Update progress indicators
    Utils.$$('.progress-step').forEach((step, i) => {
      step.classList.toggle('active', i + 1 <= currentStep);
    });

    // Update buttons
    Utils.$('prevBtn')?.classList.toggle('hidden', currentStep === 1);
    Utils.$('nextBtn')?.classList.toggle('hidden', currentStep === totalSteps);
    Utils.$('submitBtn')?.classList.toggle('hidden', currentStep !== totalSteps);
  };

  const validateStep = () => {
    const { currentStep, currentLang } = store.getState();
    const currentStepEl = document.querySelector(`.wizard-step[data-step="${currentStep}"]`);
    const required = currentStepEl?.querySelectorAll('[required]') || [];

    let valid = true;
    required.forEach(field => {
      if (!field.value) {
        valid = false;
        field.classList.add('border-scarlet');
      } else {
        field.classList.remove('border-scarlet');
      }
    });

    if (!valid) {
      Toast.warning(currentLang === 'ar' ? 'الحقول مطلوبة' : 'Required fields');
    }

    return valid;
  };

  const next = () => {
    if (!validateStep()) return;

    const { currentStep } = store.getState();
    if (currentStep < totalSteps) {
      store.setState({ currentStep: currentStep + 1 });
      updateProgress();
    }
  };

  const prev = () => {
    const { currentStep } = store.getState();
    if (currentStep > 1) {
      store.setState({ currentStep: currentStep - 1 });
      updateProgress();
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    const { currentLang } = store.getState();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));

    const message = currentLang === 'ar'
      ? `طلب جديد:\nنوع المشروع: ${data.projectType}\nالميزانية: ${data.budget}\nالتفاصيل: ${data.details}\nالاسم: ${data.name}\nالجوال: ${data.phone}`
      : `New Request:\nProject Type: ${data.projectType}\nBudget: ${data.budget}\nDetails: ${data.details}\nName: ${data.name}\nPhone: ${data.phone}`;

    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');

    Toast.success(currentLang === 'ar' ? 'تم إرسال الطلب!' : 'Request sent!');
  };

  return { updateProgress, next, prev, submit };
})();

// ============================================
// FILTER & SEARCH MODULE
// ============================================
const Filter = (() => {
  const byCategory = (category) => {
    store.setState({ activeCategory: category });

    // Update filter tabs UI
    Utils.$$('.filter-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.filter === category);
    });

    Render.products();
  };

  const bySearch = Utils.debounce(() => {
    const searchInput = Utils.$('searchInput');
    if (searchInput) {
      store.setState({ searchQuery: searchInput.value });
      Render.products();
    }
  }, 300);

  const sort = (method) => {
    store.setState({ sortMethod: method });
    Render.products();
  };

  return { byCategory, bySearch, sort };
})();

// ============================================
// GLOBAL FUNCTION EXPORTS (for HTML onclick)
// ============================================
window.toggleTheme = Theme.toggle;
window.toggleLanguage = Language.toggle;
window.toggleCart = Cart.toggle;
window.addToCart = Cart.add;
window.removeFromCart = Cart.remove;
window.checkoutWhatsApp = Cart.checkout;
window.openModal = Modal.openProduct;
window.closeModal = Modal.closeProduct;
window.openUniversalModal = Modal.openUniversal;
window.closeUniversalModal = Modal.closeUniversal;
window.filterProducts = Filter.byCategory;
window.handleSearch = Filter.bySearch;
window.sortProducts = Filter.sort;
window.nextStep = Wizard.next;
window.prevStep = Wizard.prev;
window.handleWizardSubmit = Wizard.submit;
window.scrollToSection = Utils.scrollTo;

// Expose modules for debugging
window.NEXTGEN = { store, Utils, Toast, Cart, Modal, Render, Filter };

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Load saved settings
  Language.load();
  Theme.load();
  Cart.load();

  // Render content
  Render.services();
  Render.portfolio();
  Render.products();

  // Initialize interactions
  Interactions.initBeforeAfter();
  Interactions.init3DTilt();

  // Update UI
  Cart.updateUI();
  Wizard.updateProgress();

  // Initialize Lucide icons
  if (window.lucide) lucide.createIcons();

  console.log('🚀 NEXTGEN v2.0 Initialized');
});
