import { Link } from "react-router-dom";
import services from "../data/services";

function Services() {
  return (
    <section id="services" className="border-t border-line bg-accent-soft/60 py-20 lg:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Services</p>
            <h2 className="display mt-5 max-w-2xl text-4xl leading-tight sm:text-5xl">
              What we can take off your desk.
            </h2>
          </div>
          <p className="max-w-md leading-7 text-ink/70">
            Engage one service or the full package. Every engagement starts
            with a defined scope and a price you can review.
          </p>
        </div>

        <div className="mt-14 grid border-t border-line md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article key={service.title} className="border-b border-line py-9 md:px-8 md:first:pl-0 lg:[&:nth-child(3n+1)]:pl-0">
              <p className="text-sm font-bold text-accent">0{index + 1}</p>
              <h3 className="display mt-4 text-2xl">{service.title}</h3>
              <p className="mt-3 leading-7 text-ink/70">{service.text}</p>
              <ul className="mt-5 space-y-2 text-sm text-ink/80">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[9px] h-[3px] w-4 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <Link to="/contact" className="btn-primary mt-12">Request a scope and price</Link>
      </div>
    </section>
  );
}

export default Services;
