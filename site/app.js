/* ==========================================================================
   SuperX Core Logic & AI Engine
   Handling State, Dynamic Components, and Service Interactions
   ========================================================================== */

// --- Global Application State ---
const State = {
    walletBalance: 5000.00,
    cart: [],
    transactions: [
        { id: 'TX-1010', vendor: 'SuperX Wallet', desc: 'Welcome Hackathon Bonus', amount: 5000.00, type: 'credit', time: '10 mins ago' }
    ],
    currentView: 'dashboard',
    activeSearchQuery: 'dinner',
    selectedCab: null,
    cabBookingInProgress: false,
    checkoutPayload: null // Stores { vendor, item, price, callback }
};

// --- Mock Databases ---
const SmartSwitchDB = {
    dinner: [
        {
            app: 'Zomato',
            title: 'Hyd Chicken Biryani',
            vendor: 'Royal Feast Kitchen',
            price: 240,
            metric1: '25 mins',
            metric1Label: 'Delivery',
            metric2: '4.3 ★',
            metric2Label: 'Rating',
            metric3: '0.4 kg CO2',
            metric3Label: 'Carbon Offset',
            logo: 'https://img.icons8.com/color/70/zomato.png',
            badge: '⚡ Fastest Food Delivery',
            recommended: false
        },
        {
            app: 'Swiggy',
            title: 'Hyd Chicken Biryani',
            vendor: 'Royal Feast Kitchen',
            price: 210,
            metric1: '32 mins',
            metric1Label: 'Delivery',
            metric2: '4.4 ★',
            metric2Label: 'Rating',
            metric3: '0.5 kg CO2',
            metric3Label: 'Carbon Offset',
            logo: 'https://img.icons8.com/color/70/swiggy.png',
            badge: '🔥 Cheaper Choice',
            recommended: true
        },
        {
            app: 'Blinkit',
            title: 'Ready-to-Cook Biryani Kit',
            vendor: 'Blinkit Store',
            price: 180,
            metric1: '10 mins',
            metric1Label: 'Delivery',
            metric2: '4.1 ★',
            metric2Label: 'Rating',
            metric3: '0.1 kg CO2',
            metric3Label: 'Carbon Offset',
            logo: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=80&q=80',
            badge: '⏱️ Ultra-Instant Meal',
            recommended: false
        }
    ],
    cab: [
        {
            app: 'Rapido',
            title: 'Rapido Bike Ride',
            vendor: 'Bike Captain',
            price: 130,
            metric1: '3 mins away',
            metric1Label: 'ETA',
            metric2: '4.8 ★',
            metric2Label: 'Driver Rating',
            metric3: 'Eco-Friendly',
            metric3Label: 'Footprint',
            logo: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=80&q=80',
            badge: '⚡ Lowest Rate & Swift',
            recommended: true
        },
        {
            app: 'Uber',
            title: 'Uber Go Sedan',
            vendor: 'Prime Driver',
            price: 340,
            metric1: '8 mins away',
            metric1Label: 'ETA',
            metric2: '4.7 ★',
            metric2Label: 'Driver Rating',
            metric3: 'Comfort AC',
            metric3Label: 'Travel Class',
            logo: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=80&q=80',
            badge: '🛋️ Executive Level Comfort',
            recommended: false
        },
        {
            app: 'Ola',
            title: 'Ola Mini Hatchback',
            vendor: 'Ola Captain',
            price: 310,
            metric1: '12 mins away',
            metric1Label: 'ETA',
            metric2: '4.5 ★',
            metric2Label: 'Driver Rating',
            metric3: 'Standard Ride',
            metric3Label: 'Travel Class',
            logo: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=80&q=80',
            badge: '🚗 Balanced Trip',
            recommended: false
        }
    ],
    shoes: [
        {
            app: 'Flipkart',
            title: 'Nike Air Max Sports',
            vendor: 'WS Retail',
            price: 1750,
            metric1: '3 Days',
            metric1Label: 'Shipping',
            metric2: '4.2 ★',
            metric2Label: 'Seller Score',
            metric3: 'Easy returns',
            metric3Label: 'Policy',
            logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&q=80',
            badge: '🏷️ Lowest Price Deal',
            recommended: false
        },
        {
            app: 'Amazon',
            title: 'Nike Air Max Sports',
            vendor: 'Cloudtail India',
            price: 1800,
            metric1: 'Next Day Prime',
            metric1Label: 'Shipping',
            metric2: '4.4 ★',
            metric2Label: 'Seller Score',
            metric3: 'A-Z Guarantee',
            metric3Label: 'Policy',
            logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&q=80',
            badge: '🛡️ Trusted & Fast Delivery',
            recommended: true
        },
        {
            app: 'Myntra',
            title: 'Nike Air Max Sports',
            vendor: 'Sherry Premium',
            price: 1990,
            metric1: 'Same Day Delivery',
            metric1Label: 'Shipping',
            metric2: '4.6 ★',
            metric2Label: 'Seller Score',
            metric3: 'Brand Box Packaged',
            metric3Label: 'Experience',
            logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&q=80',
            badge: '✨ Premium Unboxing Pack',
            recommended: false
        }
    ],
    python: [
        {
            app: 'Unstop',
            title: 'Python Coding Labs',
            vendor: 'LPU Coding Hub',
            price: 800,
            metric1: 'Lifetime',
            metric1Label: 'Validity',
            metric2: 'Incubator labs',
            metric2Label: 'Type',
            metric3: 'Hackathon Access',
            metric3Label: 'Benefit',
            logo: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=80&q=80',
            badge: '🏆 Ultimate Hackathon Prep',
            recommended: true
        },
        {
            app: 'Coursera',
            title: 'Python Specialization',
            vendor: 'Michigan University',
            price: 4000,
            metric1: '4 Weeks',
            metric1Label: 'Duration',
            metric2: 'Global Certificate',
            metric2Label: 'Type',
            metric3: 'Resume Shareable',
            metric3Label: 'Benefit',
            logo: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=80&q=80',
            badge: '🎓 University Grade Certificate',
            recommended: false
        }
    ],
    hotel: [
        {
            app: 'OYO',
            title: 'Classic 2B Hotel Room',
            vendor: 'OYO Townhouse',
            price: 1200,
            metric1: 'Per Night',
            metric1Label: 'Rent Structure',
            metric2: 'Free Wi-Fi, AC',
            metric2Label: 'Amenities',
            metric3: 'Flexible Checkin',
            metric3Label: 'Benefit',
            logo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=80&q=80',
            badge: '🏨 Cheap Overnight Stay',
            recommended: false
        },
        {
            app: 'NoBroker',
            title: '1 BHK Co-living PG',
            vendor: 'Sector 4 PG',
            price: 8500,
            metric1: 'Per Month',
            metric1Label: 'Rent Structure',
            metric2: 'No Brokerage Fee',
            metric2Label: 'Advantage',
            metric3: '₹10,000 Deposit',
            metric3Label: 'Security',
            logo: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=80&q=80',
            badge: '🔑 Zero Broker Premium',
            recommended: true
        },
        {
            app: 'PG Booking',
            title: 'Single Sharing PG Room',
            vendor: 'Stanza Living PG',
            price: 15000,
            metric1: 'Per Month',
            metric1Label: 'Rent Structure',
            metric2: 'Food + Gym Included',
            metric2Label: 'Amenities',
            metric3: '1 Month Deposit',
            metric3Label: 'Security',
            logo: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=80&q=80',
            badge: '💎 Full Service Luxury PG',
            recommended: false
        }
    ]
};

