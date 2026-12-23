import HomeCard from "../components/HomeCard";
import ProjectCarousel from "../components/ProjectCarousel";
import About from "../components/AboutUs";
import Services from "../components/Services";
import HomeContact from "../components/HomeContactCard";

function Home() {
  return (
    <>
      <HomeCard />
      <ProjectCarousel />
      <About />
      <Services />
      <HomeContact />
    </>
  );
}

export default Home;
