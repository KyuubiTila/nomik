import WorkArea from "../WorkArea";
import image from "../../assets/images/project2.jpg";
import loft from "../../assets/images/loft-bedroom-behance.jpg";
import apartment from "../../assets/images/apartment-living-behance.jpg";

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
        {
          image: loft,
          alt: "3D design view of a loft bedroom interior by Nomik Ltd",
          caption: "Design view, loft bedroom, from our Behance portfolio.",
        },
        {
          image: apartment,
          alt: "3D design view of an apartment living room interior by Nomik Ltd",
          caption: "Design view, 2 bedroom apartment living room, Behance portfolio.",
        },
      ]}
      includes={["Concept design and space planning", "Architectural drawings for approval and construction", "3D views for client and sales presentations", "Interior design, materials and lighting"]}
      process={["Brief and site visit, then a concept you can react to.", "Drawings and 3D views developed together, with cost in view.", "A priced scope for construction or fit out, if you want us to build it."]}
    />
  );
}

export default DesignPortfolio;