// --- Hybrid Service Item Lists ---
const FoodCatalog = [
    { id: 'fd-1', category: 'biryani', name: 'Special Chicken Biryani', desc: 'Saffron rice cooked with rich aromatic herbs & tender chicken pieces.', swiggyPrice: 210, zomatoPrice: 240, blinkitPrice: 180, emoji: '🍛' },
    { id: 'fd-2', category: 'burgers', name: 'Crispy Double Cheese Burger', desc: 'Toasted bun, double cheese slice, special house dressing sauce.', swiggyPrice: 140, zomatoPrice: 150, blinkitPrice: 120, emoji: '🍔' },
    { id: 'fd-3', category: 'pizza', name: 'Gourmet Margherita Pizza', desc: 'Extra fresh mozzarella cheese toppings, premium sourdough crust.', swiggyPrice: 290, zomatoPrice: 310, blinkitPrice: 260, emoji: '🍕' },
    { id: 'fd-4', category: 'grocery', name: 'Quick Breakfast Meal Kit', desc: 'Blinkit Instant Oats + Fresh Cow Milk + Organic Honey Combo pack.', swiggyPrice: 210, zomatoPrice: 230, blinkitPrice: 165, emoji: '🥛' }
];

const ShoppingCatalog = [
    { id: 'sh-1', name: 'Nike Air Max Sneakers', desc: 'Premium shock-absorbing sports running shoes.', amazon: 1800, flipkart: 1750, myntra: 1990, emoji: '👟' },
    { id: 'sh-2', name: 'SuperX Amoled Smartwatch', desc: 'Always-On screen, 10-day battery, active tracker.', amazon: 2400, flipkart: 2200, myntra: 2650, emoji: '⌚' },
    { id: 'sh-3', name: 'Noise-Cancelling Headphones', desc: 'Premium hybrid ANC, 40-hour playback duration.', amazon: 3800, flipkart: 3600, myntra: 4100, emoji: '🎧' },
    { id: 'sh-4', name: 'Ergonomic Mechanical Keyboard', desc: 'Vibrant RGB backlight, hot-swappable brown switches.', amazon: 2900, flipkart: 2800, myntra: 3200, emoji: '⌨️' }
];

