import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import { Skeleton } from '../ui';

/**
 * ProductGrid Component - Grid layout for products
 */
const ProductGrid = ({ 
  products = [], 
  isLoading = false,
  columns = 4,
  onAddToCart,
  onAddToWishlist
}) => {
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  };
  
  if (isLoading) {
    return (
      <div className={`grid ${gridCols[columns]} gap-6`}>
        {[...Array(8)].map((_, index) => (
          <div key={index} className="space-y-3">
            <Skeleton variant="card" />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="40%" />
          </div>
        ))}
      </div>
    );
  }
  
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <svg 
          className="w-24 h-24 mx-auto text-ash/30 mb-4"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={1.5} 
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" 
          />
        </svg>
        <h3 className="text-xl font-semibold text-ash-text mb-2">No products found</h3>
        <p className="text-ash">Try adjusting your filters or search terms</p>
      </div>
    );
  }
  
  return (
    <div className={`grid ${gridCols[columns]} gap-6`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onAddToWishlist={onAddToWishlist}
        />
      ))}
    </div>
  );
};

ProductGrid.propTypes = {
  products: PropTypes.array,
  isLoading: PropTypes.bool,
  columns: PropTypes.oneOf([2, 3, 4, 5]),
  onAddToCart: PropTypes.func,
  onAddToWishlist: PropTypes.func,
};

export default ProductGrid;
