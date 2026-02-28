import HeroSection from './components/HeroSection';
import TrustIndicators from './components/TrustIndicators';
import RouteCoverage from './components/RouteCoverage';
import BusTypes from './components/BusTypes';
import Amenities from './components/Amenities';
import Pricing from './components/Pricing';
import BookingSteps from './components/BookingSteps';
import CustomerReviews from './components/CustomerReviews';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <TrustIndicators />
      <RouteCoverage />
      <BusTypes />
      <Amenities />
      <Pricing />
      <BookingSteps />
      <CustomerReviews />
      <Footer />
    </div>
  );
}

export default App;
