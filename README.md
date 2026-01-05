# NS E-Commerce Platform

A modern, minimalist full-stack e-commerce platform built with React, Tailwind CSS, and Python backend.

## 🎨 Design System

### Color Palette
- **White**: #FFFFFF - Main background
- **Cream**: #FAF9F6 / #F5F5DC - Section backgrounds, cards
- **Ash**: #B2BEB5 / #8A8A8A - Borders, subtle text
- **Orange**: #FF6B35 / #FF8C42 - Primary accent, CTAs

### Key Features
- ✨ Modern minimalist design
- 📱 Fully responsive (mobile, tablet, desktop)
- ♿ WCAG accessibility compliant
- 🎭 Smooth animations and micro-interactions
- 🔍 Advanced search & filtering
- 💳 Secure payment processing
- 📦 Real-time inventory management
- ⭐ Reviews & ratings system
- 🛒 Optimized checkout experience

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Badge.jsx
│   │   ├── Container.jsx
│   │   └── Skeleton.jsx
│   ├── layout/              # Layout components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── MainLayout.jsx
│   └── product/             # Product-specific components
│       ├── ProductCard.jsx
│       ├── ProductGrid.jsx
│       └── CategoryNav.jsx
├── pages/                   # Page components
│   └── HomePage.jsx
├── utils/                   # Utilities
│   └── theme.js            # Design system constants
├── App.jsx                  # Main app component
└── index.css               # Global styles

```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Python 3.9+ (for backend)

### Installation

1. **Install frontend dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation

### Backend (To be implemented)
- **Python** - Backend language
- **FastAPI/Django** - Web framework
- **PostgreSQL** - Database
- **Redis** - Caching
- **Stripe** - Payment processing

## 📦 Components

### UI Components
- **Button** - Multiple variants (primary, secondary, outline, ghost)
- **Input** - Form inputs with validation
- **Card** - Content containers with elevation
- **Badge** - Status indicators
- **Container** - Max-width wrappers
- **Skeleton** - Loading states

### Product Components
- **ProductCard** - Individual product display
- **ProductGrid** - Responsive product grid
- **CategoryNav** - Sidebar category navigation

### Layout Components
- **Header** - Main navigation with search
- **Footer** - Site footer with links
- **MainLayout** - Overall page structure

## 🎯 Roadmap

### Phase 1: Foundation ✅
- [x] Design system setup
- [x] Core UI components
- [x] Layout components
- [x] Product components
- [x] Homepage

### Phase 2: Core Features (Next)
- [ ] Product listing page with filters
- [ ] Product detail page
- [ ] Shopping cart
- [ ] Checkout flow
- [ ] User authentication

### Phase 3: Advanced Features
- [ ] User dashboard
- [ ] Order management
- [ ] Wishlist
- [ ] Reviews & ratings
- [ ] Search with autocomplete

### Phase 4: Backend Integration
- [ ] Python API setup
- [ ] Database schema
- [ ] Payment integration
- [ ] Email notifications
- [ ] Admin dashboard

### Phase 5: Premium Features
- [ ] AI recommendations
- [ ] Real-time inventory
- [ ] Live chat support
- [ ] Social shopping
- [ ] Loyalty program

## 🎨 Customization

### Colors
Edit `tailwind.config.js` and `src/index.css` to customize colors.

### Components
All components support className prop for custom styling.

### Theme
Modify `src/utils/theme.js` for design tokens.

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

---

Built with ❤️ using React, Tailwind CSS, and modern web technologies.