const EducationCatalog = [
    { id: 'ed-1', platform: 'unstop', title: 'National Hackathon Challenge', desc: 'Compete with developers across India. Incubation grants up to ₹5 Lakhs.', fee: 350, type: 'Challenge Platform', rating: '4.9 ★', emoji: '🏆' },
    { id: 'ed-2', platform: 'coursera', title: 'React Frontend Specialization', desc: 'Learn design systems, context engines, routers & custom component hooks.', fee: 4200, type: 'University Specialization', rating: '4.8 ★', emoji: '⚛️' },
    { id: 'ed-3', platform: 'unstop', title: 'Advanced Data Structures Lab', desc: 'Practice tree, graph, and memory optimization algorithms for placement tests.', fee: 800, type: 'Incubation Lab Practice', rating: '4.9 ★', emoji: '💻' }
];

const StayCatalog = [
    { id: 'st-1', type: 'hotel', title: 'Townhouse Premier Suite', vendor: 'OYO Townhouse Sector 4', price: 1290, period: 'night', details: 'Full AC room, Free Wi-Fi, swimming pool access', emoji: '🏨' },
    { id: 'st-2', type: 'pg', title: 'Luxury Double Sharing Room', vendor: 'Stanza Living LPU', price: 8900, period: 'month', details: 'Includes three home-cooked meals, gym, laundry support', emoji: '🏢' },
    { id: 'st-3', type: 'apartment', title: 'Modern 1 BHK Studio Flat', vendor: 'NoBroker Sector 9 Layout', price: 13500, period: 'month', details: 'Zero brokerage, near main market hub, private terrace', emoji: '🔑' }
];

// --- Core Helper Utilities ---
function formatCurrency(val) {
    return '₹' + parseFloat(val).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function updateWalletDisplays() {
    document.getElementById('wallet-balance-display').innerText = formatCurrency(State.walletBalance);
    document.getElementById('wallet-ledger-balance').innerText = formatCurrency(State.walletBalance);
}

function triggerToastNotification(title, body) {
    const toast = document.getElementById('toast-success-banner');
    document.getElementById('toast-title-text').innerText = title;
    document.getElementById('toast-body-text').innerText = body;
    
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

// --- Navigation Controller ---
function switchView(viewName) {
    // Save state
    State.currentView = viewName;

    // Toggle active view panel
    document.querySelectorAll('.view-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    const activePanel = document.getElementById(`view-` + viewName);
    if (activePanel) activePanel.classList.add('active');

    // Toggle active navigation items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-view') === viewName) {
            item.classList.add('active');
        }
    });

    // Special view rendering routines
    if (viewName === 'smartswitch') {
        renderSmartSwitch(State.activeSearchQuery);
    } else if (viewName === 'food') {
        renderFoodGrid('all');
        renderCartUI();
    } else if (viewName === 'shopping') {
        renderShoppingGrid();
    } else if (viewName === 'education') {
        renderEducationGrid();
    } else if (viewName === 'stay') {
        renderStayGrid('all');
    } else if (viewName === 'wallet') {
        renderTransactionLedger();
    }
}

// --- Action Drawers Handlers (Biometric Pay Drawer) ---
function openPaymentDrawer(payload) {
    State.checkoutPayload = payload;
    
    document.getElementById('drawer-vendor-title').innerText = payload.vendor;
    document.getElementById('drawer-item-details').innerText = payload.item;
    document.getElementById('drawer-payable-amount').innerText = formatCurrency(payload.price);
    
    // Reset scanner state
    const sensor = document.getElementById('biometric-sensor-icon');
    const statusText = document.getElementById('biometric-sensor-status');
    sensor.className = 'fingerprint-icon';
    statusText.innerText = 'Tap fingerprint to verify & pay';
    statusText.style.color = 'var(--text-muted)';
    
    document.getElementById('global-drawer-scrim').classList.add('active');
    document.getElementById('global-payment-drawer').classList.add('active');
}

function closePaymentDrawer() {
    document.getElementById('global-drawer-scrim').classList.remove('active');
    document.getElementById('global-payment-drawer').classList.remove('active');
    State.checkoutPayload = null;
}

