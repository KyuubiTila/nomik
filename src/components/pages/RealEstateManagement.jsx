import WorkArea from "../WorkArea";
import image from "../../assets/images/duplex-exterior-behance.webp";
import khalifa from "../../assets/images/project-khalifa-design-instagram.jpg";
import duplex from "../../assets/images/homes-duplex-exterior-design-instagram.jpg";
import bungalow from "../../assets/images/homes-bungalow-exterior-design-instagram.jpg";
import furnished from "../../assets/images/homes-furnished-duplex-exterior-design-instagram.jpg";
import apartment from "../../assets/images/homes-apartment-exterior-behance.webp";
import corridor from "../../assets/images/homes-suite-blockwork-corridor-instagram.jpg";
import entrance from "../../assets/images/homes-finished-house-entrance-instagram.jpg";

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
        { image: khalifa, stage: "Design", alt: "3D design view of Project Khalifa, a 5 bedroom contemporary duplex by Nomik Ltd", caption: "Design view, Project Khalifa, 5 bedroom contemporary duplex, from our Instagram." },
        { image: duplex, stage: "Design", alt: "Design view of a four bedroom fully detached duplex with balcony and carport", caption: "Design view, four bedroom fully detached duplex, from our Instagram." },
        { image: bungalow, stage: "Design", alt: "Design view of a three bedroom bungalow with tiled forecourt", caption: "Design view, three bedroom bungalow, from our Instagram." },
        { image: furnished, stage: "Design", alt: "Design view of a four bedroom furnished duplex exterior with carport", caption: "Design view, four bedroom furnished duplex exterior, from our Instagram." },
        { image: apartment, stage: "Design", alt: "Design view of a single storey home exterior at dusk", caption: "Design view, apartment exterior, from our Behance portfolio." },
        { image: corridor, stage: "On site", alt: "Unfinished blockwork corridor inside a suite apartment under construction", caption: "On site, suite apartment blockwork corridor, from our Instagram." },
        { image: entrance, stage: "Finishing", alt: "Finished painted house entrance with balcony and steps", caption: "Finishing, finished house entrance, from our Instagram." },
      ]}
      includes={["House design and working drawings", "BOQ and cost estimates before you build", "Project supervision for owners at a distance", "Facility maintenance and upgrades"]}
      process={["Tell us the land, the budget and the home you want.", "We design and cost it, then agree how it will be built.", "Supervision and reporting until handover, and after."]}
    />
  );
}

export default RealEstateManagement;
