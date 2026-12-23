import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import ProjectsPage from "./pages/Projects";
import MeetUs from "./pages/MeetUs";
import TeamMember from "./pages/TeamMember";
import ScrollToHash from "./components/ScrollToHash";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DesignPortfolio from "./components/pages/DesignPortfolio";
import ConstructionManagement from "./components/pages/ConstructionManagement";
import RealEstateManagement from "./components/pages/RealEstateManagement";
import InteriorProjects from "./components/pages/InteriorProjects";
import ContactUs from "./pages/ContactUs";
import Blog from "./pages/Blog";

function App() {
  return (
    <>
      <ScrollToHash />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/meet-us" element={<MeetUs />} />
        <Route path="/meet-us/:slug" element={<TeamMember />} />
        <Route
          path="/projects/design-portfolio"
          element={<DesignPortfolio />}
        />
        <Route
          path="/projects/construction-management"
          element={<ConstructionManagement />}
        />
        <Route
          path="/projects/real-estate-management"
          element={<RealEstateManagement />}
        />
        <Route
          path="/projects/interior-projects"
          element={<InteriorProjects />}
        />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/blog" element={<Blog />} />
        <Route
          path="*"
          element={
            <main className="wrap pb-24 pt-44">
              <p className="eyebrow">Page not found</p>
              <h1 className="display mt-5 text-5xl">That page does not exist.</h1>
              <p className="mt-5 max-w-lg leading-7 text-ink/70">
                The link may be old, or the page may have moved.
              </p>
              <Link to="/" className="btn-primary mt-8">Return home</Link>
            </main>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
