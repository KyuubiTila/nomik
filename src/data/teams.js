// Team list, titles and qualifications confirmed by Ayotunde on
// 23 December 2026, including members not in the printed brochure.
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
    slug: "natty-michael",
    focus: "Business direction and delivery standards",
    bio: "Natty Michael leads the group at Nomik Ltd. His role covers business direction, delivery standards and final accountability across construction and real estate work, so clients know who answers for the outcome.",
    responsibilities: ["Setting business direction for the group", "Delivery standards across construction and real estate", "Final accountability for project outcomes", "Client and partner relationships at group level"],
    role: "Group Managing Director / CEO",
    qualification: "B.Tech Building Technology, NIOB",
    description:
      "Leads the group, with responsibility for business direction and delivery standards across construction and real estate.",
  },

  {
    image: pm,
    name: "Bldr. Akinola Oluwaseyi",
    slug: "akinola-oluwaseyi",
    focus: "Programme, budget and handover",
    bio: "Akinola Oluwaseyi heads projects at Nomik Ltd. He plans and runs projects from start to handover, coordinating the teams, the programme and the budget so work on site stays in sequence and on cost.",
    responsibilities: ["Project planning and programme management", "Coordinating site teams and consultants", "Budget tracking during delivery", "Handover and close out"],
    role: "Head of Projects",
    qualification: "B.Tech Building Technology, PMP",
    description:
      "Plans and runs projects, coordinating teams, programme and budget from start to handover.",
  },

  {
    image: architect,
    name: "Bldr. Akingbade Ayotunde",
    slug: "akingbade-ayotunde",
    focus: "Design, 3D and creative direction",
    bio: "Akingbade Ayotunde is Creative Director at Nomik Ltd. He leads design and creative direction from concept and 3D visualisation through to fit out and handover, keeping what is drawn connected to what is built.",
    responsibilities: ["Concept design and creative direction", "3D visualisation for clients and sales", "Interior direction and fit out", "Design coordination with the construction team"],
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
    slug: "stephanie-oladimeji",
    focus: "Valuation and property advice",
    bio: "Stephanie Oladimeji is the estate surveyor at Nomik Ltd. She advises on valuation, market analysis and asset management, helping clients make property decisions with clear numbers behind them.",
    responsibilities: ["Property valuation", "Market analysis for property decisions", "Asset management advice", "Supporting real estate transactions"],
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
    slug: "blessing-adelanke",
    focus: "Operations and technical coordination",
    bio: "Blessing Adelanke heads operations at Nomik Ltd. She runs operations and technical coordination across sites, standards and resources, keeping people, materials and information moving in the right order.",
    responsibilities: ["Day to day operations across sites", "Technical coordination between teams", "Standards and quality routines", "Resource planning"],
    role: "Head of Operations",
    qualification: "B.Eng Structural Engineering",
    description:
      "Runs operations and technical coordination across sites, standards and resources.",
  },

  {
    image: interior,
    name: "Ayenuro Adeola",
    slug: "ayenuro-adeola",
    focus: "Interiors, materials and finish",
    bio: "Ayenuro Adeola designs interiors at Nomik Ltd. Her work starts from how a space will be used, then builds the layout, materials and finish around that, for homes and commercial spaces.",
    responsibilities: ["Interior design for homes and commercial spaces", "Space planning and layout", "Materials, colour and finish selection", "Fit out design coordination"],
    role: "Interior Designer",
    qualification: "B.A Interior Design",
    description:
      "Designs interiors around use, materials and finish, for homes and commercial spaces.",
  },

  {
    image: qs,
    name: "Oseni Kunle",
    slug: "oseni-kunle",
    focus: "Cost planning and measurement",
    bio: "Oseni Kunle is the quantity surveyor at Nomik Ltd. He handles cost planning, measurement, procurement and valuations on live projects, so clients see what the work should cost before and during construction.",
    responsibilities: ["Cost planning and BOQ preparation", "Measurement of works", "Procurement support", "Valuations on live projects"],
    role: "Quantity Surveyor",
    qualification: "B.Sc Quantity Surveying, NIQS",
    description:
      "Handles cost planning, measurement, procurement and valuations on live projects.",
  },

  {
    image: electrical,
    name: "Royal Olabisi",
    slug: "royal-olabisi",
    focus: "Electrical and building services",
    bio: "Royal Olabisi heads electrical services at Nomik Ltd. He leads electrical and building services from power and lighting design through installation, testing and compliance.",
    responsibilities: ["Electrical design and installation", "Power and lighting systems", "Testing and commissioning", "Compliance and safety checks"],
    role: "Head of Electrical Services",
    qualification: "B.Tech Electrical Engineering",
    description:
      "Leads electrical and building services, from power and lighting to testing and compliance.",
  },
];

export default team;
