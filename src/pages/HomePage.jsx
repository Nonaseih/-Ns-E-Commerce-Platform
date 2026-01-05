import { useState, useEffect } from 'react';
import { Container, Button } from '../components/ui';
import { ProductGrid } from '../components/product';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        // Using DummyJSON API for realistic product data
        const response = await fetch('https://dummyjson.com/products?limit=8&skip=' + Math.floor(Math.random() * 100));
        const data = await response.json();
        
        // Transform API data to our format with random images from product images array
        const transformedProducts = data.products.map(product => ({
          id: product.id,
          name: product.title,
          price: product.price,
          originalPrice: product.price + (product.price * product.discountPercentage / 100),
          image: product.images[Math.floor(Math.random() * product.images.length)] || product.thumbnail,
          category: product.category,
          rating: product.rating,
          reviews: Math.floor(Math.random() * 500) + 50,
          inStock: product.stock > 0,
          isNew: Math.random() > 0.5,
          discount: Math.round(product.discountPercentage)
        }));
        
        setFeaturedProducts(transformedProducts.slice(0, 4));
        setTrendingProducts(transformedProducts.slice(4, 8));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchProducts();
  }, []);
  
  const handleAddToCart = (product) => {
    console.log('Add to cart:', product);
  };
  
  const handleAddToWishlist = (product) => {
    console.log('Add to wishlist:', product);
  };
  
  return (
    <div className="bg-[#F5F4F2]">
      {/* Hero Section - Gen Z Premium Dropshipping */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mt-[110px] lg:mt-[118px] py-20">
        {/* Dynamic Video Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#1A1A1A] to-[#0A0A0A]">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558769132-cb1aea1c8f3c?w=1600')] bg-cover bg-center animate-[zoom_20s_ease-in-out_infinite]"></div>
          </div>
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35]/10 via-transparent to-[#FF8C42]/10"></div>
        </div>
        
        {/* Animated Glow Effects */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#FF6B35]/20 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-[#FF8C42]/15 rounded-full blur-[180px] animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-[#FFB8A3]/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '3s' }}></div>
        
        {/* Floating Social Proof Badges */}
        <div className="absolute top-32 left-10 z-10 animate-bounce" style={{ animationDuration: '3s' }}>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B35] to-[#FF8C42] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">🔥</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">25K+</p>
                <p className="text-white/70 text-xs">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute top-40 right-10 z-10 animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#00FF94] to-[#00CC75] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">⭐</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">4.9/5.0</p>
                <p className="text-white/70 text-xs">Rated Excellent</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-40 left-20 z-10 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1s' }}>
          <div className="bg-gradient-to-br from-[#FF6B35] to-[#FF8C42] rounded-full px-6 py-3 shadow-2xl">
            <p className="text-white font-bold text-sm flex items-center gap-2">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-white opacity-75"></span>
              <span className="relative">🔴 234 people viewing</span>
            </p>
          </div>
        </div>
        
        {/* Main Content */}
        <Container className="relative z-10 text-center">
          <div className="max-w-5xl mx-auto space-y-10 animate-slide-up">
            {/* Trending Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B35]/20 to-[#FF8C42]/20 backdrop-blur-sm border border-[#FF6B35]/30 rounded-full px-6 py-2.5 mb-4">
              <span className="text-2xl animate-bounce">🔥</span>
              <span className="text-white font-semibold text-sm tracking-wide uppercase">Trending in 2026 • Premium Collection</span>
            </div>
            
            {/* Main Heading - Gen Z Style */}
            <h1 className="text-6xl md:text-7xl lg:text-9xl font-bold text-white leading-[0.9] tracking-tighter" style={{fontFamily: 'Playfair Display, serif'}}>
              Level Up
              <span className="block mt-2 bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB8A3] bg-clip-text text-transparent animate-pulse">
                Your Drip
              </span>
            </h1>
            
            {/* Subheading with urgency */}
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <span className="text-white/80 text-lg md:text-xl font-medium">Limited Edition</span>
              <span className="w-2 h-2 bg-[#FF6B35] rounded-full animate-pulse"></span>
              <span className="text-[#FF6B35] text-lg md:text-xl font-bold">Only 100 Pieces</span>
              <span className="w-2 h-2 bg-[#FF6B35] rounded-full animate-pulse"></span>
              <span className="text-white/80 text-lg md:text-xl font-medium">Worldwide Shipping</span>
            </div>
            
            {/* Subtitle - Gen Z Voice */}
            <p className="text-lg md:text-xl text-white/90 font-normal max-w-3xl mx-auto leading-relaxed">
              Premium products curated for the <span className="text-[#FF6B35] font-semibold">culture</span>. 
              No cap, just straight <span className="text-[#FF6B35] font-semibold">fire</span> pieces that make you stand out. 
              Free shipping, hassle-free returns, and 24/7 support. 💯
            </p>
            
            {/* CTA Buttons - Gen Z Optimized */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-12">
              <button className="group relative px-12 py-5 bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] text-black rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_60px_rgba(255,107,53,0.8)] hover:scale-110 font-bold text-base">
                <span className="relative z-10 flex items-center gap-3">
                  🛍️ Shop Now - 20% Off
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF8C42] to-[#FFB8A3] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button className="px-10 py-5 bg-white/10 backdrop-blur-xl text-white rounded-full border-2 border-white/40 hover:bg-white hover:text-black transition-all duration-300 font-semibold text-base hover:scale-105">
                ⚡ View Drops
              </button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 pt-8 flex-wrap">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#00FF94]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-white/90 text-sm font-medium">Verified Authentic</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#00FF94]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-white/90 text-sm font-medium">Free Returns</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#00FF94]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-white/90 text-sm font-medium">2-Day Shipping</span>
              </div>
            </div>
            
            {/* Stats - Gen Z Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-20 max-w-4xl mx-auto">
              <div className="group hover:scale-110 transition-transform duration-300">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#FF6B35]/50 transition-all">
                  <p className="text-5xl font-bold text-[#FF6B35] mb-2" style={{fontFamily: 'Playfair Display, serif'}}>25K+</p>
                  <p className="text-sm text-white/80 font-medium">Active Users</p>
                </div>
              </div>
              <div className="group hover:scale-110 transition-transform duration-300">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#FF6B35]/50 transition-all">
                  <p className="text-5xl font-bold text-[#FF6B35] mb-2" style={{fontFamily: 'Playfair Display, serif'}}>100+</p>
                  <p className="text-sm text-white/80 font-medium">Premium Brands</p>
                </div>
              </div>
              <div className="group hover:scale-110 transition-transform duration-300">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#FF6B35]/50 transition-all">
                  <p className="text-5xl font-bold text-[#FF6B35] mb-2" style={{fontFamily: 'Playfair Display, serif'}}>4.9</p>
                  <p className="text-sm text-white/80 font-medium">⭐ Rating</p>
                </div>
              </div>
              <div className="group hover:scale-110 transition-transform duration-300">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#FF6B35]/50 transition-all">
                  <p className="text-5xl font-bold text-[#FF6B35] mb-2" style={{fontFamily: 'Playfair Display, serif'}}>24/7</p>
                  <p className="text-sm text-white/80 font-medium">Support</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>
      
      {/* Overlapping Image Section */}
      <section className="relative py-32 bg-[#2C2C2C] overflow-hidden">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image Stack */}
            <div className="relative h-[600px]">
              {/* Background Image */}
              <div className="absolute top-0 left-0 w-[70%] h-[70%] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800" 
                  alt="Fashion Collection" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Overlapping Front Image */}
              <div className="absolute bottom-0 right-0 w-[70%] h-[70%] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#2C2C2C]">
                <img 
                  src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800" 
                  alt="Luxury Items" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-6 rounded-full shadow-2xl z-10">
                <p className="text-5xl font-light text-[#FF6B35] mb-1">50+</p>
                <p className="text-xs text-[#6B6B6B] uppercase tracking-wider">Brands</p>
              </div>
            </div>
            
            {/* Right - Text Content */}
            <div className="text-white space-y-6">
              <p className="text-[#FF6B35] text-sm tracking-[0.3em] uppercase font-light">
                About NonaSieh
              </p>
              <h2 className="text-5xl font-light leading-tight">
                Redefining
                <span className="block text-[#FF6B35]">Luxury Shopping</span>
              </h2>
              <p className="text-[#B2BEB5] text-lg font-light leading-relaxed">
                At NonaSieh, we curate the finest selection of luxury items from around the world. 
                Each piece is handpicked to ensure exceptional quality, timeless design, and unmatched elegance.
              </p>
              <p className="text-[#B2BEB5] text-lg font-light leading-relaxed">
                Our commitment to excellence has made us the preferred destination for discerning 
                customers who appreciate the art of refined living.
              </p>
              <button className="mt-6 px-8 py-4 bg-[#FF6B35] text-white rounded-full hover:bg-[#FF8C42] transition-all duration-300 font-light tracking-wider uppercase text-sm">
                Discover Our Story
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Products Section */}
      <section className="py-24 bg-[#E8E6E3]">
        <Container>
          <div className="text-center mb-16">
            <p className="text-[#FF6B35] text-sm tracking-[0.3em] uppercase font-light mb-4">
              Handpicked Selection
            </p>
            <h2 className="text-5xl font-light text-[#2C2C2C] mb-6">Featured Pieces</h2>
            <p className="text-[#8A8A8A] text-lg max-w-2xl mx-auto font-light">
              Each item tells a story of craftsmanship, quality, and timeless design
            </p>
          </div>
          
          <ProductGrid
            products={featuredProducts}
            isLoading={isLoading}
            columns={4}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
          
          <div className="text-center mt-12">
            <button className="px-8 py-3 border-2 border-[#2C2C2C] text-[#2C2C2C] rounded-full hover:bg-[#2C2C2C] hover:text-white transition-all duration-300 font-light tracking-wider uppercase text-sm">
              View All Products
            </button>
          </div>
        </Container>
      </section>
      
      {/* Split Image Section - Luxury Showcase */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0 grid md:grid-cols-2">
          {/* Left - Women's Collection */}
          <div className="relative group cursor-pointer overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200')] bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="relative h-full flex items-end justify-center p-12">
              <div className="text-center text-white space-y-4 transform group-hover:-translate-y-4 transition-transform duration-500">
                <h3 className="text-4xl font-light tracking-wider">WOMEN'S</h3>
                <p className="text-sm tracking-[0.3em] uppercase text-white/80">Collection</p>
                <button className="mt-6 px-8 py-3 bg-white text-[#2C2C2C] rounded-full hover:bg-[#FF6B35] hover:text-white transition-all duration-300 font-light tracking-wider uppercase text-sm">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
          
          {/* Right - Men's Collection */}
          <div className="relative group cursor-pointer overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1200')] bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="relative h-full flex items-end justify-center p-12">
              <div className="text-center text-white space-y-4 transform group-hover:-translate-y-4 transition-transform duration-500">
                <h3 className="text-4xl font-light tracking-wider">MEN'S</h3>
                <p className="text-sm tracking-[0.3em] uppercase text-white/80">Collection</p>
                <button className="mt-6 px-8 py-3 bg-white text-[#2C2C2C] rounded-full hover:bg-[#FF6B35] hover:text-white transition-all duration-300 font-light tracking-wider uppercase text-sm">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Text Overlay on Image Section */}
      <section className="relative py-0 overflow-hidden">
        <div className="relative h-[500px]">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600" 
              alt="Luxury Lifestyle" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
          </div>
          
          {/* Overlapping Content Card */}
          <Container className="relative h-full flex items-center">
            <div className="max-w-xl">
              <div className="bg-white/95 backdrop-blur-sm p-12 rounded-2xl shadow-2xl transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                <p className="text-[#FF6B35] text-sm tracking-[0.3em] uppercase font-light mb-4">
                  Winter Sale
                </p>
                <h3 className="text-4xl font-light text-[#2C2C2C] mb-4">
                  Up to 40% Off
                  <span className="block text-[#FF6B35]">Selected Items</span>
                </h3>
                <p className="text-[#6B6B6B] mb-6 font-light">
                  Discover our curated selection of end-of-season pieces at exceptional prices. 
                  Limited time offer on luxury favorites.
                </p>
                <button className="px-8 py-3 bg-[#2C2C2C] text-white rounded-full hover:bg-[#FF6B35] transition-all duration-300 font-light tracking-wider uppercase text-sm">
                  Shop Sale
                </button>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Trending Products Section */}
      <section className="py-24 bg-[#F5F4F2]">
        <Container>
          <div className="text-center mb-16">
            <p className="text-[#FF6B35] text-sm tracking-[0.3em] uppercase font-light mb-4">
              What's Hot
            </p>
            <h2 className="text-5xl font-light text-[#2C2C2C] mb-6">Trending Now</h2>
            <p className="text-[#8A8A8A] text-lg max-w-2xl mx-auto font-light">
              The most coveted pieces from our latest collection
            </p>
          </div>
          
          <ProductGrid
            products={trendingProducts}
            isLoading={isLoading}
            columns={4}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        </Container>
      </section>
      
      {/* Final Overlapping Section - Image with Text */}
      <section className="relative py-32 bg-[#E8E6E3] overflow-hidden">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text Content */}
            <div className="space-y-6 order-2 lg:order-1">
              <p className="text-[#FF6B35] text-sm tracking-[0.3em] uppercase font-light">
                Personalized Service
              </p>
              <h2 className="text-5xl font-light text-[#2C2C2C] leading-tight">
                Your Personal
                <span className="block text-[#FF6B35]">Style Consultant</span>
              </h2>
              <p className="text-[#6B6B6B] text-lg font-light leading-relaxed">
                Experience white-glove service with our dedicated style consultants. Book a private 
                consultation and discover pieces perfectly curated to your unique taste and lifestyle.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#FF6B35] mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#4A4A4A] font-light">One-on-one styling sessions</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#FF6B35] mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#4A4A4A] font-light">Exclusive early access to new collections</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#FF6B35] mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#4A4A4A] font-light">Complimentary alterations and tailoring</span>
                </li>
              </ul>
              <button className="mt-6 px-8 py-4 border-2 border-[#2C2C2C] text-[#2C2C2C] rounded-full hover:bg-[#2C2C2C] hover:text-white transition-all duration-300 font-light tracking-wider uppercase text-sm">
                Book Consultation
              </button>
            </div>
            
            {/* Right - Overlapping Images */}
            <div className="relative h-[600px] order-1 lg:order-2">
              {/* Back Image */}
              <div className="absolute top-16 right-0 w-[65%] h-[65%] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800" 
                  alt="Personal Shopping" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Front Image with overlay */}
              <div className="absolute bottom-16 left-0 w-[65%] h-[65%] rounded-2xl overflow-hidden shadow-2xl border-8 border-[#E8E6E3]">
                <img 
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800" 
                  alt="Luxury Service" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Small accent card */}
              <div className="absolute top-0 left-1/3 bg-[#FF6B35] px-6 py-4 rounded-xl shadow-xl z-10 rotate-3">
                <p className="text-white text-sm font-light">VIP Access</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Brand Values Section */}
      <section className="py-24 bg-[#2C2C2C] text-white">
        <Container>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#FF6B35] to-[#FF8C42] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-light tracking-wider">Premium Quality</h3>
              <p className="text-[#B2BEB5] font-light leading-relaxed">
                Handcrafted with meticulous attention to detail and the finest materials
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#FF6B35] to-[#FF8C42] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <h3 className="text-xl font-light tracking-wider">Secure Delivery</h3>
              <p className="text-[#B2BEB5] font-light leading-relaxed">
                White-glove delivery service with full insurance and tracking
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#FF6B35] to-[#FF8C42] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-light tracking-wider">Authenticity Guaranteed</h3>
              <p className="text-[#B2BEB5] font-light leading-relaxed">
                Every piece is verified and comes with a certificate of authenticity
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default HomePage;
