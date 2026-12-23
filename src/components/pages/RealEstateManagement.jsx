import WorkArea from "../WorkArea";
import image from "../../assets/images/duplex-exterior-behance.webp";
import khalifa from "../../assets/images/project-khalifa-design-instagram.jpg";

function RealEstateManagement() {
  return (
    <WorkArea
      eyebrow="Homes and property services"
      title="Support for owners, from first drawing to facility care."
      intro="For homeowners and property owners, we combine design, costing, supervision and maintenance, so one team answers for the building over time."
      image={image}
      alt="3D design view of a modern duplex exterior by Nomik Ltd"
      caption="Design view, 3 bedroom duplex with BQ, from our Behance portfolio."
      gallery={[
        {
          image: khalifa,
          alt: "3D design view of Project Khalifa, a 5 bedroom contemporary duplex by Nomik Ltd",
          caption: "Design view, Project Khalifa, 5 bedroom contemporary duplex, from our Instagram.",
        },
      ]}
      includes={["House design and working drawings", "BOQ and cost estimates before you build", "Project supervision for owners at a distance", "Facility maintenance and upgrades"]}
      process={["Tell us the land, the budget and the home you want.", "We design and cost it, then agree how it will be built.", "Supervision and reporting until handover, and after."]}
    />
  );
}

export default RealEstateManagement;