function verifyBiometricScan() {
    const sensor = document.getElementById('biometric-sensor-icon');
    const statusText = document.getElementById('biometric-sensor-status');
    
    if (!State.checkoutPayload) return;
    
    sensor.classList.add('scanning');
    statusText.innerText = 'Verifying secure enclave...';
    statusText.style.color = 'var(--secondary)';
    
    setTimeout(() => {
        sensor.classList.remove('scanning');
        
        // Check if balance sufficient
        if (State.walletBalance >= State.checkoutPayload.price) {
            // Deduct money
            State.walletBalance -= State.checkoutPayload.price;
            updateWalletDisplays();
            
            // Log transaction
            const txId = 'TX-' + Math.floor(1000 + Math.random() * 9000);
            State.transactions.unshift({
                id: txId,
                vendor: State.checkoutPayload.vendor,
                desc: State.checkoutPayload.item,
                amount: State.checkoutPayload.price,
                type: 'debit',
                time: 'Just now'
            });
            
            // Style success
            sensor.classList.add('success');
            statusText.innerText = 'Approved! Payment Successful.';
            statusText.style.color = 'var(--accent)';
            
            // Play success toast
            triggerToastNotification('Transaction Success', `Spent ` + formatCurrency(State.checkoutPayload.price) + ` on ` + State.checkoutPayload.vendor);
            
            // Execute callback
            if (State.checkoutPayload.callback) {
                State.checkoutPayload.callback();
            }
            
            setTimeout(() => {
                closePaymentDrawer();
            }, 1200);
        } else {
            // Fail transaction
            statusText.innerText = 'Declined: Insufficient Funds!';
            statusText.style.color = 'var(--danger)';
            sensor.classList.add('failed');
            
            setTimeout(() => {
                closePaymentDrawer();
                switchView('wallet');
            }, 1500);
        }
    }, 1500);
}

// --- Dynamic Component Renderers ---

// 1. SmartSwitch AI Engine
function renderSmartSwitch(query) {
    const container = document.getElementById('smartswitch-comparison-grid');
    container.innerHTML = '';
    
    let dbKey = 'dinner';
    if (query.includes('cab') || query.includes('ride') || query.includes('taxi')) dbKey = 'cab';
    else if (query.includes('shoe') || query.includes('sneaker') || query.includes('buy')) dbKey = 'shoes';
    else if (query.includes('python') || query.includes('learn') || query.includes('course')) dbKey = 'python';
    else if (query.includes('hotel') || query.includes('stay') || query.includes('pg') || query.includes('rent')) dbKey = 'hotel';
    
    const items = SmartSwitchDB[dbKey];
    if (!items) return;
    
    document.querySelectorAll('.pill').forEach(pill => {
        pill.classList.remove('active');
        if (pill.getAttribute('data-search') === dbKey) {
            pill.classList.add('active');
        }
    });

    items.forEach(item => {
        const isRecommended = item.recommended;
        
        const card = document.createElement('div');
        card.className = `compare-card` + (isRecommended ? ' recommended' : '');
        
        card.innerHTML = `
            ${isRecommended ? `<div class="recommend-tag"><i class="fa-solid fa-wand-magic-sparkles"></i> AI Best Choice</div>` : ''}
            <div>
                <div class="compare-app">
                    <div class="compare-app-logo">
                        <span style="font-weight:700; color:${isRecommended ? 'var(--secondary)' : 'var(--text-muted)'}">${item.app}</span>
                    </div>
                    <div>
                        <div class="compare-title">${item.title}</div>
                        <div class="compare-vendor">${item.vendor}</div>
                    </div>
                </div>
                
                <div class="price-indicator">
                    ₹${item.price}<span>All-inclusive</span>
                </div>
                
                <div style="font-size:11px; font-weight:600; color:var(--secondary); margin-bottom:12px;">
                    ${item.badge}
                </div>
                
                <ul class="metrics-list">
                    <li class="metric-item">
                        <span class="metric-label">${item.metric1Label}</span>
                        <span class="metric-val">${item.metric1}</span>
                    </li>
                    <li class="metric-item">
                        <span class="metric-label">${item.metric2Label}</span>
                        <span class="metric-val">${item.metric2}</span>
                    </li>
                    <li class="metric-item">
                        <span class="metric-label">${item.metric3Label}</span>
                        <span class="metric-val">${item.metric3}</span>
                    </li>
                </ul>
            </div>
            
            <button class="btn-book" data-app="${item.app}" data-price="${item.price}" data-title="${item.title}">
                Confirm via SuperX Wallet
            </button>
        `;
        
        card.querySelector('.btn-book').addEventListener('click', (e) => {
            const btn = e.currentTarget;
            const vendorName = btn.getAttribute('data-app');
            const itemName = btn.getAttribute('data-title');
            const priceVal = parseFloat(btn.getAttribute('data-price'));
            
            openPaymentDrawer({
                vendor: vendorName,
                item: itemName,
                price: priceVal,
                callback: () => {
                    if (dbKey === 'cab') {
                        switchView('cab');
                        startAnimatedCabTracking(vendorName, priceVal);
                    }
                }
            });
        });
        
        container.appendChild(card);
    });
}

