// Product Database
const PRODUCTS = [
    {
        id: 1,
        name: "Ultra Laundry Detergent",
        category: "laundry",
        price: 12.99,
        description: "Powerful laundry detergent that removes tough stains and dirt from all fabrics. Safe for colors and whites.",
        size: "64 oz (40 loads)",
        type: "Liquid",
        stock: 50,
        rating: 5,
        reviews: 234,
        emoji: "🧺"
    },
    {
        id: 2,
        name: "Fresh Spring Detergent Pods",
        category: "laundry",
        price: 14.99,
        description: "Pre-measured detergent pods with fresh spring scent. Perfect for busy households.",
        size: "60 pods",
        type: "Pods",
        stock: 45,
        rating: 5,
        reviews: 189,
        emoji: "💧"
    },
    {
        id: 3,
        name: "Eco-Friendly Powder Detergent",
        category: "laundry",
        price: 9.99,
        description: "100% biodegradable powder detergent. Gentle on the environment and your clothes.",
        size: "3.5 lbs",
        type: "Powder",
        stock: 60,
        rating: 4,
        reviews: 156,
        emoji: "♻️"
    },
    {
        id: 4,
        name: "Professional Dishwash Liquid",
        category: "dishwash",
        price: 8.99,
        description: "Cuts through grease and grime effortlessly. Leaves dishes sparkling clean.",
        size: "24 oz",
        type: "Liquid",
        stock: 55,
        rating: 5,
        reviews: 278,
        emoji: "🍽️"
    },
    {
        id: 5,
        name: "Dishwasher Tablets",
        category: "dishwash",
        price: 11.99,
        description: "All-in-one dishwasher tablets with rinse aid. Works in all dishwasher types.",
        size: "50 tablets",
        type: "Tablets",
        stock: 40,
        rating: 4,
        reviews: 201,
        emoji: "⭐"
    },
    {
        id: 6,
        name: "Gentle Baby Laundry Detergent",
        category: "specialty",
        price: 13.99,
        description: "Hypoallergenic formula designed specifically for sensitive baby skin. Dermatologist tested.",
        size: "32 oz",
        type: "Liquid",
        stock: 35,
        rating: 5,
        reviews: 312,
        emoji: "👶"
    },
    {
        id: 7,
        name: "Stain Remover Pre-Treat",
        category: "specialty",
        price: 10.99,
        description: "Pre-treatment spray for tough stains. Apply before washing for best results.",
        size: "22 oz",
        type: "Spray",
        stock: 50,
        rating: 5,
        reviews: 145,
        emoji: "🎯"
    },
    {
        id: 8,
        name: "Delicate Fabric Wash",
        category: "specialty",
        price: 11.99,
        description: "Gentle formula for silks, wools, and delicate fabrics. Preserves fabric quality.",
        size: "16 oz",
        type: "Liquid",
        stock: 30,
        rating: 4,
        reviews: 98,
        emoji: "✨"
    }
];

// Utility function to create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image">
                <div class="image-placeholder">${product.emoji}</div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${'⭐'.repeat(product.rating)} (${product.reviews} reviews)
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                    <a href="product-detail.html?id=${product.id}" class="btn btn-secondary" style="flex: 1; text-align: center;">View Details</a>
                </div>
            </div>
        </div>
    `;
}