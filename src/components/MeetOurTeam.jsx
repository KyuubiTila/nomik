import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import team from "../data/teams";

function MeetOurTeam() {
  return (
    <main className="pb-24 pt-36 lg:pb-32">
      <div className="wrap">
        <p className="eyebrow">Our team</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <h1 className="display max-w-2xl text-5xl leading-tight sm:text-6xl">
            The people accountable for your project.
          </h1>
          <p className="max-w-md leading-7 text-ink/70">
            Design, engineering, cost and operations leads who work as one
            team across our Lagos and Ogun State projects. Select a person
            to see their full profile.
          </p>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <Link
              key={member.slug}
              to={`/meet-us/${member.slug}`}
              className="group block rounded-3xl focus-visible:outline-none"
              aria-label={`View profile, ${member.name}, ${member.role}`}
            >
              <img
                src={member.image}
                alt={`Portrait of ${member.name}, ${member.role} at Nomik Ltd`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top shadow-sm transition duration-300 group-hover:scale-[1.02] group-hover:shadow-lg"
              />
              <h2 className="display mt-5 text-xl group-hover:text-brand-dark">{member.name}</h2>
              <p className="mt-1 text-sm font-semibold text-accent-dark">{member.role}</p>
              <p className="mt-1 text-sm text-ink/55">{member.qualification}</p>
              <p className="mt-3 text-sm leading-6 text-ink/70">{member.description}</p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-dark">
                View profile
                <FaArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export default MeetOurTeam;
