import { useState } from "react";
import blogs from "../data/blog";

function Blog() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);
  const filtered = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.category.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="pb-24 pt-36 lg:pb-32">
      <div className="wrap">
        <p className="eyebrow">Insights</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-8">
          <h1 className="display max-w-2xl text-5xl leading-tight sm:text-6xl">
            Notes on building well in Nigeria.
          </h1>
          <div className="w-full max-w-sm">
            <label htmlFor="article-search" className="text-sm font-medium">Search articles</label>
            <input
              id="article-search"
              type="search"
              placeholder="Cost, planning, interiors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mt-2 w-full rounded-full border border-line px-5 py-3 outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="mt-16 border-t border-line">
          {filtered.map((blog, index) => {
            const isOpen = expanded === index;
            return (
              <article key={blog.title} className="border-b border-line py-10">
                <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
                  <div className="text-sm text-ink/55">
                    <p className="font-semibold uppercase tracking-[0.16em] text-accent-dark">{blog.category}</p>
                    <p className="mt-2">{blog.date}</p>
                    <p>{blog.author}</p>
                    {blog.readTime && <p className="mt-1">{blog.readTime}</p>}
                  </div>
                  <div>
                    <h2 className="display text-3xl leading-tight">{blog.title}</h2>
                    <p className="mt-3 max-w-3xl leading-7 text-ink/70">{blog.excerpt}</p>
                    {blog.image && (
                      <img src={blog.image} alt={blog.imageAlt || ""} loading="lazy" className="mt-6 aspect-[16/7] w-full max-w-3xl object-cover" />
                    )}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded(isOpen ? null : index)}
                      className="mt-5 border-b-2 border-accent pb-1 text-sm font-semibold text-accent-dark hover:text-brand"
                    >
                      {isOpen ? "Close article" : "Read article"}
                    </button>
                    {isOpen && (
                      <div className="mt-8 max-w-3xl space-y-5 leading-8 text-ink/80">
                        {blog.content.map((paragraph) => (
                          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-16 text-ink/60">No articles match that search. Try another topic.</p>
          )}
        </div>
      </div>
    </main>
  );
}

export default Blog;
