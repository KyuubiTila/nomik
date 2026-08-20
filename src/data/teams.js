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
    qualification: "B.Tech Building Technology • NIOB",
    description:
      "Provides strategic leadership across the Group, driving business growth, project excellence, and long-term value creation across real estate and construction.",
  },

  {
    image: pm,
    name: "Bldr. Akinola Oluwaseyi",
    role: "Head of Projects",
    qualification: "B.Tech Building Technology • PMP",
    description:
      "Leads project planning and execution, coordinating multidisciplinary teams, resources, schedules, and budgets to achieve quality and timely project delivery.",
  },

  {
    image: architect,
    name: "Bldr. Akingbade Ayotunde",
    role: "Creative Director",
    qualification: "B.Tech Building Technology • M.Sc • PMP",
    description:
      "Leads design strategy and creative development, integrating architectural innovation, BIM-driven workflows, and practical project management to deliver high-quality spaces.",
    contacts: {
      linkedin: "https://linkedin.com/akingbadeayotunde",
      email: "https://wa.me/07013191227",
      website: "https://pm-portfolio-wheat.vercel.app/",
    },
  },
  {
    image: estateSurveyor,
    name: "ESV Stephanie Oladimeji",
    role: "Estate Surveyor",
    qualification: "B.Sc Estate Surveying & Valuation • MNIVS • RSV",
    description:
      "Provides professional real estate advisory, property valuation, market analysis, and asset management services to support informed investment and property decisions.",
    contacts: {
      linkedin:
        "https://www.linkedin.com/in/esv-stephanie-oladimeji-mnivs-rsv-96bb97347/",
      email: "https://wa.me/09035790261",
    },
  },

  {
    image: engineer,
    name: "Blessing Adelanke",
    role: "Head of Operations",
    qualification: "B.Eng Structural Engineering",
    description:
      "Oversees operational delivery and technical coordination, ensuring construction activities, engineering standards, resources, and site operations remain aligned with project objectives.",
  },

  {
    image: interior,
    name: "Ayenuro Adeola",
    role: "Interior Designer",
    qualification: "B.A Interior Design",
    description:
      "Develops refined interior concepts that balance functionality, aesthetics, material selection, and user experience to create distinctive and purposeful spaces.",
  },

  {
    image: qs,
    name: "Oseni Kunle",
    role: "Quantity Surveyor",
    qualification: "B.Sc Quantity Surveying • NIQS",
    description:
      "Manages cost planning, measurement, procurement, valuations, and commercial controls to optimize project expenditure and protect client value throughout delivery.",
  },

  {
    image: electrical,
    name: "Royal Olabisi",
    role: "Head of Electrical Services",
    qualification: "B.Tech Electrical Engineering",
    description:
      "Oversees electrical and building services delivery, providing technical leadership across power systems, lighting, installations, testing, and compliance to ensure safe and reliable project outcomes.",
  },
];

export default team;
