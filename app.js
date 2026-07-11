/**
 * Warung Mama Febi - Application logic
 * State Management, Dynamic Rendering, and WhatsApp Checkout
 */

// --- Data Menu ---
const menuItems = [
    {
        id: 'gadogado-spesial',
        name: 'Gado-Gado Spesial',
        category: 'gado-gado',
        desc: 'Sayuran segar kukus, lontong, tahu, tempe, dan telur rebus disiram saus kacang legendaris Mama Febi.',
        price: 20000,
        image: 'gado_gado.jpg'
    },
    {
        id: 'pisang-goreng-1',
        name: 'Pisang Goreng (1 pcs)',
        category: 'gorengan',
        desc: 'Pisang goreng manis dibalut tepung renyah, disajikan hangat.',
        price: 2000,
        image: 'pisang_goreng.jpg'
    },
    {
        id: 'pisang-goreng-3',
        name: 'Pisang Goreng (3 pcs)',
        category: 'gorengan',
        desc: 'Paket hemat 3 pcs pisang goreng hangat renyah manis.',
        price: 5000,
        image: 'pisang_goreng.jpg'
    },
    {
        id: 'bakwan-1',
        name: 'Bakwan Sayur (1 pcs)',
        category: 'gorengan',
        desc: 'Gorengan sayur kol dan wortel garing renyah di luar, lembut di dalam.',
        price: 2000,
        image: 'bakwan.jpg'
    },
    {
        id: 'bakwan-3',
        name: 'Bakwan Sayur (3 pcs)',
        category: 'gorengan',
        desc: 'Paket hemat 3 pcs bakwan sayur garing renyah dan gurih.',
        price: 5000,
        image: 'bakwan.jpg'
    },
    {
        id: 'tahu-isi-1',
        name: 'Tahu Isi (1 pcs)',
        category: 'gorengan',
        desc: 'Tahu goreng isi tumisan sayuran lezat dibalut adonan tepung renyah.',
        price: 2000,
        image: 'tahu_isi.jpg'
    },
    {
        id: 'tahu-isi-3',
        name: 'Tahu Isi (3 pcs)',
        category: 'gorengan',
        desc: 'Paket hemat 3 pcs tahu isi sayur gurih renyah.',
        price: 5000,
        image: 'tahu_isi.jpg'
    },
    {
        id: 'teh-hangat',
        name: 'Teh Hangat',
        category: 'minuman',
        desc: 'Seduhan daun teh wangi melati hangat yang menenangkan tanpa es batu.',
        price: 5000,
        image: 'teh_hangat.jpg'
    },
    {
        id: 'es-teh',
        name: 'Es Teh Manis',
        category: 'minuman',
        desc: 'Teh melati wangi dingin dengan gula asli yang menyegarkan.',
        price: 5000,
        image: 'es_teh.jpg'
    },
    {
        id: 'kopi',
        name: 'Kopi Tradisional',
        category: 'minuman',
        desc: 'Seduhan kopi hitam Nusantara yang harum dan mantap tanpa susu.',
        price: 5000,
        image: 'kopi_hitam.jpg'
    },
    {
        id: 'extrajoss-susu',
        name: 'Extra Joss Susu',
        category: 'minuman',
        desc: 'Minuman energi Extra Joss rasa original (kuning) disajikan dingin dengan susu manis gurih.',
        price: 10000,
        image: 'extrajoss_susu.jpg'
    },
    {
        id: 'kuku-bima',
        name: 'Kuku Bima Anggur (Ungu)',
        category: 'minuman',
        desc: 'Minuman energi Kuku Bima rasa anggur (warna ungu) segar disajikan dingin dengan es batu.',
        price: 10000,
        image: 'kuku_bima_ungu.jpg'
    }
];

// --- State Belanja ---
let cart = [];

// --- WhatsApp Config ---
const WA_PHONE_NUMBER = '6281234567890'; // Ganti dengan nomor WhatsApp Warung Mama Febi sebenarnya

