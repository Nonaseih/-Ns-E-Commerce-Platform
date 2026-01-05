import PropTypes from 'prop-types';
import LuxuryHeader from './LuxuryHeader';
import Footer from './Footer';

/**
 * MainLayout Component - Overall page structure
 */
const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <LuxuryHeader />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

MainLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default MainLayout;
