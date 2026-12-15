import { HomeCartProvider } from "@/components/HomeCartContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Categories } from "@/components/Categories";
import { NewArrivals } from "@/components/NewArrivals";
import { FeaturedStory } from "@/components/FeaturedStory";
import { CampaignStrip } from "@/components/CampaignStrip";
import { Manifesto } from "@/components/Manifesto";
import { Lookbook } from "@/components/Lookbook";
import { ChapterCta } from "@/components/ChapterCta";
import { TrustBar } from "@/components/TrustBar";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <HomeCartProvider>
      <div className="home flex min-h-screen flex-col overflow-x-clip">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          {/* <Categories /> */}
          {/* <NewArrivals /> */}
          {/* <FeaturedStory /> */}
          {/* <Manifesto /> */}
          {/* <CampaignStrip /> */}
          {/* <Lookbook /> */}
          <ChapterCta />
          {/* <TrustBar /> */}
          <Contact />
        </main>
        <Footer />
      </div>
    </HomeCartProvider>
  );
}