// 2. Food Section & Basket
function renderFoodGrid(category) {
    const grid = document.getElementById('food-items-grid');
    grid.innerHTML = '';
    
    const filtered = category === 'all' ? FoodCatalog : FoodCatalog.filter(i => i.category === category);
    
    filtered.forEach(item => {
        const prices = [item.swiggyPrice, item.zomatoPrice, item.blinkitPrice];
        const minPrice = Math.min(...prices);
        
        const card = document.createElement('div');
        card.className = 'dish-card';
        card.innerHTML = `
            <div class="dish-img">${item.emoji}</div>
            <div class="dish-info">
                <div>
                    <div class="dish-name">${item.name}</div>
                    <div class="dish-desc">${item.desc}</div>
                </div>
                
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div style="font-size:12px;">
                        <span style="color:#ef4444; font-weight:700;">Zomato:</span> ₹${item.zomatoPrice} | 
                        <span style="color:#eab308; font-weight:700;">Swiggy:</span> ₹${item.swiggyPrice} | 
                        <span style="color:#22c55e; font-weight:700;">Blinkit:</span> ₹${item.blinkitPrice}
                    </div>
                </div>

                <div class="dish-comparison-bar">
                    <span class="compare-badge-pill best-price">
                        <i class="fa-solid fa-arrow-down"></i> Blinkit best: ₹${minPrice}
                    </span>
                    <button class="btn-add-cart" data-id="${item.id}" data-app="Blinkit" data-price="${item.blinkitPrice}">+</button>
                </div>
            </div>
        `;
        
        card.querySelector('.btn-add-cart').addEventListener('click', (e) => {
            const btn = e.currentTarget;
            const itemId = btn.getAttribute('data-id');
            const appVendor = btn.getAttribute('data-app');
            const price = parseFloat(btn.getAttribute('data-price'));
            
            const originalItem = FoodCatalog.find(f => f.id === itemId);
            if (originalItem) {
                addToBasket({
                    id: originalItem.id,
                    name: originalItem.name,
                    price: price,
                    vendor: appVendor
                });
            }
        });
        
        grid.appendChild(card);
    });
}

function addToBasket(item) {
    const existing = State.cart.find(c => c.id === item.id);
    if (existing) {
        existing.qty++;
    } else {
        State.cart.push({ ...item, qty: 1 });
    }
    renderCartUI();
}

