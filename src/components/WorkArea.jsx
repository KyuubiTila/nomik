import { Link } from "react-router-dom";

// NEEDS-INFO: each work area page should gain named projects here, with
// location, year, scope, value band and real site photographs, once
// Ayotunde supplies them and confirms what may be published.
function WorkArea({ eyebrow, title, intro, image, alt, caption, gallery = [], includes, process }) {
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

        {gallery.length > 0 && (
          <section className="mt-16">
            <p className="eyebrow">From design to delivery</p>
            <h2 className="display mt-4 text-4xl">The work, stage by stage.</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item, index) => (
                <figure key={item.caption + index}>
                  <div className="relative">
                    <img src={item.image} alt={item.alt} loading="lazy" className="aspect-[4/3] w-full object-cover shadow-sm" />
                    {item.stage && (
                      <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                        {index + 1}. {item.stage}
                      </span>
                    )}
                  </div>
                  <figcaption className="mt-3 text-sm leading-6 text-ink/60">{item.caption}</figcaption>
                </figure>
              ))}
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
                  <span className="font-bold text-accent">0{index + 1}</span>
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
          <Link to="/contact" className="btn-primary">Discuss your project</Link>
        </div>
      </div>
    </main>
  );
}

export default WorkArea;
