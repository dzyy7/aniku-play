import { ExploreGenre } from "@/components/Home/ExploreGenre";
import Footer from "@/components/Home/Footer";
import HeroBanner from "@/components/Home/HeroBanner";
import { JustRelease } from "@/components/Home/JustRealease";
import Navbar from "@/components/Home/Navbar";
import PopularWeek from "@/components/Home/PopularWeek";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <HeroBanner />
      <PopularWeek />
      <JustRelease />
      <ExploreGenre />
      <Footer />
    </div>
  );
}
