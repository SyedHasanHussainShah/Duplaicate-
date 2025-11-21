// ===================================
// GreenLeaf Nursery - JavaScript
// Order Management System
// ===================================

// Initialize AOS Animation
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });
    
    updateCartCount();
    updateWalletBalance();
});

// ===================================
// Data Storage (LocalStorage)
// ===================================

// Sample Products Data
const sampleProducts = [
    {
        id: 1,
        name: "Monstera Deliciosa",
        price: 45.99,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400",
        category: "Indoor",
        stock: 15,
        nursery: "Green Paradise Nursery",
        description: "Beautiful tropical plant"
    },
    {
        id: 2,
        name: "Snake Plant",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400",
        category: "Indoor",
        stock: 25,
        nursery: "Urban Garden Center",
        description: "Low maintenance plant"
    },
    {
        id: 3,
        name: "Fiddle Leaf Fig",
        price: 65.99,
        image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400",
        category: "Indoor",
        stock: 8,
        nursery: "Green Paradise Nursery",
        description: "Statement indoor tree"
    },
    {
        id: 4,
        name: "Pothos",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400",
        category: "Indoor",
        stock: 30,
        nursery: "Plant Haven",
        description: "Easy care trailing plant"
    },
    {
        id: 5,
        name: "Rose Seeds",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
        category: "Seeds",
        stock: 50,
        nursery: "Seed Specialists",
        description: "Premium rose seeds"
    },
    {
        id: 6,
        name: "Succulent Mix",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400",
        category: "Outdoor",
        stock: 20,
        nursery: "Desert Dreams",
        description: "Assorted succulents"
    }
];

// Initialize localStorage with sample data if empty
function initializeData() {
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(sampleProducts));
    }
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('orders')) {
        localStorage.setItem('orders', JSON.stringify([]));
    }
    if (!localStorage.getItem('wallet')) {
        localStorage.setItem('wallet', '500.00');
    }
    if (!localStorage.getItem('addresses')) {
        localStorage.setItem('addresses', JSON.stringify([
            {
                id: 1,
                name: "John Doe",
                phone: "+92 300 1234567",
                street: "123 Garden Street",
                city: "Lahore",
                postal: "54000",
                isDefault: true
            }
        ]));
    }
}

initializeData();

// ===================================
// Cart Functions
// ===================================

function addToCart(productId) {
    const products = JSON.parse(localStorage.getItem('products'));
    const cart = JSON.parse(localStorage.getItem('cart'));
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showNotification('Product not found', 'error');
        return;
    }
    
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        if (cartItem.quantity < product.stock) {
            cartItem.quantity++;
            showNotification('Quantity updated in cart', 'success');
        } else {
            showNotification('Not enough stock available', 'error');
            return;
        }
    } else {
        if (product.stock > 0) {
            cart.push({
                ...product,
                quantity: 1
            });
            showNotification('Added to cart successfully', 'success');
        } else {
            showNotification('Product out of stock', 'error');
            return;
        }
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
    updateCartSummary();
    showNotification('Item removed from cart', 'info');
}

