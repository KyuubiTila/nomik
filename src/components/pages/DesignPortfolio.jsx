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
import loft from "../../assets/images/loft-bedroom-behance.jpg";
import apartmentLiving from "../../assets/images/apartment-living-behance.jpg";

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
              note: "Outdoor seating design views, from our Instagram.",
              images: [
                { image: seating, alt: "Design view of The Lifestyle Center outdoor seating with pergola and tables", caption: "Design view, The Lifestyle Center outdoor seating." },
                { image: walkway, alt: "Design view down The Lifestyle Center seating walkway under a pergola", caption: "Design view, The Lifestyle Center seating walkway." },
              ],
            },
            {
              name: "Project Alinco",
              note: "Bar, lounge and courtyard design views.",
              images: [
                { image: alinco, alt: "Exterior visualisation of Project Alinco bar and lounge building", caption: "Design view, Project Alinco exterior visualisation, from our Instagram." },
                { image: alincoCourt, alt: "Design view of the Project Alinco courtyard and open bar area", caption: "Design view, Project Alinco courtyard and open bar." },
                { image: image, alt: "3D design view of an outdoor bar and lounge area", caption: "Design view, outdoor bar and lounge." },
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
              note: "Behance project, Interior Design for a Single Loft Bedroom.",
              images: [
                { image: loft, alt: "3D design view of a loft bedroom interior", caption: "Design view, loft bedroom, from our Behance portfolio." },
              ],
            },
            {
              name: "2 bedroom apartment",
              note: "Behance project, Interior Design Tour for a 2 Bedroom Apartment.",
              images: [
                { image: apartmentLiving, alt: "Design view of a two bedroom apartment living room", caption: "Design view, two bedroom apartment living room, from our Behance portfolio." },
              ],
            },
          ],
        },
        {
          id: "on-site",
          label: "On site",
          projects: [
            {
              name: "The Lifestyle Center",
              note: "The cleared plot before construction.",
              images: [
                { image: clearance, alt: "Cleared and fenced plot posted with The Lifestyle Center design", caption: "On site, cleared plot posted with The Lifestyle Center design, from our Instagram." },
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
