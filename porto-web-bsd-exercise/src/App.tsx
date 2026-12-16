import Navbar from "./components/ui/navbar";
import HeroSection from "./components/section/HeroSection";
import ProfileSection from "./components/section/ProfileSection";
import Idea from "./components/section/Idea";
import Capabilities from "./components/section/Capabilities";

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
        <Idea />
        <Capabilities />
      </main>
    </div>
  );
}
