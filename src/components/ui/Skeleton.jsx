import PropTypes from 'prop-types';

/**
 * Skeleton Loader Component - Loading state placeholder
 */
const Skeleton = ({
  variant = 'text',
  width = '100%',
  height,
  className = '',
  count = 1,
}) => {
  const baseStyles = 'animate-shimmer bg-gradient-to-r from-cream via-white to-cream bg-[length:200%_100%] rounded';
  
  const variants = {
    text: 'h-4 rounded',
    title: 'h-8 rounded',
    circle: 'rounded-full',
    rect: 'rounded-lg',
    card: 'h-64 rounded-card',
  };
  
  const heightClass = height ? `h-[${height}]` : '';
  const skeletonClass = `${baseStyles} ${variants[variant]} ${heightClass} ${className}`;
  
  if (count === 1) {
    return (
      <div 
        className={skeletonClass}
        style={{ width }}
      />
    );
  }
  
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <div 
          key={index}
          className={skeletonClass}
          style={{ width }}
        />
      ))}
    </div>
  );
};

Skeleton.propTypes = {
  variant: PropTypes.oneOf(['text', 'title', 'circle', 'rect', 'card']),
  width: PropTypes.string,
  height: PropTypes.string,
  className: PropTypes.string,
  count: PropTypes.number,
};

export default Skeleton;
