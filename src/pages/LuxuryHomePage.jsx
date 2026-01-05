import { useState, useEffect } from 'react';

/**
 * Luxury Homepage with API Integration
 */
const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Unsplash API Integration
  useEffect(() => {
    const fetchImages = async () => {
      try {
        // Using Unsplash API for high-quality luxury product images
        const ACCESS_KEY = 'your_access_key_here'; // You'll need to get this from unsplash.com/developers
        
        // For now, using placeholder with curated luxury images
        const luxuryImages = [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80', // Watch
          'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80', // Sunglasses
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80', // Shoes
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80', // Camera
        ];
        
        setFeaturedProducts(luxuryImages);
        setCollections([
          { id: 1, name: 'Timepieces', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80' },
          { id: 2, name: 'Accessories', image: 'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=800&q=80' },
          { id: 3, name: 'Lifestyle', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80' },
        ]);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching images:', error);
        setLoading(false);
      }
    };
    
    fetchImages();
  }, []);
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/50 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80"
          alt="Luxury Fashion"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Hero Content */}
        <div className="relative z-20 text-center text-white px-6 animate-fade-in">
          <h1 className="text-7xl lg:text-9xl font-light tracking-wider mb-6">
            TIMELESS
          </h1>
          <p className="text-xl lg:text-2xl font-light tracking-[0.3em] mb-12 uppercase">
            Elegance Redefined
          </p>
          <button className="group relative px-12 py-4 bg-transparent border border-white overflow-hidden transition-all duration-500 hover:border-[var(--color-orange)]">
            <span className="relative z-10 text-sm uppercase tracking-widest font-light">Explore Collection</span>
            <div className="absolute inset-0 bg-[var(--color-orange)] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </button>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>
      
      {/* Featured Collections with Image API */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-light tracking-wider mb-4">
              Featured Collections
            </h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[var(--color-orange)] to-transparent mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-gray-200 animate-pulse"></div>
              ))
            ) : (
              collections.map((collection) => (
                <div key={collection.id} className="group relative aspect-[3/4] overflow-hidden cursor-pointer">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-white text-3xl font-light tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {collection.name}
                    </h3>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
      
      {/* Luxury Grid Section */}
      <section className="py-32 bg-[var(--color-cream)]">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-5xl lg:text-6xl font-light tracking-wider mb-8">
                Crafted for the
                <span className="block text-[var(--color-orange)]">Connoisseur</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Every piece in our collection tells a story of meticulous craftsmanship, 
                timeless design, and uncompromising quality. Discover items that transcend trends.
              </p>
              <button className="group relative px-10 py-4 bg-transparent border border-gray-900 overflow-hidden">
                <span className="relative z-10 text-sm uppercase tracking-widest">Discover More</span>
                <div className="absolute inset-0 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-sm uppercase tracking-widest">
                  Discover More
                </span>
              </button>
            </div>
            
            <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
              {loading ? (
                [...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-square bg-gray-300 animate-pulse"></div>
                ))
              ) : (
                featuredProducts.map((image, index) => (
                  <div key={index} className="aspect-square overflow-hidden group cursor-pointer">
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* Full Width Image Banner */}
      <section className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80"
          alt="Lifestyle"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 h-full flex items-center justify-center text-center px-6">
          <div>
            <h3 className="text-5xl lg:text-7xl font-light text-white tracking-wider mb-6">
              STYLE NEVER SLEEPS
            </h3>
            <p className="text-white text-lg tracking-widest uppercase">New Arrivals Weekly</p>
          </div>
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="text-4xl lg:text-5xl font-light tracking-wider mb-6">
            Join Our Circle
          </h3>
          <p className="text-gray-600 mb-12 text-lg">
            Be the first to discover new arrivals, exclusive offers, and style inspiration.
          </p>
          <form className="flex gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 border border-gray-300 focus:border-[var(--color-orange)] outline-none transition-colors"
            />
            <button className="px-10 py-4 bg-gray-900 text-white text-sm uppercase tracking-widest hover:bg-[var(--color-orange)] transition-colors duration-300">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
