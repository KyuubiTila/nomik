import { Link } from "react-router-dom";
import khalifaImage from "../assets/images/project-khalifa-design-instagram.jpg";
import siteImage from "../assets/images/hospitality-lifestyle-center-seating-design-instagram.jpg";
import loftImage from "../assets/images/loft-bedroom-behance.jpg";
import livingImage from "../assets/images/apartment-living-behance.jpg";

const gallery = [
  {
    image: khalifaImage,
    alt: "Design view of Project Khalifa, a 5 bedroom contemporary duplex by Nomik Ltd",
    caption: "Design view, Project Khalifa 5 bedroom duplex.",
    className: "aspect-[4/3]",
  },
  {
    image: siteImage,
    alt: "Design view of The Lifestyle Center outdoor seating with pergola and tables by Nomik Ltd",
    caption: "Design view, The Lifestyle Center outdoor seating.",
    className: "aspect-[4/5] sm:mt-12",
  },
  {
    image: loftImage,
    alt: "Design view of a loft bedroom interior with warm lighting by Nomik Ltd",
    caption: "Design view, loft bedroom interior.",
    className: "aspect-[4/5] sm:-mt-12",
  },
  {
    image: livingImage,
    alt: "Design view of a 2 bedroom apartment living room by Nomik Ltd",
    caption: "Design view, apartment living room.",
    className: "aspect-[4/3]",
  },
];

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
          <div className="grid gap-5 sm:grid-cols-2">
            {gallery.map((item) => (
              <figure key={item.caption}>
                <img src={item.image} alt={item.alt} loading="lazy" className={`${item.className} w-full object-cover shadow-lg shadow-ink/10`} />
                <figcaption className="mt-3 text-xs text-ink/50">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12 divide-y divide-line border-y border-line">
            {principles.map((item, index) => (
              <div key={item.title} className="grid gap-2 py-6 sm:grid-cols-[64px_1fr_1.4fr] sm:gap-6">
                <span className="text-sm font-bold text-accent">0{index + 1}</span>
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
