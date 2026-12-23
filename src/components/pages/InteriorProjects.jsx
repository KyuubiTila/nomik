import WorkArea from "../WorkArea";
import image from "../../assets/images/project1.jpg";
import livingDining from "../../assets/images/project4.jpg";
import dust from "../../assets/images/interior-dust-and-dreams-living-design-instagram.jpg";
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

function InteriorProjects() {
  return (
    <WorkArea
      eyebrow="Interior projects"
      title="Interiors fitted out to a fixed scope and price."
      intro="Homes, offices, shops and hospitality interiors, designed and fitted out by one team, with finishes selected for daily use and easy maintenance."
      image={image}
      alt="3D design view of a living and dining room interior by Nomik Ltd"
      caption="Design view, residential living and dining room."
      categories={[
        {
          id: "design",
          label: "Design",
          projects: [
            {
              name: "Project Dust and Dreams",
              note: "Interior design draft, from our Instagram.",
              images: [
                { image: dust, alt: "Design view of Project Dust and Dreams open plan living room with staircase and TV wall", caption: "Design view, Project Dust and Dreams interior draft, living area." },
              ],
            },
            {
              name: "Residential living and dining",
              note: "Open plan interior design views.",
              images: [
                { image: image, alt: "3D design view of an open plan living and dining room", caption: "Design view, residential living and dining room." },
                { image: livingDining, alt: "Design view of a living room with dining area and TV wall", caption: "Design view, living and dining area with TV wall." },
              ],
            },
          ],
        },
        {
          id: "interior",
          label: "Interior",
          projects: [
            {
              name: "2 bedroom apartment",
              note: "Full Behance project, Interior Design Tour for a 2 Bedroom Apartment, every image in the gallery.",
              images: apartmentImages,
            },
            {
              name: "Loft bedroom",
              note: "Full Behance project, Interior Design for a Single Loft Bedroom, every image in the gallery.",
              images: loftImages,
            },
          ],
        },
      ]}
      includes={["Interior design and space planning", "Joinery, ceilings, lighting and finishes", "Furniture and styling where required", "Fit out for offices, shops and restaurants"]}
      process={["Measured survey and a design you approve in 3D.", "A priced BOQ for the full fit out package.", "Installation supervised to handover and snagging."]}
    />
  );
}

export default InteriorProjects;
