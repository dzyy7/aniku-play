import { ExploreGenre } from "@/components/Home/ExploreGenre";
import Footer from "@/components/Home/Footer";
import HeroBanner from "@/components/Home/HeroBanner";
import { JustRelease } from "@/components/Discover/JustRealease";
import Navbar from "@/components/Home/Navbar";
import PopularWeek from "@/components/Discover/PopularWeek";
import MoviesSection from "@/components/Discover/Movies";
import CompletedAnime from "@/components/Discover/Completed-Anime";
import OngoingAnime from "@/components/Discover/OngoingAnime";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <HeroBanner />
      <JustRelease />
      <PopularWeek />
      <MoviesSection />
      <ExploreGenre />
      <OngoingAnime />
      <CompletedAnime />
      <Footer />
    </div>
  );
}
