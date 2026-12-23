import WorkArea from "../WorkArea";
import image from "../../assets/images/project2.jpg";
import seating from "../../assets/images/hospitality-lifestyle-center-seating-design-instagram.jpg";
import walkway from "../../assets/images/hospitality-lifestyle-center-seating-portrait-instagram.jpg";
import alinco from "../../assets/images/hospitality-alinco-bar-lounge-exterior-design-instagram.jpg";
import alincoCourt from "../../assets/images/project3.jpg";
import lounge from "../../assets/images/hospitality-lounge-interior-design-instagram.jpg";
import clearance from "../../assets/images/hospitality-lifestyle-center-site-clearance-instagram.jpg";
import duplex from "../../assets/images/duplex-exterior-behance.webp";
import apartment from "../../assets/images/homes-apartment-exterior-behance.webp";
const apartmentModules = import.meta.glob("../../assets/images/behance-apartment/*.webp", { eager: true, import: "default" });
const loftModules = import.meta.glob("../../assets/images/behance-loft/*.webp", { eager: true, import: "default" });
const apartmentImages = Object.keys(apartmentModules).sort().map((key, index) => ({
  image: apartmentModules[key],
  alt: `Design view ${index + 1} of the 2 bedroom apartment interior tour by Nomik Ltd`,
  caption: `Design view, 2 bedroom apartment, view ${index + 1} of ${Object.keys(apartmentModules).length}, Behance portfolio.`,
}));
const loftImages = Object.keys(loftModules).sort().map((key, index) => ({
  image: loftModules[key],
  alt: `Design view ${index + 1} of the single loft bedroom interior by Nomik Ltd`,
  caption: `Design view, loft bedroom, view ${index + 1} of ${Object.keys(loftModules).length}, Behance portfolio.`,
}));

function DesignPortfolio() {
  return (
    <WorkArea
      eyebrow="Design portfolio"
      title="Architectural and interior design, drawn to be built."
      intro="We design homes, workplaces and hospitality spaces with the construction team in the room, so details that look good on screen also work on site."
      image={image}
      alt="3D design view of an outdoor bar and lounge area by Nomik Ltd"
      caption="Design view, outdoor bar and lounge."
      categories={[
        {
          id: "design",
          label: "Design",
          projects: [
            {
              name: "The Lifestyle Center",
              note: "The story starts with the design, outdoor seating and walkway. The site start is under the On site tab.",
              images: [
                { image: seating, alt: "Design view of The Lifestyle Center outdoor seating with pergola and tables", caption: "Stage 1, design. The Lifestyle Center outdoor seating." },
                { image: walkway, alt: "Design view down The Lifestyle Center seating walkway under a pergola", caption: "Stage 1, design. The Lifestyle Center seating walkway." },
              ],
            },
            {
              name: "Project Alinco",
              note: "The story starts with the design, exterior, courtyard and lounge. Site progress is on the Construction page.",
              images: [
                { image: alinco, alt: "Exterior visualisation of Project Alinco bar and lounge building", caption: "Stage 1, design. Project Alinco exterior visualisation, from our Instagram." },
                { image: alincoCourt, alt: "Design view of the Project Alinco courtyard and open bar area", caption: "Stage 1, design. Project Alinco courtyard and open bar." },
                { image: image, alt: "3D design view of an outdoor bar and lounge area", caption: "Stage 1, design. Outdoor bar and lounge." },
              ],
            },
            {
              name: "3 bedroom duplex with BQ",
              note: "Behance project, A 3 Bedrooms Duplex and BQ Design.",
              images: [
                { image: duplex, alt: "3D design view of a modern duplex exterior with glass balcony", caption: "Design view, 3 bedroom duplex with BQ, from our Behance portfolio." },
              ],
            },
            {
              name: "Apartment exterior",
              note: "Behance design view.",
              images: [
                { image: apartment, alt: "Design view of a single storey home exterior at dusk", caption: "Design view, apartment exterior, from our Behance portfolio." },
              ],
            },
          ],
        },
        {
          id: "interior",
          label: "Interior",
          projects: [
            {
              name: "Lounge interior",
              note: "Hospitality interior design view, from our Instagram.",
              images: [
                { image: lounge, alt: "Design view of a lounge interior with tables, booth seating and marble floor", caption: "Design view, lounge interior." },
              ],
            },
            {
              name: "Loft bedroom",
              note: "Full Behance project, every image in the gallery.",
              images: loftImages,
            },
            {
              name: "2 bedroom apartment",
              note: "Full Behance project, every image in the gallery.",
              images: apartmentImages,
            },
          ],
        },
        {
          id: "on-site",
          label: "On site",
          projects: [
            {
              name: "The Lifestyle Center",
              note: "Stage 2 of the story, the cleared plot, posted with the design, before construction.",
              images: [
                { image: clearance, alt: "Cleared and fenced plot posted with The Lifestyle Center design", caption: "Stage 2, on site. Cleared plot posted with The Lifestyle Center design, from our Instagram." },
              ],
            },
          ],
        },
      ]}
      includes={["Concept design and space planning", "Architectural drawings for approval and construction", "3D views for client and sales presentations", "Interior design, materials and lighting"]}
      process={["Brief and site visit, then a concept you can react to.", "Drawings and 3D views developed together, with cost in view.", "A priced scope for construction or fit out, if you want us to build it."]}
    />
  );
}

export default DesignPortfolio;