function renderCartUI() {
    const emptyBox = document.getElementById('cart-container-empty');
    const activeBox = document.getElementById('cart-container-active');
    const itemsList = document.getElementById('cart-items-list');
    
    if (State.cart.length === 0) {
        emptyBox.style.display = 'block';
        activeBox.style.display = 'none';
        return;
    }
    
    emptyBox.style.display = 'none';
    activeBox.style.display = 'block';
    
    itemsList.innerHTML = '';
    let subtotal = 0;
    
    State.cart.forEach(item => {
        const cost = item.price * item.qty;
        subtotal += cost;
        
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div>
                <div style="font-weight:600;">${item.name}</div>
                <div style="font-size:11px; color:var(--text-muted);">Vendor: ${item.vendor} x ${item.qty}</div>
            </div>
            <div style="font-weight:700;">₹${cost}</div>
        `;
        itemsList.appendChild(row);
    });
    
    const couponDiscount = 30;
    const total = Math.max(0, subtotal - couponDiscount);
    
    document.getElementById('cart-subtotal').innerText = '₹' + subtotal;
    document.getElementById('cart-total').innerText = '₹' + total;
}

// 3. Cab Rides & SVGs Map Routing
let cabMockUpdateInterval = null;

function renderCabsComparison() {
    const pickup = document.getElementById('cab-pickup-input').value;
    const drop = document.getElementById('cab-drop-input').value;
    const container = document.getElementById('cabs-list-container');
    
    container.innerHTML = '';
    
    const rides = SmartSwitchDB.cab;
    rides.forEach(ride => {
        const row = document.createElement('div');
        row.className = `ride-row ` + ride.app.toLowerCase();
        row.setAttribute('data-app', ride.app);
        row.setAttribute('data-price', ride.price);
        row.setAttribute('data-title', ride.title);
        
        row.innerHTML = `
            <div class="ride-meta">
                <div class="ride-provider-logo">${ride.app}</div>
                <div>
                    <div class="ride-type">${ride.title}</div>
                    <div class="ride-duration">${ride.metric1} | ${ride.metric2}</div>
                </div>
            </div>
            <div class="ride-price">₹${ride.price}</div>
        `;
        
        row.addEventListener('click', (e) => {
            document.querySelectorAll('.ride-row').forEach(r => r.classList.remove('selected'));
            row.classList.add('selected');
            
            State.selectedCab = {
                app: ride.app,
                price: ride.price,
                title: ride.title
            };
            
            drawRoutePathOnVectorMap();
            
            document.getElementById('btn-book-ride-confirm').style.display = 'block';
            document.getElementById('btn-book-ride-confirm').style.background = 'linear-gradient(135deg, var(--secondary), #0891b2)';
            document.getElementById('btn-book-ride-confirm').style.color = 'var(--bg-dark)';
            document.getElementById('btn-book-ride-confirm').innerText = `Confirm Book ` + ride.app;
        });
        
        container.appendChild(row);
    });
}

function drawRoutePathOnVectorMap() {
    const route = document.getElementById('route-path');
    const userMarker = document.getElementById('marker-user');
    const destMarker = document.getElementById('marker-dest');
    
    userMarker.setAttribute('transform', 'translate(250, 180)');
    destMarker.setAttribute('transform', 'translate(525, 350)');
    
    userMarker.style.display = 'block';
    destMarker.style.display = 'block';
    
    route.setAttribute('d', 'M 250,180 H 400 V 260 H 525 V 350');
    route.style.display = 'block';
}

function startAnimatedCabTracking(provider, price) {
    const overlay = document.getElementById('cab-tracking-overlay');
    const statusTitle = document.getElementById('tracking-status-title');
    const statusSub = document.getElementById('tracking-status-subtitle');
    const activeCar = document.getElementById('cab-car-active');
    
    overlay.classList.add('active');
    statusTitle.innerText = `Connecting to ` + provider + ` driver...`;
    statusSub.innerText = `Negotiating matching fare of ` + formatCurrency(price);
    
    let countdown = 3;
    if (cabMockUpdateInterval) clearInterval(cabMockUpdateInterval);
    
    cabMockUpdateInterval = setInterval(() => {
        countdown--;
        if (countdown === 2) {
            statusTitle.innerText = `Driver Accepted!`;
            statusSub.innerText = `Captain Amit Singh is arriving in a White Swift (₹` + price + `)`;
        } else if (countdown === 0) {
            clearInterval(cabMockUpdateInterval);
            overlay.classList.remove('active');
            
            triggerToastNotification('Ride Booked!', `Your driver is on the way!`);
            animateCabMarkerMoving();
        }
    }, 1500);
}

function animateCabMarkerMoving() {
    const activeCar = document.getElementById('cab-car-active');
    activeCar.style.display = 'block';
    
    let currentStep = 0;
    let x = 250;
    let y = 180;
    
    if (cabMockUpdateInterval) clearInterval(cabMockUpdateInterval);
    
    cabMockUpdateInterval = setInterval(() => {
        if (currentStep === 0) {
            x += 15;
            if (x >= 400) { x = 400; currentStep = 1; }
        } else if (currentStep === 1) {
            y += 10;
            if (y >= 260) { y = 260; currentStep = 2; }
        } else if (currentStep === 2) {
            x += 15;
            if (x >= 525) {
                x = 525;
                currentStep = 3;
                clearInterval(cabMockUpdateInterval);
                triggerToastNotification('Ride Completed', 'You have arrived safely at LPU Incubation Center!');
                
                document.getElementById('route-path').style.display = 'none';
                document.getElementById('marker-user').style.display = 'none';
                document.getElementById('marker-dest').style.display = 'none';
                activeCar.style.display = 'none';
                document.getElementById('btn-book-ride-confirm').style.display = 'none';
                return;
            }
        }
        
        activeCar.setAttribute('transform', `translate(` + x + `, ` + y + `)`);
    }, 150);
}

// 4. E-Commerce / Shopping Console
function renderShoppingGrid() {
    const grid = document.getElementById('shopping-grid-items');
    grid.innerHTML = '';
    
    ShoppingCatalog.forEach(item => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div>
                <div class="product-emoji">${item.emoji}</div>
                <div class="product-name">${item.name}</div>
                <p style="font-size:12px; color:var(--text-muted); margin-top:4px;">${item.desc}</p>
                
                <div class="product-comparison-block">
                    <div class="product-vendor-price recommended">
                        <span>Amazon (Prime):</span> <strong>₹${item.amazon}</strong>
                    </div>
                    <div class="product-vendor-price">
                        <span>Flipkart:</span> <strong>₹${item.flipkart}</strong>
                    </div>
                    <div class="product-vendor-price">
                        <span>Myntra:</span> <strong>₹${item.myntra}</strong>
                    </div>
                </div>
            </div>
            
            <button class="btn-book" style="font-size: 12px; padding: 10px;" data-vendor="Amazon" data-price="${item.amazon}" data-name="${item.name}">
                Buy at Amazon ₹${item.amazon}
            </button>
        `;
        
        card.querySelector('.btn-book').addEventListener('click', (e) => {
            const btn = e.currentTarget;
            const vendor = btn.getAttribute('data-vendor');
            const price = parseFloat(btn.getAttribute('data-price'));
            const name = btn.getAttribute('data-name');
            
            openPaymentDrawer({
                vendor: vendor,
                item: name,
                price: price,
                callback: () => {
                    triggerToastNotification('Shopping Order Confirmed', `Order dispatched from Amazon hub`);
                }
            });
        });
        
        grid.appendChild(card);
    });
}

