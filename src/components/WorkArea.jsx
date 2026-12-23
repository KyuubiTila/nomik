import { useState } from "react";
import { Link } from "react-router-dom";

// Pictures are grouped by type first, Design, On site, Interior or
// Finishing, and inside each type by named project. Clicking a type
// shows only that type. Clicking a project shows its pictures.
function WorkArea({ eyebrow, title, intro, image, alt, caption, categories = [], includes, process }) {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id);
  const [openProject, setOpenProject] = useState(categories[0]?.projects[0]?.name);
  const category = categories.find((item) => item.id === activeCategory) || categories[0];

  const chooseCategory = (item) => {
    setActiveCategory(item.id);
    setOpenProject(item.projects[0]?.name);
  };

  return (
    <main className="pb-24 pt-36 lg:pb-32">
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-5 max-w-3xl text-5xl leading-tight sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">{intro}</p>

        <figure className="mt-14">
          <img src={image} alt={alt} className="aspect-[16/8] w-full object-cover" />
          {caption && <figcaption className="mt-3 text-xs text-ink/50">{caption}</figcaption>}
        </figure>

        {categories.length > 0 && (
          <section className="mt-16">
            <p className="eyebrow">Project pictures</p>
            <h2 className="display mt-4 text-4xl">Pick a type, then a project.</h2>
            <p className="mt-3 max-w-2xl leading-7 text-ink/65">
              Design pictures sit under Design. Site photographs sit under On site. They are never mixed.
            </p>

            <div className="mt-8 flex flex-wrap gap-3" role="tablist" aria-label="Picture types">
              {categories.map((item) => {
                const count = item.projects.reduce((sum, project) => sum + project.images.length, 0);
                const active = item.id === category.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => chooseCategory(item)}
                    className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-brand text-white"
                        : "border border-line bg-white text-ink hover:border-brand hover:text-brand-dark"
                    }`}
                  >
                    {item.label}
                    <span className={active ? "text-white/75" : "text-ink/45"}>{count} pictures</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-10 space-y-4">
              {category.projects.map((project) => {
                const open = openProject === project.name;
                return (
                  <div key={project.name} className="rounded-3xl border border-line bg-white">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenProject(open ? null : project.name)}
                      className="flex w-full items-center gap-5 px-5 py-4 text-left sm:px-7"
                    >
                      <img
                        src={project.images[0].image}
                        alt=""
                        loading="lazy"
                        className="hidden h-16 w-24 shrink-0 object-cover sm:block"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="display block text-2xl">{project.name}</span>
                        {project.note && (
                          <span className="mt-1 block text-sm leading-6 text-ink/60">{project.note}</span>
                        )}
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-brand-dark">
                        {project.images.length} {project.images.length === 1 ? "picture" : "pictures"}
                        <span aria-hidden="true" className="ml-2">{open ? "−" : "+"}</span>
                      </span>
                    </button>
                    {open && (
                      <div className="grid gap-8 border-t border-line px-5 py-7 sm:grid-cols-2 sm:px-7 lg:grid-cols-3">
                        {project.images.map((item) => (
                          <figure key={item.caption}>
                            <img
                              src={item.image}
                              alt={item.alt}
                              loading="lazy"
                              className="aspect-[4/3] w-full object-cover shadow-sm"
                            />
                            <figcaption className="mt-3 text-sm leading-6 text-ink/60">{item.caption}</figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <div className="mt-16 grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="display text-3xl">What is included</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {includes.map((item) => (
                <li key={item} className="py-4 leading-7 text-ink/80">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-3xl">How we work</h2>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {process.map((item, index) => (
                <li key={item} className="flex gap-6 py-4 leading-7 text-ink/80">
                  <span className="font-bold text-brand">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-brand px-8 py-10 text-white">
          <div>
            <h2 className="display text-3xl">Have a scope in mind?</h2>
            <p className="mt-2 text-white/80">Send the drawings or a short brief, and we will price a defined package.</p>
          </div>
          <Link to="/contact" className="btn-light">Discuss your project</Link>
        </div>
      </div>
    </main>
  );
}

export default WorkArea;
