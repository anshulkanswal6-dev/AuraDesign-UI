import Navbar from '../../Navbar';
import Hero from '../../components/Hero';
import Integrations from '../../components/integrations';
import { AboutSection } from '../../components/Abouttxt';
import { FeaturesSection } from '../../components/Featuresec';
import Footer from '../../components/Footer';

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Integrations />
        <AboutSection />
        <FeaturesSection />
        <Footer />
      </main>
    </>
  );
};

export default LandingPage;
