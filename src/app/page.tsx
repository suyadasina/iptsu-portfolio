import AboutMe from "@/components/AboutMe";
import Commission from "@/components/Commission";
import Contact from "@/components/Contact";
import Explore from "@/components/Explore";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Hero />
      <AboutMe />
      <Commission />
      <Explore />
      <Contact />
    </div>
  );
}
