// Shopping Cart Functions

// Initialize cart from localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Add item to cart
function addToCart(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            quantity: quantity
        });
    }

    saveCart(cart);
    showNotification(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
}

// Update cart item count in navigation
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = `(${totalItems})`;
    });
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #2ecc71;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);

// Search functionality (optional enhancement)
function searchProducts(query) {
    return PRODUCTS.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
}

// Sort products
function sortProducts(products, sortBy) {
    const sorted = [...products];
    switch (sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        default:
            return sorted;
    }
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Calculate shipping
function calculateShipping(subtotal, method = 'standard') {
    if (subtotal >= 50) return 0; // Free shipping on orders over $50
    
    switch (method) {
        case 'express':
            return 25;
        case 'overnight':
            return 50;
        default: // standard
            return 10;
    }
}

// Calculate tax (simplified - 8% tax rate)
function calculateTax(subtotal) {
    return subtotal * 0.08;
}

// Get order summary
function getOrderSummary() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = calculateShipping(subtotal);
    const tax = calculateTax(subtotal);
    const total = subtotal + shipping + tax;

    return {
        subtotal,
        shipping,
        tax,
        total,
        itemCount: cart.reduce((sum, item) => sum + item.quantity, 0)
    };
}

// Local storage helper functions
const StorageManager = {
    // Save user data
    saveUser: (userData) => {
        localStorage.setItem('user', JSON.stringify(userData));
    },
    
    // Get user data
    getUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },
    
    // Save order
    saveOrder: (orderData) => {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push({
            ...orderData,
            id: Date.now(),
            date: new Date().toISOString()
        });
        localStorage.setItem('orders', JSON.stringify(orders));
    },
    
    // Get all orders
    getOrders: () => {
        return JSON.parse(localStorage.getItem('orders')) || [];
    },
    
    // Clear cart
    clearCart: () => {
        localStorage.removeItem('cart');
        updateCartCount();
    }
};

// Analytics helper (basic tracking)
const Analytics = {
    trackEvent: (eventName, eventData) => {
        const events = JSON.parse(localStorage.getItem('analytics_events')) || [];
        events.push({
            event: eventName,
            data: eventData,
            timestamp: new Date().toISOString()
        });
        // Keep only last 100 events to prevent storage overflow
        if (events.length > 100) {
            events.shift();
        }
        localStorage.setItem('analytics_events', JSON.stringify(events));
    },
    
    trackPurchase: (orderTotal) => {
        Analytics.trackEvent('purchase', { amount: orderTotal });
    },
    
    trackAddToCart: (productId) => {
        Analytics.trackEvent('add_to_cart', { productId });
    }
};

// Product filtering and sorting helper
const ProductManager = {
    filterByCategory: (category) => {
        return PRODUCTS.filter(p => p.category === category);
    },
    
    filterByPrice: (minPrice, maxPrice) => {
        return PRODUCTS.filter(p => p.price >= minPrice && p.price <= maxPrice);
    },
    
    filterByRating: (minRating) => {
        return PRODUCTS.filter(p => p.rating >= minRating);
    },
    
    getAvailableProducts: () => {
        return PRODUCTS.filter(p => p.stock > 0);
    },
    
    searchByName: (query) => {
        return PRODUCTS.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase())
        );
    }
};