import { Link } from "react-router-dom";
import { site } from "../data/site";

function HomeContactCard() {
  return (
    <section id="contact" className="bg-ink py-20 text-white lg:py-24" style={{ backgroundImage: "linear-gradient(120deg, #14202e 55%, #155a96)" }}>
      <div className="wrap grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-light">Start a project</p>
          <h2 className="display mt-5 text-4xl leading-tight sm:text-5xl">
            Send us the brief. We will price a defined scope.
          </h2>
          <p className="mt-5 max-w-lg leading-8 text-white/70">
            A new build, a fit out, a renovation, or supervision on works
            already under way. Tell us the location, the scope and your
            timeline, and we will respond with next steps.
          </p>
        </div>
        <div className="lg:justify-self-end">
          <address className="space-y-2 text-sm not-italic leading-7 text-white/80">
            <p>{site.address}</p>
            <p><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></p>
            <p><a href={`mailto:${site.email}`} className="break-all hover:text-white">{site.email}</a></p>
          </address>
          <Link to="/contact" className="btn-light mt-7">Send a project enquiry</Link>
        </div>
      </div>
    </section>
  );
}

export default HomeContactCard;
