import WorkArea from "../WorkArea";
import image from "../../assets/images/project2.jpg";
import seating from "../../assets/images/hospitality-lifestyle-center-seating-design-instagram.jpg";
import walkway from "../../assets/images/hospitality-lifestyle-center-seating-portrait-instagram.jpg";
import alinco from "../../assets/images/hospitality-alinco-bar-lounge-exterior-design-instagram.jpg";
import lounge from "../../assets/images/hospitality-lounge-interior-design-instagram.jpg";
import clearance from "../../assets/images/hospitality-lifestyle-center-site-clearance-instagram.jpg";
import loft from "../../assets/images/loft-bedroom-behance.jpg";

function DesignPortfolio() {
  return (
    <WorkArea
      eyebrow="Design portfolio"
      title="Architectural and interior design, drawn to be built."
      intro="We design homes, workplaces and hospitality spaces with the construction team in the room, so details that look good on screen also work on site."
      image={image}
      alt="3D design view of an outdoor bar and lounge area by Nomik Ltd"
      caption="Design view, outdoor bar and lounge."
      gallery={[
        { image: seating, stage: "Design", alt: "Design view of The Lifestyle Center outdoor seating with pergola and tables", caption: "Design view, The Lifestyle Center outdoor seating, from our Instagram." },
        { image: walkway, stage: "Design", alt: "Design view down The Lifestyle Center seating walkway under a pergola", caption: "Design view, The Lifestyle Center seating walkway, from our Instagram." },
        { image: alinco, stage: "Design", alt: "Exterior visualisation of Project Alinco bar and lounge building", caption: "Design view, Project Alinco exterior visualisation, from our Instagram." },
        { image: lounge, stage: "Interior", alt: "Design view of a lounge interior with tables, booth seating and marble floor", caption: "Design view, lounge interior, from our Instagram." },
        { image: clearance, stage: "On site", alt: "Cleared and fenced plot posted with The Lifestyle Center design", caption: "On site, cleared plot posted with The Lifestyle Center design, from our Instagram." },
        { image: loft, stage: "Interior", alt: "3D design view of a loft bedroom interior by Nomik Ltd", caption: "Design view, loft bedroom, from our Behance portfolio." },
      ]}
      includes={["Concept design and space planning", "Architectural drawings for approval and construction", "3D views for client and sales presentations", "Interior design, materials and lighting"]}
      process={["Brief and site visit, then a concept you can react to.", "Drawings and 3D views developed together, with cost in view.", "A priced scope for construction or fit out, if you want us to build it."]}
    />
  );
}

export default DesignPortfolio;
