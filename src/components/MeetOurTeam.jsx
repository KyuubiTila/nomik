import { FaLinkedinIn, FaEnvelope, FaLink } from "react-icons/fa";
import team from "../data/teams";

const contactOptions = [
  { key: "linkedin", icon: FaLinkedinIn, label: "LinkedIn" },
  { key: "email", icon: FaEnvelope, label: "Contact" },
  { key: "website", icon: FaLink, label: "Portfolio" },
];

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
            team across our Lagos and Ogun State projects.
          </p>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <article key={member.name}>
              <img
                src={member.image}
                alt={`Portrait of ${member.name}, ${member.role} at Nomik Ltd`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <h2 className="display mt-5 text-xl">{member.name}</h2>
              <p className="mt-1 text-sm font-semibold text-accent-dark">{member.role}</p>
              <p className="mt-1 text-sm text-ink/55">{member.qualification}</p>
              <p className="mt-3 text-sm leading-6 text-ink/70">{member.description}</p>
              {member.contacts && (
                <div className="mt-4 flex gap-2">
                  {contactOptions.map((contact) => {
                    const url = member.contacts[contact.key];
                    if (!url) return null;
                    const Icon = contact.icon;
                    return (
                      <a key={contact.key} href={url} target="_blank" rel="noopener noreferrer"
                        aria-label={`${contact.label}, ${member.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink/70 transition-colors hover:border-accent hover:bg-accent hover:text-white">
                        <Icon />
                      </a>
                    );
                  })}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default MeetOurTeam;
