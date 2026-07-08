# CleanBurst Detergent E-Commerce Store

A modern, fully functional e-commerce static website for selling detergent products. Built with HTML, CSS, and JavaScript - no backend required!

## 🌟 Features

### Core E-Commerce Functionality
- **Product Catalog**: Browse 8+ detergent products across 3 categories
- **Product Search & Filtering**: Filter by category (Laundry, Dishwash, Specialty)
- **Product Details**: Comprehensive product pages with ratings, reviews, and specifications
- **Shopping Cart**: Add/remove items, adjust quantities, persistent storage
- **Checkout Process**: Complete checkout with billing and payment forms
- **Order Management**: Orders saved to browser storage

### Product Categories
1. **Laundry Detergents** - Liquid, pods, and powder formulas
2. **Dishwash Products** - Liquids and tablets
3. **Specialty Cleaners** - Baby detergent, stain removers, delicate fabric wash

### User Features
- Responsive design (mobile, tablet, desktop)
- Product ratings and customer reviews
- Free shipping on orders over $50
- 10% discount on orders over $100
- Real-time cart updates
- Order history tracking

## 📁 Project Structure

```
detergent-ecommerce/
├── index.html              # Homepage with hero section and featured products
├── products.html           # Product listing page with filtering
├── product-detail.html     # Individual product detail pages
├── cart.html              # Shopping cart management
├── checkout.html          # Checkout and payment forms
├── css/
│   └── style.css          # Complete styling (1000+ lines)
├── js/
│   ├── products.js        # Product database and utilities
│   └── app.js             # Shopping cart and app logic
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation required!

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/detergent-ecommerce.git
```

2. Navigate to the directory:
```bash
cd detergent-ecommerce
```

3. Open in your browser:
```bash
# Option 1: Double-click index.html
# Option 2: Use a local server
python -m http.server 8000
# Then visit: http://localhost:8000
```

## 📖 Usage

### For Customers
1. **Browse Products**: Start at the homepage or visit the Products page
2. **Filter Products**: Use the category filter to narrow down choices
3. **View Details**: Click "View Details" on any product for more information
4. **Add to Cart**: Select quantity and click "Add to Cart"
5. **Manage Cart**: Visit the Cart page to review, modify, or remove items
6. **Checkout**: Click "Proceed to Checkout" to complete your order
7. **Enter Details**: Fill in billing, shipping, and payment information
8. **Place Order**: Click "Complete Purchase" to finalize

### For Developers

#### Adding New Products
Edit `js/products.js` and add to the `PRODUCTS` array:

```javascript
{
    id: 9,
    name: "Product Name",
    category: "laundry", // or "dishwash", "specialty"
    price: 9.99,
    description: "Product description",
    size: "Size information",
    type: "Type (Liquid, Powder, etc.)",
    stock: 50,
    rating: 5,
    reviews: 100,
    emoji: "🧼"
}
```

#### Customizing Styles
All styling is in `css/style.css`. Key variables:
```css
:root {
    --primary-color: #2ecc71;      /* Main brand color */
    --secondary-color: #27ae60;    /* Darker shade */
    --text-color: #333;             /* Text color */
    --light-bg: #f8f9fa;            /* Light background */
    --border-color: #ddd;           /* Border color */
    --shadow: 0 2px 10px rgba(...); /* Box shadow */
}
```

#### Using JavaScript Utilities

```javascript
// Shopping Cart
addToCart(productId, quantity);
removeFromCart(productId);
getCart();
clearCart();

// Product Management
ProductManager.filterByCategory('laundry');
ProductManager.filterByPrice(5, 20);
ProductManager.searchByName('detergent');

// Order Summary
getOrderSummary(); // Returns {subtotal, shipping, tax, total, itemCount}

// Analytics
Analytics.trackEvent('event_name', {data});
Analytics.trackPurchase(orderAmount);
```

## 💾 Data Storage

All data is stored in the browser's localStorage:
- **cart**: Current shopping cart items
- **orders**: Completed orders history
- **user**: User profile data (if saved)
- **analytics_events**: Event tracking data

Data persists across browser sessions but is cleared if browser cache is cleared.

## 🎨 Design Features

### Color Scheme
- **Primary Green**: #2ecc71 (Fresh, clean)
- **Dark Green**: #27ae60 (Accent)
- **Neutral Gray**: #333 (Text)
- **Light Gray**: #f8f9fa (Backgrounds)

### Responsive Breakpoints
- **Desktop**: Full grid layouts
- **Tablet**: (768px) Adjusted grid columns
- **Mobile**: (480px) Single column layouts

### Typography
- Font: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Headings: 600-700 font-weight
- Body: 400 font-weight

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🔐 Security Notes

**Important**: This is a demo e-commerce site. For production use:
1. **Never store real credit card data** in localStorage
2. Implement server-side payment processing (Stripe, PayPal)
3. Use HTTPS for all transactions
4. Add proper authentication
5. Implement database for product and order storage
6. Add server-side validation

## 🛠️ Customization Tips

### Add Your Brand
1. Edit the logo in navigation: `<span class="logo-icon">🧼</span>`
2. Update company name: "CleanBurst" → Your Brand
3. Modify colors in `css/style.css`
4. Update footer information

### Modify Pricing
Edit prices in `js/products.js` or use JavaScript:
```javascript
PRODUCTS.forEach(p => p.price *= 1.1); // 10% price increase
```

### Change Shipping Rules
Edit `calculateShipping()` in `js/app.js`:
```javascript
function calculateShipping(subtotal) {
    if (subtotal >= 100) return 0;  // Free over $100
    if (subtotal >= 50) return 5;   // $5 shipping over $50
    return 15;                       // Standard $15
}
```

## 📊 Statistics

- **Pages**: 5 main pages + responsive design
- **Products**: 8 demo products (easily expandable)
- **CSS**: 1000+ lines of comprehensive styling
- **JavaScript**: 500+ lines of app logic
- **No External Dependencies**: Fully self-contained

## 🚀 Deployment

### Option 1: GitHub Pages (Free)
```bash
git push to your GitHub repository
Enable GitHub Pages in repository settings
Your site will be live at: https://username.github.io/detergent-ecommerce
```

### Option 2: Netlify
- Connect your GitHub repo to Netlify
- Deploy in one click
- Get a free `.netlify.app` domain

### Option 3: Any Web Host
- Upload all files via FTP
- Works on any hosting provider

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and improve this project! Some ideas:
- Add wishlist functionality
- Implement product reviews
- Add coupon codes
- Create customer accounts
- Add live chat support
- Integrate real payment processor

## 📞 Support

For issues or questions:
1. Check the code comments
2. Review the browser console for errors
3. Verify localStorage is enabled

## 🎯 Future Enhancements

- [ ] User account system
- [ ] Product reviews and ratings
- [ ] Wishlist feature
- [ ] Email notifications
- [ ] Coupon/discount codes
- [ ] Advanced search and filters
- [ ] Product comparison tool
- [ ] Customer testimonials
- [ ] Live chat support
- [ ] Social media integration
- [ ] Inventory management
- [ ] Admin dashboard

## 📚 Resources

- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [HTML Best Practices](https://www.w3.org/TR/html-best-practices/)

---

**Happy selling! 🧼🛒**

Made with ❤️ by CleanBurst Team