# 🌿 GreenLeaf Nursery - Order Management System

A premium, fully-featured plant ordering and management system with a beautiful green theme, Bootstrap styling, and smooth animations.

## ✨ Features

### 🛒 **3.1 Cart Module**
- Add products to cart with stock validation
- Remove items from cart
- Update quantities with real-time stock checking
- Automatic price calculation
- Visual cart counter in navigation
- Recommended products section

### 💳 **3.2 Checkout Process**
- Multi-step checkout flow with progress indicator
- Saved addresses management
- Add new delivery addresses
- Multiple delivery options:
  - **Bilty Service** ($15.00) - Collect from bus stand/cargo office
  - **TCS Courier** ($25.00) - Home delivery in 3-5 days
  - **Pakistan Post** ($10.00) - For seeds & small plants
- Wallet-only payment system
- Real-time balance checking
- Payment held in system account
- Order confirmation with OTP generation

### 📦 **3.3 Order Processing & Tracking**
- Real-time order tracking with visual timeline
- Multiple order stages:
  1. Order Placed
  2. Accepted by Nursery
  3. Preparing Order
  4. Shipped
  5. Delivered
- OTP verification system for order collection
- Delivery method tracking
- Estimated delivery time display

### ✅ **3.4 Order Completion**
- Mark order as received/delivered
- Multi-criteria rating system:
  - Product Quality (5-star)
  - Delivery Service (5-star)
  - Nursery Staff Behavior (5-star)
- Written review submission
- Complaint filing system with photo upload
- Complaint types: Damaged, Wrong Item, Poor Quality, Delivery Issue

### 📋 **3.5 Order History & Inquiry**
- Complete order history view
- Filter orders (All, Ongoing, Completed)
- Detailed order information
- Customer inquiry system
- 24-hour response guarantee

### 🔧 **3.6 Admin Management**
- Comprehensive dashboard with statistics
- Order management interface
- Pending orders monitoring (24+ hours)
- Automatic system alerts for unaccepted orders
- Admin actions:
  - Cancel orders
  - Contact nurseries
  - Process refunds
- Complaint management
- Inquiry handling
- Nursery performance tracking

## 🎨 Design Features

### Premium Green Theme
- Primary Green: `#2d6a4f`
- Light Green: `#52b788`
- Dark Green: `#1b4332`
- Accent Green: `#95d5b2`

### Animations
- AOS (Animate On Scroll) integration
- Smooth page transitions
- Hover effects on cards
- Floating animations
- Pulse effects for active elements
- Slide-in notifications

### Responsive Design
- Mobile-first approach
- Bootstrap 5.3 grid system
- Adaptive navigation
- Touch-friendly controls

## 📁 File Structure

```
GreenLeaf-Nursery/
├── index.html          # Home page with product catalog
├── cart.html           # Shopping cart page
├── checkout.html       # Multi-step checkout process
├── orders.html         # Order tracking & history
├── admin.html          # Admin panel for order management
├── styles.css          # Premium green-themed styles
├── script.js           # Complete JavaScript functionality
└── README.md           # Documentation
```

## 🚀 Getting Started

### Installation

1. **Download/Clone the project**
   ```bash
   # No installation required - pure HTML/CSS/JS
   ```

