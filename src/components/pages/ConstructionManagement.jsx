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
      categories={[
        {
          id: "on-site",
          label: "On site",
          projects: [
            {
              name: "Project Alinco",
              note: "Site photographs from the start of the build, from our Instagram.",
              images: [
                { image: clearance, alt: "Cleared and graded plot with gravel and sand piles at the start of Project Alinco", caption: "On site, Project Alinco at the start, cleared and graded." },
                { image: earthworks, alt: "Excavator and sand heaps during earthworks at Project Alinco", caption: "On site, Project Alinco earthworks at the start of the build." },
              ],
            },
            {
              name: "Suite apartment",
              note: "Blockwork stage, inside and out, from our Instagram.",
              images: [
                { image: image, alt: "Blockwork interior of a suite apartment under construction", caption: "On site, suite apartment interior blockwork." },
                { image: exterior, alt: "Exterior blockwork of a suite apartment under construction", caption: "On site, suite apartment exterior blockwork." },
              ],
            },
            {
              name: "Structure and supervision",
              note: "Foundation, reinforcement, concrete and site supervision.",
              images: [
                { image: foundation, alt: "Foundation blockwork with reinforcement bars and timber formwork on site", caption: "On site, foundation and reinforcement works." },
                { image: supervision, alt: "Team member in hi-vis and hard hat supervising blockwork on site", caption: "On site, supervision during blockwork." },
                { image: pour, alt: "Workers at a concrete mixer beside block walls during a pour", caption: "On site, concrete mixing and pouring." },
              ],
            },
          ],
        },
        {
          id: "finishing",
          label: "Finishing",
          projects: [
            {
              name: "Project Alinco",
              note: "External works at the finishing stage.",
              images: [
                { image: landscaping, alt: "Landscaping and drainage trench along the boundary fence at Project Alinco", caption: "Finishing, landscaping works at Project Alinco." },
              ],
            },
          ],
        },
      ]}
      includes={["Building construction, substructure to finishing", "BOQ, cost planning and procurement", "Programme, site supervision and reporting", "Renovation, remodelling and completion packages"]}
      process={["Scope and BOQ agreed before work starts.", "Programme and procurement planned around long lead items.", "Weekly site reporting against programme and budget."]}
    />
  );
}

export default ConstructionManagement;