function updateQuantity(productId, change) {
    const cart = JSON.parse(localStorage.getItem('cart'));
    const products = JSON.parse(localStorage.getItem('products'));
    const cartItem = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (cartItem) {
        const newQuantity = cartItem.quantity + change;
        
        if (newQuantity > 0 && newQuantity <= product.stock) {
            cartItem.quantity = newQuantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
            updateCartSummary();
        } else if (newQuantity > product.stock) {
            showNotification('Not enough stock available', 'error');
        }
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('#cartCount');
    badges.forEach(badge => badge.textContent = count);
}

function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart'));
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        emptyCart.style.display = 'flex';
        return;
    }
    
    cartItems.style.display = 'block';
    emptyCart.style.display = 'none';
    
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="premium-cart-item" data-aos="fade-up" data-aos-delay="${index * 100}">
            <div class="cart-item-image-container">
                <img src="${item.image}" alt="${item.name}" class="premium-cart-image">
                <div class="item-badge">
                    <i class="bi bi-check-circle-fill"></i>
                </div>
            </div>
            
            <div class="cart-item-details">
                <div class="item-header">
                    <div>
                        <h5 class="item-name">${item.name}</h5>
                        <p class="item-nursery">
                            <i class="bi bi-shop"></i> ${item.nursery}
                        </p>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove item">
                        <i class="bi bi-x-circle"></i>
                    </button>
                </div>
                
                <div class="item-footer">
                    <div class="item-price">
                        <span class="price-label">Price</span>
                        <span class="price-value">$${item.price.toFixed(2)}</span>
                    </div>
                    
                    <div class="premium-quantity-control">
                        <button class="qty-btn qty-minus" onclick="updateQuantity(${item.id}, -1)">
                            <i class="bi bi-dash"></i>
                        </button>
                        <input type="text" class="qty-input" value="${item.quantity}" readonly>
                        <button class="qty-btn qty-plus" onclick="updateQuantity(${item.id}, 1)">
                            <i class="bi bi-plus"></i>
                        </button>
                    </div>
                    
                    <div class="item-total">
                        <span class="total-label">Total</span>
                        <span class="total-value">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('cart'));
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = cart.length > 0 ? 15.00 : 0;
    const tax = subtotal * 0.05;
    const total = subtotal + deliveryFee + tax;
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('deliveryFee').textContent = deliveryFee.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

function proceedToCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart'));
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    window.location.href = 'checkout.html';
}

// ===================================
// Checkout Functions
// ===================================

let currentStep = 1;
let selectedDeliveryMethod = null;