// --- DOM Elements ---
document.addEventListener('DOMContentLoaded', () => {
    // Safe Lucide Loader
    function safeCreateIcons() {
        if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
            lucide.createIcons();
        } else {
            console.warn('Lucide icons library not loaded or failed to initialize.');
        }
    }

    // Menu
    const menuGrid = document.getElementById('menuGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Cart Drawer
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartEmptyState = document.getElementById('cartEmptyState');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTotal = document.getElementById('cartTotal');
    const cartBadge = document.getElementById('cartBadge');
    const cartFooter = document.getElementById('cartFooter');
    const emptyCartBtn = document.getElementById('emptyCartBtn');

    // Checkout Modal
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
    const checkoutModal = document.getElementById('checkoutModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const orderForm = document.getElementById('orderForm');
    const orderTypeSelect = document.getElementById('orderType');
    const addressGroup = document.getElementById('addressGroup');
    const customerAddressInput = document.getElementById('customerAddress');
    const modalOrderItems = document.getElementById('modalOrderItems');
    const modalTotalAmount = document.getElementById('modalTotalAmount');

    // Navigation Mobile
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const menuIcon = document.getElementById('menuIcon');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toast
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    // --- Render Menu ---
    function renderMenu(items) {
        menuGrid.innerHTML = '';
        if (items.length === 0) {
            menuGrid.innerHTML = '<p class="no-items">Tidak ada menu ditemukan.</p>';
            return;
        }

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.innerHTML = `
                <div class="menu-card-img-wrapper">
                    <img src="${item.image}" alt="${item.name}" class="menu-card-img" loading="lazy">
                    <span class="menu-card-badge ${item.category}">${item.category.replace('-', ' ')}</span>
                </div>
                <div class="menu-card-content">
                    <h3 class="menu-card-title">${item.name}</h3>
                    <p class="menu-card-desc">${item.desc}</p>
                    <div class="menu-card-footer">
                        <span class="menu-card-price">${formatRupiah(item.price)}</span>
                        <button class="add-to-cart-btn add-btn" data-id="${item.id}" aria-label="Tambah ${item.name} ke keranjang">
                            <i data-lucide="plus"></i>
                        </button>
                    </div>
                </div>
            `;
            menuGrid.appendChild(card);
        });

        // Initialize lucide icons for dynamic elements
        safeCreateIcons();

        // Bind Add to Cart buttons
        const addBtns = menuGrid.querySelectorAll('.add-btn');
        addBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = btn.getAttribute('data-id');
                addToCart(id);
            });
        });
    }

    // --- Helper Format Rupiah ---
    function formatRupiah(amount) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }

    // --- Filter Menu ---
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');
            if (category === 'semua') {
                renderMenu(menuItems);
            } else {
                const filtered = menuItems.filter(item => item.category === category);
                renderMenu(filtered);
            }
        });
    });

    // --- Cart Actions ---
    function addToCart(id) {
        const item = menuItems.find(p => p.id === id);
        if (!item) return;

        const existingItem = cart.find(cartItem => cartItem.id === id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...item,
                quantity: 1
            });
        }

        showToast(`${item.name} berhasil ditambahkan!`);
        updateCartUI();
    }

    function updateQuantity(id, change) {
        const item = cart.find(cartItem => cartItem.id === id);
        if (!item) return;

        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(cartItem => cartItem.id !== id);
        }

        updateCartUI();
    }

    function removeItem(id) {
        cart = cart.filter(cartItem => cartItem.id !== id);
        updateCartUI();
    }

    function updateCartUI() {
        // Clear non-static cart items
        const existingItems = cartItemsContainer.querySelectorAll('.cart-item');
        existingItems.forEach(item => item.remove());

        const totalItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
        cartBadge.textContent = totalItemsCount;

        if (cart.length === 0) {
            cartEmptyState.style.display = 'flex';
            cartFooter.style.display = 'none';
        } else {
            cartEmptyState.style.display = 'none';
            cartFooter.style.display = 'block';

            // Render items
            cart.forEach(item => {
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <div class="cart-item-price">${formatRupiah(item.price)}</div>
                    </div>
                    <div class="cart-item-actions">
                        <button class="qty-btn dec-qty-btn" data-id="${item.id}">-</button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="qty-btn inc-qty-btn" data-id="${item.id}">+</button>
                        <button class="remove-item-btn remove-btn" data-id="${item.id}" aria-label="Hapus item">
                            <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
                        </button>
                    </div>
                `;
                
                // Append before the empty state container (which is hidden)
                cartItemsContainer.insertBefore(cartItemElement, cartEmptyState);
            });

            // Re-bind actions
            cartItemsContainer.querySelectorAll('.dec-qty-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-id');
                    updateQuantity(id, -1);
                });
            });

            cartItemsContainer.querySelectorAll('.inc-qty-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-id');
                    updateQuantity(id, 1);
                });
            });

            cartItemsContainer.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-id');
                    removeItem(id);
                });
            });

            // Update subtotal & total
            const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            cartSubtotal.textContent = formatRupiah(subtotal);
            cartTotal.textContent = formatRupiah(subtotal);
        }

        // Update lucide icons
        safeCreateIcons();
    }

    // --- Toast Notification ---
    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    // --- Cart Drawer Toggles ---
    function openCart() {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Disable background scrolling
    }

    function closeCart() {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.style.overflow = ''; // Enable background scrolling
    }

    cartToggleBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    emptyCartBtn.addEventListener('click', closeCart);

    // --- Order Form & Checkout ---
    orderTypeSelect.addEventListener('change', () => {
        const type = orderTypeSelect.value;
        if (type === 'delivery') {
            addressGroup.style.display = 'block';
            addressGroup.querySelector('label').innerHTML = 'Alamat Pengiriman <span class="required">*</span>';
            customerAddressInput.placeholder = 'Masukkan alamat lengkap pengiriman pesanan Anda';
            customerAddressInput.required = true;
        } else {
            // Dine In atau Take Away
            addressGroup.style.display = 'none';
            customerAddressInput.required = false;
            customerAddressInput.value = '';
        }
    });

    checkoutBtn.addEventListener('click', () => {
        closeCart();
        
        // Populate modal summary
        modalOrderItems.innerHTML = '';
        cart.forEach(item => {
            const row = document.createElement('div');
            row.className = 'summary-item-row';
            row.innerHTML = `
                <span>${item.name} x${item.quantity}</span>
                <span>${formatRupiah(item.price * item.quantity)}</span>
            `;
            modalOrderItems.appendChild(row);
        });

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        modalTotalAmount.textContent = formatRupiah(total);

        // Pre-configure fields
        orderTypeSelect.dispatchEvent(new Event('change'));

        // Show Modal
        checkoutModalOverlay.classList.add('open');
        checkoutModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    function closeModal() {
        checkoutModalOverlay.classList.remove('open');
        checkoutModal.classList.remove('open');
        document.body.style.overflow = '';
    }

    modalCloseBtn.addEventListener('click', closeModal);
    checkoutModalOverlay.addEventListener('click', closeModal);

    // --- WhatsApp Order Logic ---
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('customerName').value;
        const type = orderTypeSelect.value;
        const address = customerAddressInput.value;
        const notes = document.getElementById('orderNotes').value;
        
        let orderTypeFriendly = 'Makan di Sini';
        if (type === 'take-away') orderTypeFriendly = 'Bungkus (Take Away)';
        if (type === 'delivery') orderTypeFriendly = 'Antar ke Alamat (Delivery)';

        // Formating text for WhatsApp
        let waMessage = `*HALO MAMA FEBI, SAYA MAU PESAN!*\n`;
        waMessage += `-------------------------------------------\n`;
        waMessage += `*Detail Pelanggan:*\n`;
        waMessage += `👤 Nama: ${name}\n`;
        waMessage += `🛵 Jenis: ${orderTypeFriendly}\n`;
        if (type === 'delivery') {
            waMessage += `📍 Alamat Kirim: ${address}\n`;
        }
        waMessage += `-------------------------------------------\n`;
        waMessage += `*Daftar Pesanan:*\n`;

        cart.forEach(item => {
            waMessage += `- ${item.name} x${item.quantity} (${formatRupiah(item.price * item.quantity)})\n`;
        });

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        waMessage += `-------------------------------------------\n`;
        waMessage += `*Total Pembayaran: ${formatRupiah(total)}*\n`;
        if (notes.trim() !== '') {
            waMessage += `-------------------------------------------\n`;
            waMessage += `📝 *Catatan:* _${notes}_\n`;
        }
        waMessage += `-------------------------------------------\n`;
        waMessage += `Mohon segera dikonfirmasi ya Mama. Terima kasih! 🙏`;

        // Encode message
        const encodedText = encodeURIComponent(waMessage);
        const waUrl = `https://api.whatsapp.com/send?phone=${WA_PHONE_NUMBER}&text=${encodedText}`;

        // Clear cart
        cart = [];
        updateCartUI();
        closeModal();

        // Open WhatsApp
        window.open(waUrl, '_blank');
    });

    // --- Navigation Mobile Toggles ---
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const isOpen = navMenu.classList.contains('open');
        
        if (isOpen) {
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        safeCreateIcons();
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuIcon.setAttribute('data-lucide', 'menu');
            safeCreateIcons();

            // Set active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // --- Scroll Active Navigation Link ---
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
        
        // Sticky Header subtle shadow on scroll
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(141, 91, 76, 0.08)';
            navbar.style.height = '70px';
        } else {
            navbar.style.boxShadow = '';
            navbar.style.height = '80px';
        }
    });

    // --- Init ---
    renderMenu(menuItems);
    updateCartUI();
});
