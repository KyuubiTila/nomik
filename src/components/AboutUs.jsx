import { Link } from "react-router-dom";
import mainImage from "../assets/images/project1.jpg";
import sideImage from "../assets/images/site-suite-exterior-instagram.jpg";

const principles = [
  {
    title: "One team, one account",
    text: "Design, construction, fit out and project management sit with one team, so there is no gap between the drawing and the site.",
  },
  {
    title: "Price before commitment",
    text: "We price a defined scope and BOQ first, so you can judge the cost before you commit to the full works.",
  },
  {
    title: "Supervision you can follow",
    text: "Programme, budget and site progress are tracked and reported, in plain language, as the work proceeds.",
  },
];

function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">About Nomik Ltd</p>
          <h2 className="display mt-5 text-4xl leading-tight sm:text-5xl">
            A building firm built around delivery, not promises.
          </h2>
          <p className="mt-6 leading-8 text-ink/70">
            We work for developers, businesses and homeowners who need a
            building designed, priced, built and finished without managing
            five separate parties. Our base is in Awoyaya, Lagos, and our
            projects run across Lagos and Ogun State.
          </p>
          <p className="mt-4 leading-8 text-ink/70">
            Clients engage us for a full design and build package, a defined
            construction or fit out scope, or project management and
            supervision on works already under way.
          </p>
          <Link to="/meet-us" className="btn-outline mt-8">Meet the team</Link>
        </div>

        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <figure>
              <img src={mainImage} alt="3D design view of a living and dining room by Nomik Ltd" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="mt-3 text-xs text-ink/50">Design view, residential interior.</figcaption>
            </figure>
            <figure className="sm:mt-10">
              <img src={sideImage} alt="Exterior blockwork of a suite apartment under construction by Nomik Ltd" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="mt-3 text-xs text-ink/50">On site, suite apartment blockwork, from our Instagram.</figcaption>
            </figure>
          </div>
          <div className="mt-12 divide-y divide-line border-y border-line">
            {principles.map((item, index) => (
              <div key={item.title} className="grid gap-2 py-6 sm:grid-cols-[64px_1fr_1.4fr] sm:gap-6">
                <span className="text-sm font-semibold text-brand">0{index + 1}</span>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="leading-7 text-ink/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
