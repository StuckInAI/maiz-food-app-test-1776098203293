import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TopRestaurants from '@/components/TopRestaurants';
import DealsSection from '@/components/DealsSection';
import CategorizedSections from '@/components/CategorizedSections';
import DinnerSpots from '@/components/DinnerSpots';
import MaizSpotlight from '@/components/MaizSpotlight';
import BrunchSpots from '@/components/BrunchSpots';
import RestaurantBanner from '@/components/RestaurantBanner';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <TopRestaurants />
      <DealsSection />
      <CategorizedSections />
      <DinnerSpots />
      <MaizSpotlight />
      <BrunchSpots />
      <RestaurantBanner />
      <Footer />
    </main>
  );
}
