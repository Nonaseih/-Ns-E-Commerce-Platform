import { Container } from '../components/ui';

const PremiumBrands = () => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-32">
      <Container>
        <div className="text-center py-20">
          <span className="text-4xl mb-4 block">✨</span>
          <h1 className="text-5xl font-bold text-white mb-4" style={{fontFamily: 'Playfair Display, serif'}}>
            Premium Brands
          </h1>
          <p className="text-white/70 text-lg">Curated luxury collections...</p>
        </div>
      </Container>
    </div>
  );
};

export default PremiumBrands;
