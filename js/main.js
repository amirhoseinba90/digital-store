/* ============================================================
   دیجی‌استور — main.js
   Real photography, Quick View, Wishlist, Persistent Cart, Sort & Search
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
    const toFa = (n) => String(n).replace(/\d/g, d => FA_DIGITS[d]);
    const formatPrice = (n) => toFa(Math.round(n).toLocaleString('en-US'));
    const FREE_SHIPPING_THRESHOLD = 2000000;

    /* ---------- Product Catalog with Real Photography ---------- */
    const PRODUCTS = [
        {
            id: 1,
            name: 'گوشی سامسونگ گلکسی S24 اولترا',
            cat: 'mobile',
            spec: 'حافظه ۲۵۶ گیگابایت • رم ۱۲ • قلم S-Pen',
            img: 'assets/images/photo-1610945415295-d9bbf067e59c.jpg',
            price: 42900000, old: 46500000, rating: 4.8, badge: 'off',
            highlights: ['نمایشگر ۶.۸ اینچی Dynamic AMOLED 2X', 'دوربین اصلی ۲۰۰ مگاپیکسلی با زوم اپتیکال', 'فریم تیتانیومی مقاوم و گارانتی ۱۸ ماهه']
        },
        {
            id: 2,
            name: 'گوشی اپل آیفون ۱۵ پرو',
            cat: 'mobile',
            spec: 'حافظه ۲۵۶ گیگابایت • تراشه A17 Pro',
            img: 'assets/images/photo-1695048133142-1a20484d2569.jpg',
            price: 58900000, old: null, rating: 4.9, badge: 'new',
            highlights: ['بدنه تیتانیوم فوق سبک با دکمه Action', 'تراشه ۳ نانومتری A17 Pro مناسب بازی و تدوین', 'درگاه USB-C با سرعت انتقال ۱۰ گیگابیت']
        },
        {
            id: 3,
            name: 'گوشی شیائومی ردمی نوت ۱۳ پرو',
            cat: 'mobile',
            spec: 'حافظه ۲۵۶ گیگابایت • شارژر ۶۷ وات',
            img: 'assets/images/photo-1598327105666-5b89351aff97.jpg',
            price: 12900000, old: 14500000, rating: 4.5, badge: 'off',
            highlights: ['نمایشگر ۱۲۰ هرتزی AMOLED با حاشیه باریک', 'باتری ۵۰۰۰ میلی‌آمپر با شارژ سریع ۶۷ وات', 'دوربین ۲۰۰ مگاپیکسلی مجهز به لرزش‌گیر OIS']
        },
        {
            id: 4,
            name: 'لپ‌تاپ اپل مک‌بوک ایر M3',
            cat: 'laptop',
            spec: '۱۳.۶ اینچ • رم ۱۶ گیگ • SSD 512GB',
            img: 'assets/images/photo-1517336714731-489689fd1ca8.jpg',
            price: 78000000, old: null, rating: 4.9, badge: 'new',
            highlights: ['تراشه قدرتمند Apple M3 بدون فن و کاملاً بی‌صدا', 'شارژدهی باتری تا ۱۸ ساعت استفاده مداوم', 'صفحه‌نمایش Liquid Retina با پشتیبانی از یک میلیارد رنگ']
        },
        {
            id: 5,
            name: 'لپ‌تاپ گیمینگ ایسوس ROG Strix',
            cat: 'laptop',
            spec: 'Core i9 • RTX 4070 • نمایشگر 240Hz',
            img: 'assets/images/photo-1603302576837-37561b2e2302.jpg',
            price: 62000000, old: 68000000, rating: 4.7, badge: 'off',
            highlights: ['کارت گرافیک NVIDIA RTX 4070 با توان کامل', 'سیستم خنک‌کننده سه‌فنه با فلز مایع', 'کیبورد RGB مجزا برای هر کلید']
        },
        {
            id: 6,
            name: 'آیمک ۲۴ اینچ استودیو',
            cat: 'laptop',
            spec: 'نمایشگر 4.5K Retina • رنگ نقره‌ای',
            img: 'assets/images/photo-1527443224154-c4a3942d3acf.jpg',
            price: 49500000, old: null, rating: 4.6, badge: null,
            highlights: ['طراحی یکپارچه فوق باریک با ضخامت ۱۱.۵ میلی‌متر', 'وب‌کم 1080p و سیستم صوتی ۶ اسپیکره', 'همراه با کیبورد و ماوس بی‌سیم هم‌رنگ']
        },
        {
            id: 7,
            name: 'هدفون بی‌سیم سونی WH-1000XM5',
            cat: 'audio',
            spec: 'حذف نویز هوشمند • باتری ۳۰ ساعته',
            img: 'assets/images/photo-1505740420928-5e560c06d30e.jpg',
            price: 8900000, old: 11500000, rating: 4.8, badge: 'off',
            highlights: ['بهترین سیستم حذف نویز فعال با ۸ میکروفون', 'پشتیبانی از کدک صوتی Hi-Res LDAC', 'شارژ سریع ۳ دقیقه‌ای برای ۳ ساعت پخش']
        },
        {
            id: 8,
            name: 'هدفون بی‌سیم ایرپاد پرو نسل ۲',
            cat: 'audio',
            spec: 'کیس MagSafe USB-C • صدای فضایی',
            img: 'assets/images/photo-1588423771073-b8903fbb85b5.jpg',
            price: 6400000, old: null, rating: 4.7, badge: 'new',
            highlights: ['تراشه H2 با حذف نویز دو برابر قوی‌تر', 'مقاوم در برابر تعریق و پاشش آب (IP54)', 'مجهز به اسپیکر داخلی روی کیس برای مکان‌یابی']
        },
        {
            id: 9,
            name: 'اسپیکر بلوتوثی قابل حمل JBL',
            cat: 'audio',
            spec: 'ضدآب IP67 • توان خروجی ۳۰ وات',
            img: 'assets/images/photo-1608043152269-423dbba4e7e1.jpg',
            price: 3200000, old: 3900000, rating: 4.5, badge: 'off',
            highlights: ['بیس عمیق و شفاف مناسب فضای باز', 'پخش مداوم موسیقی تا ۲۰ ساعت', 'قابلیت اتصال هم‌زمان چندین اسپیکر']
        },
        {
            id: 10,
            name: 'ساعت هوشمند اپل واچ سری ۹',
            cat: 'wearable',
            spec: 'بدنه آلومینیومی ۴۵ میلی‌متری • GPS',
            img: 'assets/images/photo-1546868871-7041f2a55e12.jpg',
            price: 15900000, old: 18400000, rating: 4.8, badge: 'off',
            highlights: ['نمایشگر همیشه روشن با روشنایی ۲۰۰۰ نیت', 'سنسور سنجش اکسیژن خون و نوار قلب', 'پشتیبانی از ژست حرکتی Double Tap']
        },
        {
            id: 11,
            name: 'ساعت ورزشی گارمین Fenix',
            cat: 'wearable',
            spec: 'GPS دوفرکانسه • باتری ۱۴ روزه',
            img: 'assets/images/photo-1523275335684-37898b6baf30.jpg',
            price: 19200000, old: null, rating: 4.7, badge: null,
            highlights: ['مقاومت نظامی در برابر ضربه و عمق ۱۰۰ متر آب', 'نقشه‌های آفلاین توپوگرافی و مسیرهای ورزشی', 'تحلیل پیشرفته ریکاوری و کیفیت خواب']
        },
        {
            id: 12,
            name: 'هدست واقعیت مجازی Meta Quest 3',
            cat: 'wearable',
            spec: 'حافظه ۱۲۸ گیگابایت • واقعیت ترکیبی',
            img: 'assets/images/photo-1622979135225-d2ba269cf1ac.jpg',
            price: 24500000, old: null, rating: 4.6, badge: 'new',
            highlights: ['لنزهای Pancake فوق شفاف با وضوح 4K+', 'پردازنده Snapdragon XR2 Gen 2', 'کنترلرهای لمسی بدون حلقه با بازخورد دقیق']
        },
        {
            id: 13,
            name: 'کیبورد مکانیکی بی‌سیم Keychron',
            cat: 'accessory',
            spec: 'سوییچ قرمز خطی • نورپردازی RGB',
            img: 'assets/images/photo-1587829741301-dc798b83add3.jpg',
            price: 4200000, old: 5100000, rating: 4.8, badge: 'off',
            highlights: ['سازگار با مک و ویندوز با کلیدهای قابل تعویض', 'اتصال بی‌سیم بلوتوث هم‌زمان به ۳ دستگاه', 'بدنه آلومینیومی مستحکم با کلیدهای PBT']
        },
        {
            id: 14,
            name: 'ماوس ارگونومیک لاجیتک MX Master 3S',
            cat: 'accessory',
            spec: 'سنسور 8000 DPI • کلیک بی‌صدا',
            img: 'assets/images/photo-1527864550417-7fd91fc51a46.jpg',
            price: 3850000, old: null, rating: 4.9, badge: null,
            highlights: ['اسکرول الکترومغناطیسی فوق سریع MagSpeed', 'عملکرد دقیق روی تمام سطوح حتی شیشه', 'شارژدهی تا ۷۰ روز با یک بار شارژ کامل']
        },
        {
            id: 15,
            name: 'دوربین بدون آینه سونی Alpha',
            cat: 'accessory',
            spec: 'سنسور فول‌فریم • فیلم‌برداری 4K',
            img: 'assets/images/photo-1516035069371-29a1b244cc32.jpg',
            price: 54000000, old: 59000000, rating: 4.8, badge: 'off',
            highlights: ['فوکوس خودکار لحظه‌ای روی چشم انسان و سوژه', 'لرزش‌گیر ۵ محوره داخلی بدنه', 'نمایشگر لمسی چرخان مناسب تولید محتوا']
        },
        {
            id: 16,
            name: 'مانیتور حرفه‌ای ۲۷ اینچ 4K IPS',
            cat: 'accessory',
            spec: 'نرخ نوسازی ۱۴۴ هرتز • پوشش ۹۹٪ sRGB',
            img: 'assets/images/photo-1527443154391-507e9dc6c5cc.jpg',
            price: 18500000, old: null, rating: 4.7, badge: 'new',
            highlights: ['پایه ارگونومیک با قابلیت تنظیم ارتفاع و چرخش', 'پورت USB-C با توان شارژ ۶۵ وات لپ‌تاپ', 'فناوری محافظت از چشم در استفاده طولانی']
        }
    ];

    /* ---------- State with LocalStorage Persistence ---------- */
    const loadJSON = (key, fallback) => {
        try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
        catch { return fallback; }
    };

    const state = {
        filter: 'all',
        search: '',
        sort: 'featured',
        cart: loadJSON('digistore_cart', []),
        wishlist: loadJSON('digistore_wishlist', [])
    };

    const saveState = () => {
        try {
            localStorage.setItem('digistore_cart', JSON.stringify(state.cart));
            localStorage.setItem('digistore_wishlist', JSON.stringify(state.wishlist));
        } catch {}
    };

    const grid = document.getElementById('products-grid');
    const noResults = document.getElementById('no-results');
    const resultsCount = document.getElementById('results-count');
    const toast = document.getElementById('toast');
    let toastTimer;

    const showToast = (msg) => {
        if (!toast) return;
        toast.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>${msg}</span>`;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    };

    const categoryLabel = (cat) => ({
        mobile: 'گوشی موبایل', laptop: 'لپ‌تاپ و کامپیوتر', audio: 'تجهیزات صوتی', wearable: 'گجت پوشیدنی', accessory: 'لوازم جانبی'
    }[cat] || '');

    /* ---------- Render Products ---------- */
    const renderProducts = () => {
        if (!grid) return;
        const q = state.search.trim().toLowerCase();
        let list = PRODUCTS.filter(p =>
            (state.filter === 'all' || p.cat === state.filter) &&
            (!q || p.name.toLowerCase().includes(q) || p.spec.toLowerCase().includes(q))
        );

        if (state.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
        else if (state.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
        else if (state.sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

        if (resultsCount) resultsCount.textContent = `نمایش ${toFa(list.length)} محصول`;
        noResults.hidden = list.length > 0;

        grid.innerHTML = list.map((p) => {
            const badge = p.badge === 'off'
                ? `<span class="badge-off">${toFa(Math.round((1 - p.price / p.old) * 100))}٪ تخفیف</span>`
                : p.badge === 'new' ? '<span class="badge-new">جدید</span>' : '';
            const strike = p.old ? `<span class="price-strike">${formatPrice(p.old)}</span>` : '';
            const isLiked = state.wishlist.includes(p.id);

            return `
            <article class="product-card">
                <div class="product-media">
                    ${badge}
                    <div class="card-quick-actions">
                        <button type="button" class="card-icon-btn ${isLiked ? 'liked' : ''}" data-like-id="${p.id}" aria-label="افزودن به علاقه‌مندی" title="علاقه‌مندی">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                        </button>
                        <button type="button" class="card-icon-btn" data-qv-id="${p.id}" aria-label="مشاهده سریع" title="مشاهده سریع">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        </button>
                    </div>
                    <img src="${p.img}" alt="${p.name}" loading="lazy">
                </div>
                <div class="product-body">
                    <div class="product-meta-top">
                        <span class="product-cat">${categoryLabel(p.cat)}</span>
                        <span class="product-rating"><span class="star">★</span> ${toFa(p.rating)}</span>
                    </div>
                    <h3>${p.name}</h3>
                    <p class="product-spec">${p.spec}</p>
                    <div class="product-footer">
                        <div class="product-price">
                            ${strike}
                            <span class="price-current">${formatPrice(p.price)} تومان</span>
                        </div>
                        <button type="button" class="add-cart-btn"
                            data-add-cart="${p.name}"
                            data-price="${p.price}"
                            data-img="${p.img}"
                            aria-label="افزودن به سبد خرید">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                            <span>خرید</span>
                        </button>
                    </div>
                </div>
            </article>`;
        }).join('');
    };

    renderProducts();

    /* ---------- Filter, Sort & Search ---------- */
    document.getElementById('filter-tabs')?.addEventListener('click', (e) => {
        const btn = e.target.closest('.tab-btn');
        if (!btn) return;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.filter = btn.dataset.filter;
        renderProducts();
    });

    document.getElementById('sort-select')?.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderProducts();
    });

    const searchInput = document.getElementById('search-input');
    const mobileSearchInput = document.getElementById('mobile-search-input');
    const searchClear = document.getElementById('search-clear');

    const syncSearch = (val) => {
        state.search = val;
        if (searchInput && searchInput.value !== val) searchInput.value = val;
        if (mobileSearchInput && mobileSearchInput.value !== val) mobileSearchInput.value = val;
        if (searchClear) searchClear.hidden = !val.trim();
        renderProducts();
    };

    searchInput?.addEventListener('input', (e) => syncSearch(e.target.value));
    mobileSearchInput?.addEventListener('input', (e) => syncSearch(e.target.value));
    searchClear?.addEventListener('click', () => syncSearch(''));

    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        state.filter = 'all';
        state.sort = 'featured';
        document.getElementById('sort-select').value = 'featured';
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
        syncSearch('');
    });

    document.querySelectorAll('[data-cat-filter]').forEach(card => {
        card.addEventListener('click', () => {
            state.filter = card.dataset.catFilter;
            document.querySelectorAll('.tab-btn').forEach(b =>
                b.classList.toggle('active', b.dataset.filter === state.filter));
            renderProducts();
        });
    });

    /* ---------- Wishlist ---------- */
    const wishlistCountEl = document.getElementById('wishlist-count');
    const updateWishlistUI = () => {
        const n = state.wishlist.length;
        if (wishlistCountEl) {
            wishlistCountEl.hidden = n === 0;
            wishlistCountEl.textContent = toFa(n);
        }
    };
    updateWishlistUI();

    document.getElementById('wishlist-btn')?.addEventListener('click', () => {
        if (state.wishlist.length === 0) {
            showToast('لیست علاقه‌مندی‌های شما خالی است');
        } else {
            showToast(`${toFa(state.wishlist.length)} محصول در علاقه‌مندی‌های شما ذخیره شده است`);
        }
    });

    /* ---------- Quick View Modal ---------- */
    const qvModal = document.getElementById('qv-modal');
    const qvOverlay = document.getElementById('qv-overlay');
    const qvBody = document.getElementById('qv-body');

    const openQuickView = (id) => {
        const p = PRODUCTS.find(item => item.id === id);
        if (!p) return;
        qvBody.innerHTML = `
            <div class="qv-grid">
                <div class="qv-img"><img src="${p.img}" alt="${p.name}"></div>
                <div class="qv-details">
                    <span class="product-cat">${categoryLabel(p.cat)}</span>
                    <h3 id="qv-title">${p.name}</h3>
                    <p>${p.spec}</p>
                    <ul class="qv-specs">
                        ${p.highlights.map(h => `<li>${h}</li>`).join('')}
                    </ul>
                    <div class="qv-price-box">
                        ${p.old ? `<span class="price-strike">${formatPrice(p.old)}</span>` : ''}
                        <strong class="price-current" style="font-size:1.2rem">${formatPrice(p.price)} تومان</strong>
                    </div>
                    <button type="button" class="btn btn-primary btn-block"
                        data-add-cart="${p.name}" data-price="${p.price}" data-img="${p.img}">
                        افزودن به سبد خرید
                    </button>
                </div>
            </div>
        `;
        qvModal.classList.add('open');
        qvOverlay.classList.add('open');
    };

    const closeQuickView = () => {
        qvModal.classList.remove('open');
        qvOverlay.classList.remove('open');
    };

    document.getElementById('qv-close')?.addEventListener('click', closeQuickView);
    qvOverlay?.addEventListener('click', closeQuickView);

    /* ---------- Cart Drawer ---------- */
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    const cartItemsEl = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const cartCountEl = document.getElementById('cart-count');
    const cartSubtitleEl = document.getElementById('cart-subtitle');
    const shippingTextEl = document.getElementById('shipping-text');
    const shippingFillEl = document.getElementById('shipping-fill');

    const openCart = () => { drawer.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const closeCart = () => { drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; };

    document.getElementById('cart-btn')?.addEventListener('click', openCart);
    document.getElementById('cart-close')?.addEventListener('click', closeCart);
    overlay?.addEventListener('click', closeCart);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { closeCart(); closeQuickView(); }
    });

    const renderCart = () => {
        const total = state.cart.reduce((s, it) => s + it.price * it.qty, 0);
        const count = state.cart.reduce((s, it) => s + it.qty, 0);

        cartCountEl.hidden = count === 0;
        cartCountEl.textContent = toFa(count);
        if (cartSubtitleEl) cartSubtitleEl.textContent = `${toFa(count)} کالا انتخاب شده`;
        cartTotalEl.textContent = formatPrice(total) + ' تومان';

        // Free shipping progress bar
        if (shippingTextEl && shippingFillEl) {
            const pct = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100);
            shippingFillEl.style.width = `${pct}%`;
            if (total >= FREE_SHIPPING_THRESHOLD) {
                shippingTextEl.innerHTML = '🎉 تبریک! سفارش شما شامل <strong>ارسال اکسپرس رایگان</strong> شد';
            } else {
                const remain = FREE_SHIPPING_THRESHOLD - total;
                shippingTextEl.innerHTML = `تا ارسال رایگان <strong>${formatPrice(remain)} تومان</strong> دیگر خرید کنید`;
            }
        }

        if (state.cart.length === 0) {
            cartItemsEl.innerHTML = `<div class="cart-empty"><strong>سبد خرید شما هنوز خالی است</strong><p>محصولات دلخواه خود را از فروشگاه انتخاب کنید</p></div>`;
            return;
        }

        cartItemsEl.innerHTML = state.cart.map((it, idx) => `
            <div class="cart-item">
                <img class="cart-item-img" src="${it.img}" alt="${it.name}">
                <div class="cart-item-info">
                    <strong>${it.name}</strong>
                    <span>${formatPrice(it.price)} تومان</span>
                </div>
                <div class="qty-controls">
                    <button type="button" class="qty-btn" data-qty-add="${idx}" aria-label="افزایش">+</button>
                    <span class="qty-num">${toFa(it.qty)}</span>
                    <button type="button" class="qty-btn" data-qty-sub="${idx}" aria-label="کاهش">−</button>
                </div>
                <button type="button" class="cart-item-remove" data-remove="${idx}" aria-label="حذف">✕</button>
            </div>
        `).join('');
    };
    renderCart();

    document.addEventListener('click', (e) => {
        const likeBtn = e.target.closest('[data-like-id]');
        if (likeBtn) {
            const id = +likeBtn.dataset.likeId;
            const idx = state.wishlist.indexOf(id);
            if (idx === -1) {
                state.wishlist.push(id);
                showToast('به لیست علاقه‌مندی‌ها اضافه شد');
            } else {
                state.wishlist.splice(idx, 1);
                showToast('از لیست علاقه‌مندی‌ها حذف شد');
            }
            saveState();
            updateWishlistUI();
            renderProducts();
            return;
        }

        const qvBtn = e.target.closest('[data-qv-id]');
        if (qvBtn) {
            openQuickView(+qvBtn.dataset.qvId);
            return;
        }

        const addBtn = e.target.closest('[data-add-cart]');
        if (addBtn) {
            const name = addBtn.dataset.addCart;
            const img = addBtn.dataset.img || 'assets/images/photo-1505740420928-5e560c06d30e.jpg';
            const price = parseInt(addBtn.dataset.price || '0', 10);
            const existing = state.cart.find(it => it.name === name);
            if (existing) existing.qty++;
            else state.cart.push({ name, img, price, qty: 1 });
            saveState();
            renderCart();
            closeQuickView();
            showToast(`«${name}» به سبد خرید اضافه شد`);
            return;
        }

        const addQty = e.target.closest('[data-qty-add]');
        if (addQty) { state.cart[+addQty.dataset.qtyAdd].qty++; saveState(); renderCart(); return; }

        const subQty = e.target.closest('[data-qty-sub]');
        if (subQty) {
            const it = state.cart[+subQty.dataset.qtySub];
            it.qty--;
            if (it.qty <= 0) state.cart.splice(state.cart.indexOf(it), 1);
            saveState(); renderCart(); return;
        }

        const rem = e.target.closest('[data-remove]');
        if (rem) { state.cart.splice(+rem.dataset.remove, 1); saveState(); renderCart(); }
    });

    document.getElementById('checkout-btn')?.addEventListener('click', () => {
        if (state.cart.length === 0) {
            showToast('ابتدا محصولی به سبد خرید اضافه کنید');
            return;
        }
        state.cart = [];
        saveState();
        renderCart();
        closeCart();
        showToast('سفارش شما با موفقیت ثبت شد!');
    });

    /* ---------- Countdown Timer ---------- */
    const cdHours = document.getElementById('cd-hours');
    const cdMins = document.getElementById('cd-mins');
    const cdSecs = document.getElementById('cd-secs');
    if (cdHours && cdMins && cdSecs) {
        const end = Date.now() + 8 * 3600 * 1000;
        const pad = (n) => toFa(String(n).padStart(2, '0'));
        const tick = () => {
            const diff = Math.max(0, end - Date.now());
            cdHours.textContent = pad(Math.floor(diff / 3600000));
            cdMins.textContent = pad(Math.floor((diff % 3600000) / 60000));
            cdSecs.textContent = pad(Math.floor((diff % 60000) / 1000));
        };
        tick();
        setInterval(tick, 1000);
    }

    /* ---------- Newsletter ---------- */
    const nlForm = document.getElementById('newsletter-form');
    const nlMsg = document.getElementById('newsletter-msg');
    nlForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletter-email').value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            nlMsg.hidden = false;
            nlMsg.textContent = 'لطفاً یک نشانی ایمیل معتبر وارد کنید.';
            return;
        }
        nlMsg.hidden = false;
        nlMsg.textContent = 'عضویت شما انجام شد! کد تخفیف خوش‌آمدگویی: DIGI500';
        nlForm.reset();
        showToast('کد تخفیف ۵۰۰ هزار تومانی فعال شد');
    });

    /* ---------- Scroll Reveal ---------- */
    const revealTargets = document.querySelectorAll('.section-header, .category-card, .feature-card, .deals-card, .newsletter-card');
    revealTargets.forEach(el => el.classList.add('reveal'));
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) { en.target.classList.add('reveal-visible'); io.unobserve(en.target); }
            });
        }, { threshold: 0.1 });
        revealTargets.forEach(el => io.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('reveal-visible'));
    }

    /* ---------- Animated Counters ---------- */
    const counters = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window && counters.length) {
        const cio = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                cio.unobserve(en.target);
                const el = en.target;
                const target = parseFloat(el.dataset.count);
                const suffix = el.dataset.suffix || '';
                const decimals = parseInt(el.dataset.decimal || '0', 10);
                const dur = 1400, t0 = performance.now();
                const step = (t) => {
                    const p = Math.min(1, (t - t0) / dur);
                    const eased = 1 - Math.pow(1 - p, 3);
                    const val = target * eased;
                    el.textContent = (decimals ? toFa(val.toFixed(decimals)) : formatPrice(Math.round(val))) + suffix;
                    if (p < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
            });
        }, { threshold: 0.4 });
        counters.forEach(c => cio.observe(c));
    }

    /* ---------- Header, Mobile Menu & Back-to-top ---------- */
    const header = document.getElementById('header');
    const toTop = document.getElementById('to-top');
    const onScroll = () => {
        const y = window.scrollY;
        header?.classList.toggle('scrolled', y > 10);
        toTop?.classList.toggle('visible', y > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    mobileBtn?.addEventListener('click', () => {
        const open = navMenu.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav-link').forEach(l =>
        l.addEventListener('click', () => navMenu.classList.remove('open')));

    const sections = [...document.querySelectorAll('section[id]')];
    const navLinks = [...document.querySelectorAll('.nav-link')];
    if (sections.length) {
        const sio = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting)
                    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(s => sio.observe(s));
    }
});
