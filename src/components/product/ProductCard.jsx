import PropTypes from 'prop-types';
import { Card, Badge, Button } from '../ui';

/**
 * ProductCard Component - Individual Product Display
 */
const ProductCard = ({ 
  product,
  onAddToCart,
  onAddToWishlist,
}) => {
  const { 
    id, 
    name, 
    price, 
    originalPrice, 
    image, 
    category, 
    rating, 
    reviews,
    inStock = true,
    isNew = false,
    discount = null
  } = product;
  
  const discountPercent = originalPrice 
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : discount;
  
  return (
    <Card hover padding="none" className="group overflow-hidden">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square bg-cream">
        <img 
          src={image || '/placeholder-product.png'} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x400/FAF9F6/8A8A8A?text=Product';
          }}
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && <Badge variant="primary" size="sm">New</Badge>}
          {discountPercent && <Badge variant="error" size="sm">-{discountPercent}%</Badge>}
          {!inStock && <Badge variant="default" size="sm">Out of Stock</Badge>}
        </div>
        
        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onAddToWishlist?.(product)}
            className="p-2 bg-white rounded-full shadow-md hover:bg-orange hover:text-white transition-colors"
            aria-label="Add to wishlist"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          <button
            className="p-2 bg-white rounded-full shadow-md hover:bg-orange hover:text-white transition-colors"
            aria-label="Quick view"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs text-ash uppercase tracking-wide mb-1">{category}</p>
        
        {/* Product Name */}
        <h3 className="text-base font-semibold text-ash-text mb-2 line-clamp-2 group-hover:text-orange transition-colors">
          <a href={`/product/${id}`}>{name}</a>
        </h3>
        
        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-orange' : 'text-ash/30'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            {reviews && <span className="text-xs text-ash ml-1">({reviews})</span>}
          </div>
        )}
        
        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-ash-text">${price.toFixed(2)}</span>
          {originalPrice && originalPrice > price && (
            <span className="text-sm text-ash line-through">${originalPrice.toFixed(2)}</span>
          )}
        </div>
        
        {/* Add to Cart Button */}
        <Button
          variant="primary"
          size="md"
          fullWidth
          disabled={!inStock}
          onClick={() => onAddToCart?.(product)}
        >
          {inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </div>
    </Card>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    originalPrice: PropTypes.number,
    image: PropTypes.string,
    category: PropTypes.string,
    rating: PropTypes.number,
    reviews: PropTypes.number,
    inStock: PropTypes.bool,
    isNew: PropTypes.bool,
    discount: PropTypes.number,
  }).isRequired,
  onAddToCart: PropTypes.func,
  onAddToWishlist: PropTypes.func,
};

export default ProductCard;
