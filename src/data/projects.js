import project1 from "../assets/images/project1.jpg";
import project2 from "../assets/images/project2.jpg";
import project3 from "../assets/images/site-suite-interior-instagram.jpg";
import project4 from "../assets/images/duplex-exterior-behance.webp";

// NEEDS-INFO: replace these four work areas with named projects as Ayotunde
// supplies them, with location, year, scope and real site photographs.
// Image sources, December 2026: interior and homes are design renders,
// hospitality is a design render, design and build is a real site
// photograph from the suite apartment tour on Instagram @nomikltd,
// posted 3 October 2025.
const projects = [
  {
    id: "01",
    title: "Interior design and fit out",
    summary: "Residential interiors designed, costed and fitted out by one team, from layout and lighting to finishes and furniture.",
    image: project1,
    alt: "3D design view of an open plan living and dining room by Nomik Ltd",
    caption: "Design view, residential interior.",
    link: "/projects/interior-projects",
  },
  {
    id: "02",
    title: "Hospitality and leisure spaces",
    summary: "Bars, lounges and outdoor seating areas designed for daily operation, durable finishes and clear guest flow.",
    image: project2,
    alt: "3D design view of an outdoor bar and lounge area by Nomik Ltd",
    caption: "Design view, outdoor bar and lounge.",
    link: "/projects/design-portfolio",
  },
  {
    id: "03",
    title: "Design and build delivery",
    summary: "Design, construction and project management held by one accountable team, so decisions on site match the drawings.",
    image: project3,
    alt: "Blockwork interior of a suite apartment under construction by Nomik Ltd",
    caption: "On site, suite apartment blockwork, from our Instagram.",
    link: "/projects/construction-management",
  },
  {
    id: "04",
    title: "Homes and residential interiors",
    summary: "Family homes and apartment interiors, planned around how the rooms will actually be used every day.",
    image: project4,
    alt: "3D design view of a modern duplex exterior by Nomik Ltd",
    caption: "Design view, 3 bedroom duplex with BQ, Behance portfolio.",
    link: "/projects/real-estate-management",
  },
];

export default projects;
