import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../ui';

/**
 * Luxury Header Component - Premium Navigation
 */
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);
  
  const categories = [
    { name: 'Streetwear', icon: '👕', path: '/category/streetwear' },
    { name: 'Sneakers', icon: '👟', path: '/category/sneakers' },
    { name: 'Accessories', icon: '⌚', path: '/category/accessories' },
    { name: 'Jewelry', icon: '💎', path: '/category/jewelry' },
    { name: 'Tech', icon: '📱', path: '/category/tech' },
    { name: 'Luxury', icon: '👑', path: '/category/luxury' },
  ];
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-black shadow-[0_8px_32px_rgba(255,107,53,0.15)]">
      {/* Top Bar - Gen Z Announcement */}
      <div className="bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35] text-black text-center py-2.5 text-xs font-medium tracking-widest uppercase">
        🔥 Trending Now: Limited Drops • Free Worldwide Shipping • 24/7 Support 🔥
      </div>
      
      <Container>
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo - Gen Z Premium */}
          <div className="flex items-center">
            <Link to="/" className="group flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B35] via-[#FF8C42] to-[#FFB8A3] rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-[0_0_30px_rgba(255,107,53,0.6)]">
                  <span className="text-white font-bold text-xl tracking-tighter">NS</span>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#00FF94] rounded-full border-2 border-black animate-pulse"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold tracking-tight text-white group-hover:text-[#FF6B35] transition-colors" style={{fontFamily: 'Playfair Display, serif'}}>
                  NonaSieh
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#FF6B35] uppercase font-medium">Premium Drops</span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Navigation - Gen Z */}
          <nav className="hidden lg:flex items-center space-x-10">
            {/* Categories Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setShowCategoriesDropdown(true)}
              onMouseLeave={() => setShowCategoriesDropdown(false)}
            >
              <button className="group relative text-white hover:text-[#FF6B35] transition-colors font-medium text-sm tracking-wide flex items-center gap-2">
                🏷️ Categories
                <svg className={`w-4 h-4 transition-transform duration-300 ${showCategoriesDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] group-hover:w-full transition-all duration-300"></span>
              </button>
              
              {/* Dropdown Menu */}
              {showCategoriesDropdown && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-black border border-white/20 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.8)] overflow-hidden animate-slide-down">
                  <div className="p-2">
                    {categories.map((category, index) => (
                      <Link
                        key={index}
                        to={category.path}
                        className="flex items-center gap-3 px-4 py-3 text-white hover:bg-gradient-to-r hover:from-[#FF6B35]/20 hover:to-[#FF8C42]/20 rounded-xl transition-all duration-300 group"
                      >
                        <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{category.icon}</span>
                        <span className="font-medium text-sm group-hover:text-[#FF6B35] transition-colors">{category.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <Link to="/new-drops" className="group relative text-white hover:text-[#FF6B35] transition-colors font-medium text-sm tracking-wide flex items-center gap-2">
              🔥 New Drops
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/trending" className="group relative text-white hover:text-[#FF6B35] transition-colors font-medium text-sm tracking-wide flex items-center gap-2">
              ⚡ Trending
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/premium-brands" className="group relative text-white hover:text-[#FF6B35] transition-colors font-medium text-sm tracking-wide">
              ✨ Premium Brands
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/vip-access" className="group relative bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] text-white px-4 py-1.5 rounded-full hover:shadow-[0_0_20px_rgba(255,107,53,0.5)] transition-all duration-300 font-semibold text-xs tracking-wider uppercase">
              VIP Access
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#00FF94] rounded-full animate-ping"></span>
            </Link>
          </nav>
          
          {/* Search Bar - Gen Z Style */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="relative w-full group">
              <input
                type="text"
                placeholder="Search premium products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 pl-12 bg-white/10 border border-white/20 rounded-full focus:outline-none focus:border-[#FF6B35] focus:bg-white/20 transition-all duration-300 text-sm text-white placeholder:text-white/60 backdrop-blur-sm"
              />
              <svg 
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60 group-focus-within:text-[#FF6B35] transition-colors"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          
          {/* Action Icons */}
          <div className="flex items-center space-x-6">
            {/* Search Icon - Mobile */}
            <button className="lg:hidden p-2 hover:bg-[#FAF9F6] rounded-full transition-colors">
              <svg className="w-5 h-5 text-[#2C2C2C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            
            {/* Wishlist - Premium */}
            <Link to="/wishlist" className="hidden md:flex p-2.5 hover:bg-white/10 rounded-full transition-all duration-300 relative group backdrop-blur-sm">
              <svg className="w-6 h-6 text-white group-hover:text-[#FF6B35] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-[#FF6B35] to-[#FF8C42] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg">3</span>
            </Link>
            
            {/* Cart - Premium */}
            <Link to="/cart" className="p-2.5 hover:bg-white/10 rounded-full transition-all duration-300 relative group backdrop-blur-sm">
              <svg className="w-6 h-6 text-white group-hover:text-[#FF6B35] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-[#FF6B35] to-[#FF8C42] text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,107,53,0.6)] animate-pulse">
                2
              </span>
            </Link>
            
            {/* User Account - Premium */}
            <Link to="/account" className="hidden md:flex p-2.5 hover:bg-white/10 rounded-full transition-all duration-300 backdrop-blur-sm">
              <svg className="w-6 h-6 text-white hover:text-[#FF6B35] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2 hover:bg-[#FAF9F6] rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6 text-[#2C2C2C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-white/20 animate-slide-down">
            <nav className="flex flex-col space-y-6">
              {/* Categories */}
              <div className="text-white/60 text-xs uppercase tracking-wider font-semibold mb-2">Categories</div>
              {categories.map((category, index) => (
                <Link key={index} to={category.path} className="text-white hover:text-[#FF6B35] transition-colors font-light text-base tracking-wider flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
                  <span className="text-xl">{category.icon}</span>
                  {category.name}
                </Link>
              ))}
              
              <div className="border-t border-white/20 pt-6 space-y-6">
                <Link to="/new-drops" className="text-white hover:text-[#FF6B35] transition-colors font-light text-base tracking-wider uppercase flex" onClick={() => setIsMenuOpen(false)}>
                  🔥 New Drops
                </Link>
                <Link to="/trending" className="text-white hover:text-[#FF6B35] transition-colors font-light text-base tracking-wider uppercase flex" onClick={() => setIsMenuOpen(false)}>
                  ⚡ Trending
                </Link>
                <Link to="/premium-brands" className="text-white hover:text-[#FF6B35] transition-colors font-light text-base tracking-wider uppercase flex" onClick={() => setIsMenuOpen(false)}>
                  ✨ Premium Brands
                </Link>
                <Link to="/vip-access" className="text-[#FF6B35] hover:text-[#FF8C42] transition-colors font-medium text-base tracking-wider uppercase flex" onClick={() => setIsMenuOpen(false)}>
                  VIP Access
                </Link>
                <Link to="/account" className="text-white hover:text-[#FF6B35] transition-colors font-light text-base tracking-wider uppercase border-t border-white/20 pt-6 flex" onClick={() => setIsMenuOpen(false)}>
                  My Account
                </Link>
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
};

export default Header;
