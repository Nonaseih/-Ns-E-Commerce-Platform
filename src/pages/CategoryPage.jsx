import { useParams } from 'react-router-dom';
import { Container } from '../components/ui';

const CategoryPage = () => {
  const { category } = useParams();
  
  const categoryInfo = {
    streetwear: { icon: '👕', name: 'Streetwear' },
    sneakers: { icon: '👟', name: 'Sneakers' },
    accessories: { icon: '⌚', name: 'Accessories' },
    jewelry: { icon: '💎', name: 'Jewelry' },
    tech: { icon: '📱', name: 'Tech' },
    luxury: { icon: '👑', name: 'Luxury' }
  };
  
  const info = categoryInfo[category] || { icon: '🏷️', name: category };
  
  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-32">
      <Container>
        <div className="text-center py-20">
          <span className="text-4xl mb-4 block">{info.icon}</span>
          <h1 className="text-5xl font-bold text-white mb-4" style={{fontFamily: 'Playfair Display, serif'}}>
            {info.name}
          </h1>
          <p className="text-white/70 text-lg">Discover premium {info.name.toLowerCase()} collection...</p>
        </div>
      </Container>
    </div>
  );
};

export default CategoryPage;
