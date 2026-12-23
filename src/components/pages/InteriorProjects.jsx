import WorkArea from "../WorkArea";
import image from "../../assets/images/project1.jpg";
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
        {
          image: loft,
          alt: "3D design view of a loft bedroom interior by Nomik Ltd",
          caption: "Design view, loft bedroom, from our Behance portfolio.",
        },
      ]}
      includes={["Interior design and space planning", "Joinery, ceilings, lighting and finishes", "Furniture and styling where required", "Fit out for offices, shops and restaurants"]}
      process={["Measured survey and a design you approve in 3D.", "A priced BOQ for the full fit out package.", "Installation supervised to handover and snagging."]}
    />
  );
}

export default InteriorProjects;