// 5. Education Hub
function renderEducationGrid() {
    const grid = document.getElementById('edu-grid-items');
    grid.innerHTML = '';
    
    EducationCatalog.forEach(item => {
        const card = document.createElement('div');
        card.className = `course-card ` + item.platform;
        
        card.innerHTML = `
            <div>
                <div class="course-platform-badge">${item.platform.toUpperCase()}</div>
                <div class="course-title">${item.title}</div>
                <p style="font-size:12px; color:var(--text-muted); margin-top:8px; line-height:1.5;">${item.desc}</p>
                
                <div class="course-details-row" style="margin-top:20px;">
                    <div>Rating: <strong>${item.rating}</strong></div>
                    <div>Category: <strong>${item.type}</strong></div>
                </div>
            </div>
            
            <button class="btn-book" style="background:var(--primary);" data-platform="${item.platform}" data-price="${item.fee}" data-title="${item.title}">
                Enroll with SuperX Wallet (₹${item.fee})
            </button>
        `;
        
        card.querySelector('.btn-book').addEventListener('click', (e) => {
            const btn = e.currentTarget;
            const platformName = btn.getAttribute('data-platform').toUpperCase();
            const feeVal = parseFloat(btn.getAttribute('data-price'));
            const name = btn.getAttribute('data-title');
            
            openPaymentDrawer({
                vendor: platformName,
                item: name,
                price: feeVal,
                callback: () => {
                    triggerToastNotification('Enrollment Success', `Welcome aboard! Challenge details sent to mail.`);
                }
            });
        });
        
        grid.appendChild(card);
    });
}

// 6. Rent / Stays Properties
function renderStayGrid(typeFilter) {
    const grid = document.getElementById('stay-grid-items');
    grid.innerHTML = '';
    
    const filtered = typeFilter === 'all' ? StayCatalog : StayCatalog.filter(s => s.type === typeFilter);
    
    filtered.forEach(stay => {
        const card = document.createElement('div');
        card.className = 'stay-card';
        
        card.innerHTML = `
            <div class="stay-image-placeholder">${stay.emoji}</div>
            <div class="stay-content">
                <span class="stay-type">${stay.type.toUpperCase()}</span>
                <div class="stay-title">${stay.title}</div>
                <p style="font-size: 11px; color: var(--text-muted); margin-bottom: 16px;">${stay.details}</p>
                
                <div class="stay-price-row">
                    <div class="stay-price">₹${stay.price}<span>/${stay.period}</span></div>
                    <button class="btn-book" style="width:auto; padding:8px 18px; font-size:12px;" data-vendor="${stay.vendor}" data-price="${stay.price}" data-title="${stay.title}">
                        Book Stay
                    </button>
                </div>
            </div>
        `;
        
        card.querySelector('.btn-book').addEventListener('click', (e) => {
            const btn = e.currentTarget;
            const vendor = btn.getAttribute('data-vendor');
            const price = parseFloat(btn.getAttribute('data-price'));
            const title = btn.getAttribute('data-title');
            
            openPaymentDrawer({
                vendor: vendor,
                item: title,
                price: price,
                callback: () => {
                    triggerToastNotification('Booking Successful', `Reservation code locked in wallet.`);
                }
            });
        });
        
        grid.appendChild(card);
    });
}

// 7. Wallet Transaction Ledgers
function renderTransactionLedger() {
    const container = document.getElementById('wallet-transactions-list');
    container.innerHTML = '';
    
    if (State.transactions.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding: 40px; color:var(--text-muted);">No transaction activities found.</div>`;
        return;
    }
    
    State.transactions.forEach(tx => {
        const item = document.createElement('div');
        item.className = `tx-item ` + tx.type;
        
        const sign = tx.type === 'credit' ? '+' : '-';
        const displayAmount = sign + ` ₹` + tx.amount.toLocaleString('en-IN');
        
        item.innerHTML = `
            <div class="tx-icon-desc">
                <div class="tx-badge-icon">
                    <i class="fa-solid ` + (tx.type === 'credit' ? 'fa-arrow-down-long' : 'fa-arrow-up-long') + `"></i>
                </div>
                <div class="tx-desc">
                    <h4>${tx.vendor}</h4>
                    <span>${tx.desc} • ${tx.time}</span>
                </div>
            </div>
            <div class="tx-amount">${displayAmount}</div>
        `;
        
        container.appendChild(item);
    });
}

