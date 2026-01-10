import Footer from "@/components/Home/Footer";
import Navbar from "@/components/Home/Navbar";
import ReleaseBanner from "@/components/Release/ReleaseBanner";
import ReleaseList from "@/components/Release/ReleaseList";

export default function ReleasePage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <ReleaseBanner/>
      <ReleaseList />
      <Footer />
    </div>
  );
}
