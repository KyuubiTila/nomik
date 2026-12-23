import WorkArea from "../WorkArea";
import image from "../../assets/images/duplex-exterior-behance.webp";
import khalifa from "../../assets/images/project-khalifa-design-instagram.jpg";
import duplex from "../../assets/images/homes-duplex-exterior-design-instagram.jpg";
import bungalow from "../../assets/images/homes-bungalow-exterior-design-instagram.jpg";
import furnished from "../../assets/images/homes-furnished-duplex-exterior-design-instagram.jpg";
import apartment from "../../assets/images/homes-apartment-exterior-behance.webp";
import corridor from "../../assets/images/homes-suite-blockwork-corridor-instagram.jpg";
import suiteExterior from "../../assets/images/site-suite-exterior-instagram.jpg";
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
      categories={[
        {
          id: "design",
          label: "Design",
          projects: [
            {
              name: "Project Khalifa",
              note: "The design story, a 5 bedroom contemporary duplex, from our Instagram. Site photographs will follow as the build progresses.",
              images: [
                { image: khalifa, alt: "3D design view of Project Khalifa, a 5 bedroom contemporary duplex", caption: "Stage 1, design. Project Khalifa, 5 bedroom contemporary duplex." },
              ],
            },
            {
              name: "3 bedroom duplex with BQ",
              note: "Behance project, A 3 Bedrooms Duplex and BQ Design.",
              images: [
                { image: image, alt: "3D design view of a modern duplex exterior with glass balcony", caption: "Design view, 3 bedroom duplex with BQ, from our Behance portfolio." },
              ],
            },
            {
              name: "Duplex and bungalow designs",
              note: "Home design views, from our Instagram and Behance.",
              images: [
                { image: duplex, alt: "Design view of a four bedroom fully detached duplex with balcony and carport", caption: "Design view, four bedroom fully detached duplex, from our Instagram." },
                { image: bungalow, alt: "Design view of a three bedroom bungalow with tiled forecourt", caption: "Design view, three bedroom bungalow, from our Instagram." },
                { image: furnished, alt: "Design view of a four bedroom furnished duplex exterior with carport", caption: "Design view, four bedroom furnished duplex exterior, from our Instagram." },
                { image: apartment, alt: "Design view of a single storey home exterior at dusk", caption: "Design view, apartment exterior, from our Behance portfolio." },
              ],
            },
          ],
        },
        {
          id: "on-site",
          label: "On site",
          projects: [
            {
              name: "Suite apartment",
              note: "The suite apartment story in sequence, exterior rising, then the interior corridor, from our Instagram tour.",
              images: [
                { image: suiteExterior, alt: "Exterior blockwork of a suite apartment under construction", caption: "On site, suite apartment exterior rising at blockwork stage." },
                { image: corridor, alt: "Unfinished blockwork corridor inside a suite apartment under construction", caption: "On site, suite apartment corridor at blockwork stage." },
              ],
            },
          ],
        },
        {
          id: "finishing",
          label: "Finishing",
          projects: [
            {
              name: "Finished house entrance",
              note: "Completed entrance works, from our Instagram.",
              images: [
                { image: entrance, alt: "Finished painted house entrance with balcony and steps", caption: "Finishing, finished house entrance." },
              ],
            },
          ],
        },
      ]}
      includes={["House design and working drawings", "BOQ and cost estimates before you build", "Project supervision for owners at a distance", "Facility maintenance and upgrades"]}
      process={["Tell us the land, the budget and the home you want.", "We design and cost it, then agree how it will be built.", "Supervision and reporting until handover, and after."]}
    />
  );
}

export default RealEstateManagement;
