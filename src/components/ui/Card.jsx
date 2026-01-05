import PropTypes from 'prop-types';

/**
 * Card Component - Content Container with Elevation
 */
const Card = ({
  children,
  hover = false,
  padding = 'md',
  className = '',
  ...props
}) => {
  const baseStyles = 'bg-white rounded-card shadow-soft transition-all duration-300';
  const hoverStyles = hover ? 'hover:shadow-hover hover:-translate-y-1 cursor-pointer' : '';
  
  const paddingStyles = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
    xl: 'p-8',
  };
  
  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  hover: PropTypes.bool,
  padding: PropTypes.oneOf(['none', 'sm', 'md', 'lg', 'xl']),
  className: PropTypes.string,
};

export default Card;
