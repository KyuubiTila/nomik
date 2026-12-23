import { Link, useParams } from "react-router-dom";
import { FaLinkedinIn, FaEnvelope, FaLink, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import team from "../data/teams";
import { site } from "../data/site";

const contactOptions = [
  { key: "linkedin", icon: FaLinkedinIn, label: "LinkedIn" },
  { key: "email", icon: FaEnvelope, label: "Contact" },
  { key: "website", icon: FaLink, label: "Portfolio" },
];

function TeamMember() {
  const { slug } = useParams();
  const member = team.find((person) => person.slug === slug);

  if (!member) {
    return (
      <main className="wrap pb-24 pt-44">
        <p className="eyebrow">Page not found</p>
        <h1 className="display mt-5 text-5xl">That team member does not exist.</h1>
        <p className="mt-5 max-w-lg leading-7 text-ink/70">
          The link may be old, or the page may have moved.
        </p>
        <Link to="/meet-us" className="btn-primary mt-8">Meet the team</Link>
      </main>
    );
  }

  const others = team.filter((person) => person.slug !== slug);

  return (
    <main className="pb-24 pt-36 lg:pb-32">
      <div className="wrap">
        <Link
          to="/meet-us"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-dark transition-colors hover:text-accent-dark"
        >
          <FaArrowLeft aria-hidden="true" /> Back to the team
        </Link>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
          <figure className="lg:col-span-5">
            <img
              src={member.image}
              alt={`Portrait of ${member.name}, ${member.role} at Nomik Ltd`}
              className="aspect-[4/5] w-full object-cover object-top shadow-lg"
            />
            <figcaption className="mt-3 text-xs text-ink/50">
              {member.name}, {member.role}, Nomik Ltd.
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <p className="eyebrow">{member.focus}</p>
            <h1 className="display mt-5 text-5xl leading-tight sm:text-6xl">{member.name}</h1>
            <p className="mt-3 text-lg font-semibold text-accent-dark">{member.role}</p>
            <p className="mt-1 text-ink/55">{member.qualification}</p>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-ink/75">{member.bio}</p>
            <p className="mt-4 max-w-2xl leading-7 text-ink/70">{member.description}</p>

            <h2 className="display mt-12 text-3xl">What {member.name.split(" ").slice(-1)} handles</h2>
            <ul className="mt-6 max-w-2xl divide-y divide-line border-y border-line">
              {member.responsibilities.map((item) => (
                <li key={item} className="flex gap-4 py-4 leading-7 text-ink/80">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            {member.contacts && (
              <div className="mt-8 flex gap-2">
                {contactOptions.map((contact) => {
                  const url = member.contacts[contact.key];
                  if (!url) return null;
                  const Icon = contact.icon;
                  return (
                    <a
                      key={contact.key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${contact.label}, ${member.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink/70 transition-colors hover:border-accent hover:bg-accent hover:text-white"
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            )}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-brand px-8 py-10 text-white">
              <div>
                <h2 className="display text-3xl">Discuss your project with our team.</h2>
                <p className="mt-2 text-white/80">
                  Write to {site.email} and we will route your brief to the right person.
                </p>
              </div>
              <a href={`mailto:${site.email}`} className="btn-light">
                Email Nomik Ltd
              </a>
            </div>
          </div>
        </div>

        <section className="mt-24">
          <p className="eyebrow">The rest of the team</p>
          <h2 className="display mt-4 text-4xl">Meet the other leads.</h2>
          <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((person) => (
              <Link
                key={person.slug}
                to={`/meet-us/${person.slug}`}
                className="group block rounded-3xl focus-visible:outline-none"
                aria-label={`View profile, ${person.name}, ${person.role}`}
              >
                <img
                  src={person.image}
                  alt={`Portrait of ${person.name}, ${person.role} at Nomik Ltd`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <h3 className="display mt-5 text-xl group-hover:text-brand-dark">{person.name}</h3>
                <p className="mt-1 text-sm font-semibold text-accent-dark">{person.role}</p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-dark">
                  View profile <FaArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default TeamMember;
