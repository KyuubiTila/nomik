import WorkArea from "../WorkArea";
import image from "../../assets/images/project1.jpg";
import dust from "../../assets/images/interior-dust-and-dreams-living-design-instagram.jpg";
import livingTv from "../../assets/images/interior-apartment-living-tv-behance.webp";
import kitchen from "../../assets/images/interior-apartment-kitchen-living-behance.webp";
import bedroom from "../../assets/images/interior-apartment-bedroom-wardrobe-behance.webp";
import dressing from "../../assets/images/interior-loft-dressing-desk-behance.webp";
import loft from "../../assets/images/loft-bedroom-behance.jpg";

function InteriorProjects() {
  return (
    <WorkArea
      eyebrow="Interior projects"
      title="Interiors fitted out to a fixed scope and price."
      intro="Homes, offices, shops and hospitality interiors, designed and fitted out by one team, with finishes selected for daily use and easy maintenance."
      image={image}
      alt="3D design view of a living and dining room interior by Nomik Ltd"
      caption="Design view, residential living and dining room."
      gallery={[
        { image: dust, stage: "Design", alt: "Design view of Project Dust and Dreams open plan living room with staircase and TV wall", caption: "Design view, Project Dust and Dreams interior draft, living area, from our Instagram." },
        { image: livingTv, stage: "Interior", alt: "Design view of a two bedroom apartment living room with TV wall and kitchen behind", caption: "Design view, two bedroom apartment living area, from our Behance portfolio." },
        { image: kitchen, stage: "Interior", alt: "Design view from a kitchen island looking into an apartment living area", caption: "Design view, two bedroom apartment kitchen and living area, Behance portfolio." },
        { image: bedroom, stage: "Interior", alt: "Design view of an apartment bedroom with fitted wardrobes and lit headboard panels", caption: "Design view, two bedroom apartment bedroom with fitted wardrobes, Behance portfolio." },
        { image: loft, stage: "Interior", alt: "3D design view of a loft bedroom interior by Nomik Ltd", caption: "Design view, loft bedroom, from our Behance portfolio." },
        { image: dressing, stage: "Finishing", alt: "Design view of a loft dressing desk with round mirror and pendant lights", caption: "Design view, loft bedroom dressing area and lighting detail, Behance portfolio." },
      ]}
      includes={["Interior design and space planning", "Joinery, ceilings, lighting and finishes", "Furniture and styling where required", "Fit out for offices, shops and restaurants"]}
      process={["Measured survey and a design you approve in 3D.", "A priced BOQ for the full fit out package.", "Installation supervised to handover and snagging."]}
    />
  );
}

export default InteriorProjects;