// --- Dynamic Event Listeners Wire-up ---
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-menu .nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const viewName = item.getAttribute('data-view');
            switchView(viewName);
        });
    });

    const globalSearch = document.getElementById('global-search');
    globalSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = globalSearch.value.trim().toLowerCase();
            if (query) {
                State.activeSearchQuery = query;
                switchView('smartswitch');
            }
        }
    });

    document.getElementById('header-wallet-btn').addEventListener('click', () => {
        switchView('wallet');
    });

    document.querySelectorAll('.launcher-button').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetLaunch = btn.getAttribute('data-launch');
            switchView(targetLaunch);
        });
    });

    document.querySelectorAll('.pill').forEach(pill => {
        pill.addEventListener('click', () => {
            const searchKeyword = pill.getAttribute('data-search');
            State.activeSearchQuery = searchKeyword;
            renderSmartSwitch(searchKeyword);
        });
    });

    document.querySelectorAll('.food-category-item').forEach(cat => {
        cat.addEventListener('click', () => {
            document.querySelectorAll('.food-category-item').forEach(c => c.classList.remove('active'));
            cat.add('active');
            
            const category = cat.getAttribute('data-category');
            renderFoodGrid(category);
        });
    });

    document.getElementById('btn-food-checkout').addEventListener('click', () => {
        if (State.cart.length === 0) return;
        
        let subtotal = 0;
        State.cart.forEach(i => subtotal += (i.price * i.qty));
        const total = Math.max(0, subtotal - 30);
        
        openPaymentDrawer({
            vendor: 'Swiggy / Blinkit Checkout',
            item: State.cart.map(i => i.qty + 'x ' + i.name).join(', '),
            price: total,
            callback: () => {
                State.cart = [];
                renderCartUI();
                switchView('wallet');
            }
        });
    });

    document.getElementById('btn-search-cabs').addEventListener('click', () => {
        const pickup = document.getElementById('cab-pickup-input').value.trim();
        const drop = document.getElementById('cab-drop-input').value.trim();
        
        if (pickup && drop) {
            renderCabsComparison();
            drawRoutePathOnVectorMap();
        }
    });

    document.getElementById('btn-book-ride-confirm').addEventListener('click', () => {
        if (!State.selectedCab) return;
        
        openPaymentDrawer({
            vendor: State.selectedCab.app + ' Cabs Inc.',
            item: `Ride from Sector 4 to LPU Incubation`,
            price: State.selectedCab.price,
            callback: () => {
                startAnimatedCabTracking(State.selectedCab.app, State.selectedCab.price);
            }
        });
    });

    document.getElementById('biometric-sensor-icon').addEventListener('click', () => {
        verifyBiometricScan();
    });

    document.getElementById('btn-close-drawer').addEventListener('click', () => {
        closePaymentDrawer();
    });

    document.querySelectorAll('.stay-filters .pill').forEach(filterPill => {
        filterPill.addEventListener('click', () => {
            document.querySelectorAll('.stay-filters .pill').forEach(p => p.classList.remove('active'));
            filterPill.classList.add('active');
            
            const selectedType = filterPill.getAttribute('data-stay-type');
            renderStayGrid(selectedType);
        });
    });

    document.getElementById('btn-wallet-add-fund').addEventListener('click', () => {
        document.getElementById('global-drawer-scrim').classList.add('active');
        document.getElementById('add-funds-drawer').classList.add('active');
    });

    document.getElementById('btn-close-funds-drawer').addEventListener('click', () => {
        document.getElementById('global-drawer-scrim').classList.remove('active');
        document.getElementById('add-funds-drawer').classList.remove('active');
    });

    document.getElementById('btn-confirm-add-funds').addEventListener('click', () => {
        const amountInput = parseFloat(document.getElementById('add-fund-amount-input').value);
        if (amountInput > 0) {
            State.walletBalance += amountInput;
            updateWalletDisplays();
            
            State.transactions.unshift({
                id: 'TX-' + Math.floor(1000 + Math.random() * 9000),
                vendor: 'SuperX Load Escrow',
                desc: 'Added money via UPI/Bank Netting',
                amount: amountInput,
                type: 'credit',
                time: 'Just now'
            });
            
            document.getElementById('global-drawer-scrim').classList.remove('active');
            document.getElementById('add-funds-drawer').classList.remove('active');
            
            triggerToastNotification('Funds Added', `Added ` + formatCurrency(amountInput) + ` successfully.`);
            
            if (State.currentView === 'wallet') {
                renderTransactionLedger();
            }
        }
    });

    document.getElementById('btn-wallet-qr').addEventListener('click', () => {
        openPaymentDrawer({
            vendor: 'LPU Nescafe Cafe Point',
            item: 'Scan & Pay: Coffee & Sandwich',
            price: 120.00,
            callback: () => {
                triggerToastNotification('Biometric QR Approved', 'Nescafe counter cleared');
            }
        });
    });

    document.getElementById('btn-cancel-ride').addEventListener('click', () => {
        if (cabMockUpdateInterval) clearInterval(cabMockUpdateInterval);
        document.getElementById('cab-tracking-overlay').classList.remove('active');
        triggerToastNotification('Ride Cancelled', 'Booking request cancelled successfully.');
    });

    updateWalletDisplays();
    switchView('dashboard');
});
