import Hero from "../components/Hero";
import AboutMe from "../components/AboutMe";
import Commission from "../components/Commission";
import Explore from "../components/Explore";
import Contact from "../components/Contact";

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