2. **Open in browser**
   - Simply open `index.html` in any modern web browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   ```

3. **Access the application**
   - Home: `index.html`
   - Cart: `cart.html`
   - Checkout: `checkout.html`
   - Orders: `orders.html`
   - Admin: `admin.html`

## 💾 Data Storage

The system uses **LocalStorage** for data persistence:

- **Products**: Sample plant catalog
- **Cart**: User's shopping cart
- **Orders**: Order history and tracking
- **Wallet**: User balance ($500.00 default)
- **Addresses**: Saved delivery addresses

## 🎯 Key Functionalities

### For Customers

1. **Browse Products**
   - View 6 sample plants with images
   - Check stock availability
   - See nursery information

2. **Add to Cart**
   - Stock validation
   - Quantity management
   - Real-time price calculation

3. **Checkout**
   - Choose delivery address
   - Select delivery method
   - Pay via wallet
   - Receive OTP for verification

4. **Track Orders**
   - Visual timeline
   - Stage-by-stage tracking
   - OTP display
   - Delivery ETA

5. **Complete Orders**
   - Rate products and service
   - Leave reviews
   - File complaints
   - Submit inquiries

### For Nurseries

- Accept orders
- Update order status
- Manage delivery
- View customer ratings

### For Admins

- Monitor all orders
- Handle pending orders (24+ hours)
- Manage complaints
- Contact nurseries
- Process refunds
- View analytics

## 🎨 UI Components

### Cards
- Product cards with hover effects
- Order cards with status badges
- Feature cards with icons
- Stat cards for admin dashboard

### Forms
- Multi-step checkout form
- Address management forms
- Rating forms with star selection
- Complaint forms with file upload

### Modals
- Order details
- Order tracking
- Rating & review
- Complaint submission
- Inquiry submission
- Success confirmation

### Navigation
- Fixed top navbar
- Dropdown menus
- Active page indicators
- Cart counter badge

## 🔐 Security Features

- Wallet balance validation
- Stock availability checking
- OTP verification system
- Payment hold mechanism
- Terms & conditions acceptance

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Color Codes

```css
--primary-green: #2d6a4f
--light-green: #52b788
--dark-green: #1b4332
--accent-green: #95d5b2
--bg-light: #f8f9fa
--text-dark: #212529
```

## 📦 Dependencies

### CDN Libraries (No Installation Required)

- **Bootstrap 5.3.0** - UI Framework
- **Bootstrap Icons 1.10.0** - Icon library
- **AOS 2.3.1** - Scroll animations
- **Chart.js** - Admin dashboard charts

## 🌟 Sample Data

### Products (6 items)
1. Monstera Deliciosa - $45.99
2. Snake Plant - $29.99
3. Fiddle Leaf Fig - $65.99
4. Pothos - $19.99
5. Rose Seeds - $12.99
6. Succulent Mix - $24.99

### Default Wallet Balance
- $500.00

### Delivery Options
- Bilty: $15.00
- TCS: $25.00
- Pak Post: $10.00

## 🎯 Order Status Flow

```
Processing → Accepted → Preparing → Shipped → Delivered
```

## 📊 Admin Dashboard Metrics

- Total Orders
- Pending Orders (24+ hours)
- Total Complaints
- Total Revenue
- Order Statistics Chart

## 🔔 Notification System

- Success notifications (green)
- Error notifications (red)
- Info notifications (blue)
- Warning notifications (yellow)

## 🎨 Animation Effects

- Fade in/out
- Slide in/out
- Zoom effects
- Floating animations
- Pulse effects
- Hover transformations

## 📝 Future Enhancements

- Backend integration
- Real payment gateway
- Email notifications
- SMS OTP verification
- Advanced search & filters
- Wishlist functionality
- Multiple user roles
- Real-time chat support

## 🐛 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📄 License

This project is open-source and available for educational purposes.

## 👨‍💻 Developer Notes

### LocalStorage Keys
- `products` - Product catalog
- `cart` - Shopping cart items
- `orders` - Order history
- `wallet` - User balance
- `addresses` - Saved addresses

### Key Functions
- `addToCart(productId)` - Add product to cart
- `placeOrder()` - Process checkout
- `trackOrder(orderId)` - View tracking
- `submitRating()` - Submit review
- `submitComplaint()` - File complaint

## 🎉 Credits

- **Design**: Premium green theme inspired by nature
- **Icons**: Bootstrap Icons
- **Animations**: AOS Library
- **Framework**: Bootstrap 5

---

**Made with 💚 for plant lovers**

For support or questions, please refer to the inline code comments or contact the development team.
