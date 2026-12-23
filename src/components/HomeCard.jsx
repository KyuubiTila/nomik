import { Link } from "react-router-dom";
import heroImage from "../assets/images/duplex-exterior-behance.webp";
import { stats } from "../data/site";

function HomeCard() {
  return (
    <section id="home" className="bg-brand-soft/50 pt-[72px]">
      <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <p className="eyebrow">Nomik Ltd, RC 1855145, Awoyaya, Lagos</p>
          <h1 className="display mt-6 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            We design, build and manage the project, under one accountable team.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-ink/70">
            Nomik Ltd is a Lagos based design and build, contracting and
            consulting firm. We deliver architectural design, building
            construction, interior fit out and project management across
            Lagos and Ogun State.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">Discuss your project</Link>
            <Link to="/projects" className="btn-outline">See our work</Link>
            <a href="/NOMIK-LTD-BROCHURE.pdf" className="btn-outline">Company brochure</a>
          </div>
        </div>
        <figure className="lg:col-span-6">
          <img
            src={heroImage}
            alt="3D design view of a modern duplex exterior with glass balcony, designed by Nomik Ltd"
            className="aspect-[4/3] w-full object-cover"
            fetchPriority="high"
          />
          <figcaption className="mt-3 text-xs text-ink/50">
            Design view, 3 bedroom duplex with BQ, from our Behance portfolio.
          </figcaption>
        </figure>
      </div>

      <div className="bg-ink text-white">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => (
            <div key={stat.label} className="border-white/15 px-2 py-8 odd:border-r lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <dt className="order-2 mt-2 block text-sm leading-6 text-white/70">{stat.label}</dt>
              <dd className="display text-3xl text-accent-light sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default HomeCard;
