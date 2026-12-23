import WorkArea from "../WorkArea";
import image from "../../assets/images/site-suite-interior-instagram.jpg";
import clearance from "../../assets/images/workflow-construction-site-clearance-instagram.jpg";
import earthworks from "../../assets/images/workflow-construction-alinco-earthworks-instagram.jpg";
import foundation from "../../assets/images/workflow-construction-foundation-reinforcement-instagram.jpg";
import exterior from "../../assets/images/site-suite-exterior-instagram.jpg";
import supervision from "../../assets/images/workflow-construction-site-supervision-instagram.jpg";
import pour from "../../assets/images/workflow-construction-concrete-mixer-pour-instagram.jpg";
import landscaping from "../../assets/images/workflow-construction-alinco-landscaping-trench-instagram.jpg";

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
        { image: clearance, stage: "On site", alt: "Cleared and graded plot with gravel and sand piles at the start of Project Alinco", caption: "On site, Project Alinco at the start, cleared and graded, from our Instagram." },
        { image: earthworks, stage: "On site", alt: "Excavator and sand heaps during earthworks at Project Alinco", caption: "On site, Project Alinco earthworks at the start of the build, from our Instagram." },
        { image: foundation, stage: "On site", alt: "Foundation blockwork with reinforcement bars and timber formwork on site", caption: "On site, foundation and reinforcement works, from our Instagram." },
        { image: exterior, stage: "On site", alt: "Exterior blockwork of a suite apartment under construction by Nomik Ltd", caption: "On site, suite apartment exterior blockwork, from our Instagram." },
        { image: supervision, stage: "On site", alt: "Team member in hi-vis and hard hat supervising blockwork on site", caption: "On site, supervision during blockwork, from our Instagram." },
        { image: pour, stage: "On site", alt: "Workers at a concrete mixer beside block walls during a pour", caption: "On site, concrete mixing and pouring, from our Instagram." },
        { image: landscaping, stage: "Finishing", alt: "Landscaping and drainage trench along the boundary fence at Project Alinco", caption: "Finishing, landscaping works at Project Alinco, from our Instagram." },
      ]}
      includes={["Building construction, substructure to finishing", "BOQ, cost planning and procurement", "Programme, site supervision and reporting", "Renovation, remodelling and completion packages"]}
      process={["Scope and BOQ agreed before work starts.", "Programme and procurement planned around long lead items.", "Weekly site reporting against programme and budget."]}
    />
  );
}

export default ConstructionManagement;
