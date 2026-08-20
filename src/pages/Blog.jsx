import { useState } from "react";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaUserAlt,
  FaSearch,
  FaTimes,
} from "react-icons/fa";
import blogs from "../data/blog";
import heroImage from "../assets/images/nomik-logo.png";

function Blog() {
  const [search, setSearch] = useState("");
  const [expandedArticle, setExpandedArticle] = useState(null);

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.category.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Hero */}
        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-blue-500">
            Our Blog
          </p>

          <h1 className="mt-5 text-5xl font-bold md:text-6xl">
            Insights, Ideas & Industry Updates
          </h1>

          <div className="mx-auto mt-5 h-1 w-24 rounded bg-blue-500"></div>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
            Practical insights and perspectives on construction, architecture,
            project management, interior design, and real estate.
          </p>

          {/* Search */}
          <div className="relative mx-auto mt-12 max-w-xl">
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-gray-300 py-4 pl-12 pr-6 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Featured Article */}
        <div className="mt-24 overflow-hidden rounded-[32px] bg-white shadow-xl lg:grid lg:grid-cols-2">
          <div className="h-[420px] lg:h-full">
            <img
              src={heroImage}
              alt="Building Sustainable Spaces"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-10 md:p-12">
            <span className="w-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              Featured Article
            </span>

            <h2 className="mt-6 text-4xl font-bold">
              Building Sustainable Spaces for Tomorrow
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Sustainability is changing the way buildings are designed,
              constructed, and operated. Explore how responsible material
              selection, efficient systems, and thoughtful design can create
              buildings that provide long-term value.
            </p>

            <button
              onClick={() =>
                setExpandedArticle(
                  expandedArticle === "featured" ? null : "featured",
                )
              }
              className="mt-8 flex w-fit items-center gap-3 rounded-xl bg-blue-500 px-7 py-4 font-semibold text-white transition hover:bg-blue-600"
            >
              {expandedArticle === "featured"
                ? "Close Article"
                : "Read Article"}

              {expandedArticle === "featured" ? <FaTimes /> : <FaArrowRight />}
            </button>
          </div>
        </div>

        {/* Featured Full Article */}
        {expandedArticle === "featured" && (
          <div className="rounded-b-[32px] bg-white px-10 pb-12 shadow-xl md:px-16">
            <div className="mx-auto max-w-4xl border-t border-gray-100 pt-10">
              <h3 className="text-3xl font-bold">
                Building Sustainable Spaces for Tomorrow
              </h3>

              <div className="mt-8 space-y-6 text-lg leading-8 text-gray-700">
                <p>
                  Sustainable construction is becoming increasingly important as
                  property owners and developers look for ways to improve
                  efficiency and reduce long-term operating costs.
                </p>

                <p>
                  Sustainable buildings begin with thoughtful design.
                  Orientation, natural ventilation, daylighting, shading, and
                  efficient spatial planning can reduce the dependence on
                  mechanical systems while improving occupant comfort.
                </p>

                <p>
                  Material selection is equally important. Choosing durable
                  materials, reducing unnecessary waste, and considering the
                  lifecycle of building components can contribute to more
                  responsible construction.
                </p>

                <p>
                  Technology also has an important role to play. Building
                  Information Modelling, energy analysis, smart building
                  systems, and digital project management can help teams make
                  better decisions throughout the project lifecycle.
                </p>

                <p>
                  At Nomik Ltd, we believe sustainable construction should be
                  practical and commercially responsible. The objective is to
                  create buildings that perform well, remain durable, and
                  provide meaningful value for their owners and users.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Latest Articles */}
        <div className="mt-24">
          <div className="mb-14">
            <h2 className="text-4xl font-bold">Latest Articles</h2>

            <p className="mt-3 text-gray-500">
              Explore insights from our construction and real estate
              professionals.
            </p>
          </div>

          <div className="space-y-10">
            {filteredBlogs.map((blog, index) => {
              const isExpanded = expandedArticle === index;

              return (
                <article
                  key={index}
                  className="overflow-hidden rounded-[32px] bg-white shadow-lg transition duration-500 hover:shadow-2xl"
                >
                  {/* Horizontal Article */}
                  <div className="lg:grid lg:grid-cols-2">
                    {/* Image */}
                    <div className="h-[320px] lg:h-[420px]">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Summary */}
                    <div className="flex flex-col justify-center p-8 md:p-12">
                      <span className="w-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
                        {blog.category}
                      </span>

                      <h3 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
                        {blog.title}
                      </h3>

                      <div className="mt-5 flex flex-wrap gap-5 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <FaCalendarAlt />
                          {blog.date}
                        </div>

                        <div className="flex items-center gap-2">
                          <FaUserAlt />
                          {blog.author}
                        </div>
                      </div>

                      {/* Short Description */}
                      <p className="mt-6 text-lg leading-8 text-gray-600">
                        {blog.excerpt}
                      </p>

                      <button
                        onClick={() =>
                          setExpandedArticle(isExpanded ? null : index)
                        }
                        className="mt-8 flex w-fit items-center gap-3 rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-600"
                      >
                        {isExpanded ? "Close Article" : "Read More"}

                        {isExpanded ? <FaTimes /> : <FaArrowRight />}
                      </button>
                    </div>
                  </div>

                  {/* Full Article - Same Page */}
                  {isExpanded && (
                    <div className="border-t border-gray-100 bg-gray-50 px-8 py-12 md:px-16">
                      <div className="mx-auto max-w-4xl">
                        <div className="mb-8">
                          <p className="font-semibold uppercase tracking-wider text-blue-500">
                            {blog.category}
                          </p>

                          <h4 className="mt-3 text-3xl font-bold">
                            {blog.title}
                          </h4>
                        </div>

                        <div className="space-y-6 text-lg leading-8 text-gray-700">
                          {blog.content.map((paragraph, paragraphIndex) => (
                            <p key={paragraphIndex}>{paragraph}</p>
                          ))}
                        </div>

                        <button
                          onClick={() => setExpandedArticle(null)}
                          className="mt-10 flex items-center gap-3 font-semibold text-blue-500 transition hover:gap-5"
                        >
                          Close Article
                          <FaTimes />
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* No Search Results */}
        {filteredBlogs.length === 0 && (
          <div className="mt-10 rounded-3xl bg-white px-6 py-16 text-center shadow-lg">
            <h3 className="text-2xl font-bold">No articles found</h3>

            <p className="mt-3 text-gray-500">
              Try searching for another topic or category.
            </p>
          </div>
        )}

        {/* Newsletter */}
        <div className="mt-28 rounded-[32px] bg-blue-600 px-10 py-16 text-center text-white">
          <h2 className="text-4xl font-bold">Stay Ahead of the Industry</h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
            Subscribe for practical insights on construction, architecture,
            project management, interior design, and real estate.
          </p>

          <div className="mx-auto mt-10 flex max-w-xl flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-xl px-5 py-4 text-gray-800 outline-none"
            />

            <button className="rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-gray-100">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Blog;