function loadCheckoutData() {
    const cart = JSON.parse(localStorage.getItem('cart'));
    const orderItemsList = document.getElementById('orderItemsList');
    
    if (orderItemsList) {
        orderItemsList.innerHTML = cart.map(item => `
            <div class="d-flex justify-content-between mb-2">
                <span>${item.name} x${item.quantity}</span>
                <span class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');
    }
    
    updateCheckoutSummary();
}

function updateCheckoutSummary() {
    const cart = JSON.parse(localStorage.getItem('cart'));
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = selectedDeliveryMethod ? getDeliveryFee(selectedDeliveryMethod) : 15.00;
    const tax = subtotal * 0.05;
    const total = subtotal + deliveryFee + tax;
    
    document.getElementById('summarySubtotal').textContent = subtotal.toFixed(2);
    document.getElementById('summaryDelivery').textContent = deliveryFee.toFixed(2);
    document.getElementById('summaryTax').textContent = tax.toFixed(2);
    document.getElementById('summaryTotal').textContent = total.toFixed(2);
    document.getElementById('orderTotal').textContent = total.toFixed(2);
    
    const wallet = parseFloat(localStorage.getItem('wallet'));
    document.getElementById('remainingBalance').textContent = (wallet - total).toFixed(2);
}

function getDeliveryFee(method) {
    const fees = {
        'bilty': 15.00,
        'tcs': 25.00,
        'pakpost': 10.00
    };
    return fees[method] || 15.00;
}

function loadSavedAddresses() {
    const addresses = JSON.parse(localStorage.getItem('addresses'));
    const container = document.getElementById('savedAddresses');
    
    if (container) {
        container.innerHTML = addresses.map(addr => `
            <div class="col-md-6">
                <div class="card ${addr.isDefault ? 'border-success' : ''}" onclick="selectAddress(${addr.id})">
                    <div class="card-body">
                        ${addr.isDefault ? '<span class="badge bg-success mb-2">Default</span>' : ''}
                        <h6>${addr.name}</h6>
                        <p class="mb-0 small">${addr.street}, ${addr.city} ${addr.postal}</p>
                        <p class="mb-0 small text-muted">${addr.phone}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function showNewAddressForm() {
    document.getElementById('newAddressForm').style.display = 'block';
}

function selectAddress(addressId) {
    console.log('Selected address:', addressId);
}

function selectDelivery(method) {
    selectedDeliveryMethod = method;
    document.querySelectorAll('.delivery-option').forEach(opt => {
        opt.classList.remove('border-success');
    });
    event.currentTarget.classList.add('border-success');
    updateCheckoutSummary();
}

function nextStep(step) {
    document.getElementById(`step${currentStep}`).style.display = 'none';
    document.getElementById(`step${step}`).style.display = 'block';
    
    document.querySelectorAll('.progress-step').forEach((el, index) => {
        if (index < step) {
            el.classList.add('completed');
        }
        if (index === step - 1) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });
    
    currentStep = step;
}

function prevStep(step) {
    nextStep(step);
}

function placeOrder() {
    const termsCheck = document.getElementById('termsCheck');
    if (!termsCheck.checked) {
        showNotification('Please accept terms and conditions', 'error');
        return;
    }
    
    const cart = JSON.parse(localStorage.getItem('cart'));
    const wallet = parseFloat(localStorage.getItem('wallet'));
    const total = parseFloat(document.getElementById('orderTotal').textContent);
    
    if (wallet < total) {
        showNotification('Insufficient wallet balance', 'error');
        return;
    }
    
    const orderId = 'ORD' + Date.now();
    const otp = Math.floor(100000 + Math.random() * 900000);
    
    const order = {
        id: orderId,
        items: cart,
        total: total,
        status: 'processing',
        date: new Date().toISOString(),
        delivery: selectedDeliveryMethod || 'bilty',
        otp: otp,
        stages: [
            { name: 'Order Placed', completed: true, date: new Date().toISOString() },
            { name: 'Accepted by Nursery', completed: false },
            { name: 'Preparing Order', completed: false },
            { name: 'Shipped', completed: false },
            { name: 'Delivered', completed: false }
        ]
    };
    
    const orders = JSON.parse(localStorage.getItem('orders'));
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    localStorage.setItem('wallet', (wallet - total).toFixed(2));
    localStorage.setItem('cart', JSON.stringify([]));
    
    document.getElementById('orderId').textContent = orderId;
    document.getElementById('orderOTP').textContent = otp;
    
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
    
    updateCartCount();
}

// ===================================
// Orders Functions
// ===================================

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders'));
    const ordersList = document.getElementById('ordersList');
    
    if (!ordersList) return;
    
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-box-seam display-1 text-muted"></i>
                <h4 class="mt-3 text-muted">No orders yet</h4>
                <a href="index.html" class="btn btn-success mt-3">Start Shopping</a>
            </div>
        `;
        return;
    }
    
    ordersList.innerHTML = orders.reverse().map(order => `
        <div class="order-card" data-aos="fade-up">
            <div class="order-header">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <h5 class="mb-1">${order.id}</h5>
                        <small>${new Date(order.date).toLocaleDateString()}</small>
                    </div>
                    <span class="order-status ${order.status}">${order.status.toUpperCase()}</span>
                </div>
            </div>
            <div class="order-body">
                <div class="row">
                    <div class="col-md-8">
                        <h6 class="mb-3">Order Items:</h6>
                        ${order.items.map(item => `
                            <div class="d-flex align-items-center mb-2">
                                <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;" class="me-3">
                                <div>
                                    <p class="mb-0">${item.name} x${item.quantity}</p>
                                    <small class="text-muted">$${(item.price * item.quantity).toFixed(2)}</small>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="col-md-4 text-md-end">
                        <h6 class="mb-2">Total: <span class="text-success">$${order.total.toFixed(2)}</span></h6>
                        <p class="mb-2"><small>Delivery: ${order.delivery.toUpperCase()}</small></p>
                        <p class="mb-3"><small>OTP: <span class="badge bg-success">${order.otp}</span></small></p>
                        <div class="d-flex flex-column gap-2">
                            <button class="btn btn-success btn-sm" onclick="trackOrder('${order.id}')">
                                <i class="bi bi-geo-alt"></i> Track Order
                            </button>
                            <button class="btn btn-outline-success btn-sm" onclick="viewOrderDetails('${order.id}')">
                                <i class="bi bi-eye"></i> View Details
                            </button>
                            ${order.status === 'delivered' ? `
                                <button class="btn btn-warning btn-sm" onclick="openRatingModal('${order.id}')">
                                    <i class="bi bi-star"></i> Rate Order
                                </button>
                                <button class="btn btn-danger btn-sm" onclick="openComplaintModal('${order.id}')">
                                    <i class="bi bi-exclamation-triangle"></i> Complaint
                                </button>
                            ` : `
                                <button class="btn btn-info btn-sm" onclick="openInquiryModal('${order.id}')">
                                    <i class="bi bi-question-circle"></i> Inquiry
                                </button>
                            `}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function filterOrders(filter) {
    console.log('Filter orders:', filter);
}

function trackOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders'));
    const order = orders.find(o => o.id === orderId);
    
    document.getElementById('trackOrderId').textContent = orderId;
    document.getElementById('trackDelivery').textContent = order.delivery.toUpperCase();
    document.getElementById('trackOTP').textContent = order.otp;
    document.getElementById('trackETA').textContent = '3-5 days';
    
    const timeline = document.getElementById('trackingTimeline');
    timeline.innerHTML = order.stages.map((stage, index) => `
        <div class="timeline-item ${stage.completed ? 'completed' : ''} ${!stage.completed && index === order.stages.findIndex(s => !s.completed) ? 'active' : ''}">
            <div class="timeline-icon">
                <i class="bi ${stage.completed ? 'bi-check' : 'bi-circle'}"></i>
            </div>
            <div class="timeline-content">
                <h6 class="mb-1">${stage.name}</h6>
                ${stage.completed ? `<small class="text-muted">${new Date(stage.date).toLocaleString()}</small>` : '<small class="text-muted">Pending</small>'}
            </div>
        </div>
    `).join('');
    
    const modal = new bootstrap.Modal(document.getElementById('trackingModal'));
    modal.show();
}

function viewOrderDetails(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders'));
    const order = orders.find(o => o.id === orderId);
    
    const content = document.getElementById('orderDetailsContent');
    content.innerHTML = `
        <h6>Order ID: ${order.id}</h6>
        <p>Date: ${new Date(order.date).toLocaleString()}</p>
        <p>Status: <span class="order-status ${order.status}">${order.status.toUpperCase()}</span></p>
        <p>Total: $${order.total.toFixed(2)}</p>
        <p>Delivery Method: ${order.delivery.toUpperCase()}</p>
        <p>OTP: <span class="badge bg-success">${order.otp}</span></p>
        <hr>
        <h6>Items:</h6>
        ${order.items.map(item => `
            <div class="d-flex justify-content-between mb-2">
                <span>${item.name} x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('')}
    `;
    
    const modal = new bootstrap.Modal(document.getElementById('orderDetailsModal'));
    modal.show();
}

function openRatingModal(orderId) {
    document.getElementById('ratingOrderId').value = orderId;
    const modal = new bootstrap.Modal(document.getElementById('ratingModal'));
    modal.show();
}

function openComplaintModal(orderId) {
    document.getElementById('complaintOrderId').value = orderId;
    const modal = new bootstrap.Modal(document.getElementById('complaintModal'));
    modal.show();
}

function openInquiryModal(orderId) {
    document.getElementById('inquiryOrderId').value = orderId;
    const modal = new bootstrap.Modal(document.getElementById('inquiryModal'));
    modal.show();
}

function submitRating() {
    showNotification('Thank you for your review!', 'success');
    bootstrap.Modal.getInstance(document.getElementById('ratingModal')).hide();
}

function submitComplaint() {
    showNotification('Complaint submitted successfully', 'success');
    bootstrap.Modal.getInstance(document.getElementById('complaintModal')).hide();
}

function submitInquiry() {
    showNotification('Inquiry sent successfully', 'success');
    bootstrap.Modal.getInstance(document.getElementById('inquiryModal')).hide();
}

function initializeStarRatings() {
    document.querySelectorAll('.star-rating').forEach(rating => {
        rating.querySelectorAll('i').forEach(star => {
            star.addEventListener('click', function() {
                const value = this.dataset.rating;
                const parent = this.parentElement;
                parent.querySelectorAll('i').forEach((s, index) => {
                    if (index < value) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
            });
        });
    });
}

// ===================================
// Admin Functions
// ===================================

function loadAdminDashboard() {
    const orders = JSON.parse(localStorage.getItem('orders'));
    
    document.getElementById('totalOrders').textContent = orders.length;
    document.getElementById('pendingOrders').textContent = orders.filter(o => o.status === 'processing').length;
    document.getElementById('totalComplaints').textContent = '0';
    
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    document.getElementById('totalRevenue').textContent = revenue.toFixed(2);
    
    loadRecentOrders();
}

function loadRecentOrders() {
    const orders = JSON.parse(localStorage.getItem('orders'));
    const table = document.getElementById('recentOrdersTable');
    
    if (table) {
        table.innerHTML = orders.slice(0, 5).map(order => `
            <tr>
                <td>${order.id}</td>
                <td>Customer</td>
                <td>$${order.total.toFixed(2)}</td>
                <td><span class="order-status ${order.status}">${order.status}</span></td>
                <td><button class="btn btn-sm btn-success" onclick="viewOrderDetails('${order.id}')">View</button></td>
            </tr>
        `).join('');
    }
}

function showSection(section) {
    document.querySelectorAll('.admin-content-section').forEach(s => s.style.display = 'none');
    document.getElementById(section).style.display = 'block';
    
    document.querySelectorAll('.admin-sidebar .list-group-item').forEach(item => {
        item.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
}

function initializeChart() {
    const ctx = document.getElementById('orderChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Processing', 'Shipped', 'Delivered'],
                datasets: [{
                    data: [12, 19, 30],
                    backgroundColor: ['#ffc107', '#0dcaf0', '#198754']
                }]
            }
        });
    }
}

// ===================================
// Utility Functions
// ===================================

function updateWalletBalance() {
    const wallet = localStorage.getItem('wallet');
    document.querySelectorAll('#walletBalance, #walletBalanceCart, #walletBalanceCheckout').forEach(el => {
        if (el) el.textContent = wallet;
    });
}

function showNotification(message, type) {
    const colors = {
        success: '#198754',
        error: '#dc3545',
        info: '#0dcaf0',
        warning: '#ffc107'
    };
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function applyPromo() {
    showNotification('Promo code applied!', 'success');
}

// ===================================
// Load Products on Home Page
// ===================================

function loadProducts() {
    const products = JSON.parse(localStorage.getItem('products'));
    const grid = document.getElementById('productGrid');
    
    if (!grid) return;
    
    grid.innerHTML = products.map(product => `
        <div class="col-md-4" data-aos="fade-up">
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    <span class="product-badge">${product.category}</span>
                </div>
                <div class="product-body">
                    <h5 class="mb-2">${product.name}</h5>
                    <p class="text-muted small mb-2">${product.nursery}</p>
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h4 class="text-success mb-0">$${product.price.toFixed(2)}</h4>
                        <span class="stock-badge ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock'}">
                            ${product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                        </span>
                    </div>
                    <button class="btn btn-success w-100" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="bi bi-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load products on page load
if (document.getElementById('productGrid')) {
    loadProducts();
}
