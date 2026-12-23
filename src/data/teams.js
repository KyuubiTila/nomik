// NEEDS-INFO: Ayotunde to confirm every name, title and qualification below.
// Team titles here differ in places from the printed brochure.
import ceo from "../assets/images/team1.jpg";
import architect from "../assets/images/team2.jpeg";
import engineer from "../assets/images/team3.jpg";
import pm from "../assets/images/team4.jpeg";
import qs from "../assets/images/team5.jpg";
import interior from "../assets/images/team6.jpg";
import estateSurveyor from "../assets/images/team7.jpeg";
import electrical from "../assets/images/team8.jpeg";

const team = [
  {
    image: ceo,
    name: "Bldr. Onumara Natty Michael",
    role: "Group Managing Director / CEO",
    qualification: "B.Tech Building Technology, NIOB",
    description:
      "Leads the group, with responsibility for business direction and delivery standards across construction and real estate.",
  },

  {
    image: pm,
    name: "Bldr. Akinola Oluwaseyi",
    role: "Head of Projects",
    qualification: "B.Tech Building Technology, PMP",
    description:
      "Plans and runs projects, coordinating teams, programme and budget from start to handover.",
  },

  {
    image: architect,
    name: "Bldr. Akingbade Ayotunde",
    role: "Creative Director",
    qualification: "B.Tech Building Technology, FUTA",
    description:
      "Leads design and creative direction, from concept and 3D through to fit out and handover.",
    contacts: {
      linkedin: "https://www.linkedin.com/in/akingbadeayotunde",
      email: "https://wa.me/2347013191227",
      website: "https://pm-portfolio-wheat.vercel.app/",
    },
  },
  {
    image: estateSurveyor,
    name: "ESV Stephanie Oladimeji",
    role: "Estate Surveyor",
    qualification: "B.Sc Estate Surveying & Valuation, MNIVS, RSV",
    description:
      "Advises on valuation, market analysis and asset management for property decisions.",
    contacts: {
      linkedin:
        "https://www.linkedin.com/in/esv-stephanie-oladimeji-mnivs-rsv-96bb97347/",
      email: "https://wa.me/2349035790261",
    },
  },

  {
    image: engineer,
    name: "Blessing Adelanke",
    role: "Head of Operations",
    qualification: "B.Eng Structural Engineering",
    description:
      "Runs operations and technical coordination across sites, standards and resources.",
  },

  {
    image: interior,
    name: "Ayenuro Adeola",
    role: "Interior Designer",
    qualification: "B.A Interior Design",
    description:
      "Designs interiors around use, materials and finish, for homes and commercial spaces.",
  },

  {
    image: qs,
    name: "Oseni Kunle",
    role: "Quantity Surveyor",
    qualification: "B.Sc Quantity Surveying, NIQS",
    description:
      "Handles cost planning, measurement, procurement and valuations on live projects.",
  },

  {
    image: electrical,
    name: "Royal Olabisi",
    role: "Head of Electrical Services",
    qualification: "B.Tech Electrical Engineering",
    description:
      "Leads electrical and building services, from power and lighting to testing and compliance.",
  },
];

export default team;
