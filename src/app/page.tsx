import Image from "next/image";
import HeroSection from "./components/HeroSection";
import CardSection from "./components/CardSection";
import Sparklescomponent from "./components/Sparklescomponent";
import WhyChooseUs from "./components/WhyChooseUs";
import InfiniteMovingCard from "./components/InfiniteMovingCards";
import UpComingWebinars from "./components/UpComingWebinars";
import WeavyEffect from "./components/WeavyEffect";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <div className="min-h-screen w-full antialiased bg-grid-white/[0.02]">
<HeroSection/>
<CardSection/>
<WhyChooseUs/>
<InfiniteMovingCard/>
<UpComingWebinars/>
<WeavyEffect/>
<Footer/>
{/* <Sparklescomponent/> */}
    </div>
  );
}
