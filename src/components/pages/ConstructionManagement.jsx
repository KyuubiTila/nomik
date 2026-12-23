import WorkArea from "../WorkArea";
import image from "../../assets/images/site-suite-interior-instagram.jpg";
import exterior from "../../assets/images/site-suite-exterior-instagram.jpg";

function ConstructionManagement() {
  return (
    <WorkArea
      eyebrow="Construction and project management"
      title="Building works, planned, priced and supervised properly."
      intro="We take on defined construction packages and full builds, and we manage works for clients who need programme, cost and quality held to account."
      image={image}
      alt="Blockwork interior of a suite apartment under construction by Nomik Ltd"
      caption="On site, suite apartment blockwork, from our Instagram, October 2025."
      gallery={[
        {
          image: exterior,
          alt: "Exterior blockwork of a suite apartment under construction by Nomik Ltd",
          caption: "On site, suite apartment exterior blockwork, from our Instagram.",
        },
      ]}
      includes={["Building construction, substructure to finishing", "BOQ, cost planning and procurement", "Programme, site supervision and reporting", "Renovation, remodelling and completion packages"]}
      process={["Scope and BOQ agreed before work starts.", "Programme and procurement planned around long lead items.", "Weekly site reporting against programme and budget."]}
    />
  );
}

export default ConstructionManagement;
