import { FaLinkedinIn, FaEnvelope, FaAward, FaLink } from "react-icons/fa";

import team from "../data/teams";

const contactOptions = [
  {
    key: "linkedin",
    icon: FaLinkedinIn,
    label: "LinkedIn",
    external: true,
  },
  {
    key: "email",
    icon: FaEnvelope,
    label: "Email",
    external: false,
  },
  {
    key: "website",
    icon: FaLink,
    label: "Website",
    external: true,
  },
];

function MeetOurTeam() {
  return (
    <section className="min-h-screen bg-gray-50 pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-20 text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-blue-500">
            Our Team
          </p>

          <h1 className="mt-4 text-5xl font-bold">Meet Our Experts</h1>

          <div className="mx-auto mt-4 h-1 w-20 rounded bg-blue-500"></div>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
            Our success is driven by an experienced team of architects,
            engineers, project managers and construction professionals committed
            to delivering exceptional projects.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div
              key={member.name}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="flex h-80 w-full items-center justify-center overflow-hidden bg-gray-100 p-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-8">
                <h2 className="text-2xl font-bold">{member.name}</h2>

                <p className="mt-2 font-semibold text-blue-500">
                  {member.role}
                </p>

                <div className="mt-5 flex items-center gap-2 rounded-xl bg-blue-50 p-3">
                  <FaAward className="text-blue-500" />

                  <span className="text-sm font-medium">
                    {member.qualification}
                  </span>
                </div>

                <p className="mt-6 leading-7 text-gray-600">
                  {member.description}
                </p>

                {/* Contact section */}
                {member.contacts && (
                  <div className="mt-auto flex gap-4 pt-8">
                    {contactOptions.map((contact) => {
                      const url = member.contacts[contact.key];

                      if (!url) return null;

                      const Icon = contact.icon;

                      return (
                        <a
                          key={contact.key}
                          href={url}
                          target={contact.external ? "_blank" : undefined}
                          rel={
                            contact.external ? "noopener noreferrer" : undefined
                          }
                          aria-label={`${contact.label} - ${member.name}`}
                          className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600 transition hover:bg-blue-500 hover:text-white"
                        >
                          <Icon />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MeetOurTeam;
