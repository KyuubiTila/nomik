import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import khalifa from "../assets/images/project-khalifa-design-instagram.jpg";
import lifestyle from "../assets/images/hospitality-lifestyle-center-seating-design-instagram.jpg";
import loft from "../assets/images/loft-bedroom-behance.jpg";
import apartmentLiving from "../assets/images/apartment-living-behance.jpg";
import alinco from "../assets/images/hospitality-alinco-bar-lounge-exterior-design-instagram.jpg";
import furnishedDuplex from "../assets/images/homes-furnished-duplex-exterior-design-instagram.jpg";
import lounge from "../assets/images/hospitality-lounge-interior-design-instagram.jpg";
import suiteSite from "../assets/images/site-suite-exterior-instagram.jpg";

const slides = [
  {
    image: khalifa,
    name: "Project Khalifa",
    label: "Design view",
    caption: "5 bedroom contemporary duplex.",
    alt: "Design view of Project Khalifa, a 5 bedroom contemporary duplex by Nomik Ltd",
    link: "/projects/real-estate-management",
  },
  {
    image: lifestyle,
    name: "The Lifestyle Center",
    label: "Design view",
    caption: "Outdoor seating under a pergola.",
    alt: "Design view of The Lifestyle Center outdoor seating with pergola and tables",
    link: "/projects/design-portfolio",
  },
  {
    image: loft,
    name: "Loft bedroom",
    label: "Design view",
    caption: "Interior design for a single loft bedroom.",
    alt: "Design view of a loft bedroom interior by Nomik Ltd",
    link: "/projects/interior-projects",
  },
  {
    image: apartmentLiving,
    name: "2 bedroom apartment",
    label: "Design view",
    caption: "Living room interior from our Behance portfolio.",
    alt: "Design view of a 2 bedroom apartment living room by Nomik Ltd",
    link: "/projects/interior-projects",
  },
  {
    image: alinco,
    name: "Project Alinco",
    label: "Design view",
    caption: "Bar and lounge exterior visualisation.",
    alt: "Exterior visualisation of the Project Alinco bar and lounge building",
    link: "/projects/design-portfolio",
  },
  {
    image: furnishedDuplex,
    name: "Furnished duplex",
    label: "Design view",
    caption: "Four bedroom furnished duplex exterior.",
    alt: "Design view of a four bedroom furnished duplex exterior with carport",
    link: "/projects/real-estate-management",
  },
  {
    image: lounge,
    name: "Lounge interior",
    label: "Design view",
    caption: "Hospitality lounge interior design.",
    alt: "Design view of a hospitality lounge interior by Nomik Ltd",
    link: "/projects/design-portfolio",
  },
  {
    image: suiteSite,
    name: "Suite apartment",
    label: "On site",
    caption: "Exterior blockwork during construction, from our Instagram.",
    alt: "Exterior blockwork of a suite apartment under construction by Nomik Ltd",
    link: "/projects/construction-management",
  },
];

function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const goTo = useCallback((next) => {
    setIndex(((next % slides.length) + slides.length) % slides.length);
  }, []);
  const previous = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, index]);

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  const onTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) > 48) {
      if (distance < 0) next();
      else previous();
    }
    touchStartX.current = null;
  };

  const slide = slides[index];

  return (
    <section aria-labelledby="selected-work-heading" className="bg-white py-16 lg:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Selected work</p>
            <h2 id="selected-work-heading" className="display mt-4 text-4xl leading-tight sm:text-5xl">
              Projects we are proud to show.
            </h2>
            <p className="mt-4 text-base leading-7 text-ink/70">
              Design views and real site photographs from Nomik projects, grouped by type on the projects page.
            </p>
          </div>
          <Link to="/projects" className="btn-primary">
            Explore projects
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Nomik selected projects"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative mt-10 overflow-hidden rounded-[1.25rem] bg-brand-soft shadow-sm"
        >
          <div
            className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((item, itemIndex) => (
              <figure
                key={item.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${itemIndex + 1} of ${slides.length}, ${item.name}`}
                aria-hidden={itemIndex !== index}
                className="relative w-full shrink-0"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading={itemIndex === 0 ? "eager" : "lazy"}
                  className="aspect-[4/3] w-full object-cover sm:aspect-[16/8]"
                />
              </figure>
            ))}
          </div>

          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-white/95 p-5 shadow-sm sm:inset-x-6 sm:bottom-6 sm:p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-dark">
                {slide.label}
              </p>
              <h3 className="display mt-1 text-2xl leading-tight sm:text-3xl">{slide.name}</h3>
              <p className="mt-1 text-sm leading-6 text-ink/70">{slide.caption}</p>
            </div>
            <Link
              to={slide.link}
              className="btn-outline shrink-0"
              aria-label={`Explore this project, ${slide.name}`}
            >
              Explore this project
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={previous}
            aria-label="Previous project"
            className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-xl font-semibold text-brand-dark shadow-sm transition-colors hover:bg-brand hover:text-white sm:left-6 sm:top-6"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-xl font-semibold text-brand-dark shadow-sm transition-colors hover:bg-brand hover:text-white sm:right-6 sm:top-6"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="mt-5 flex items-center justify-between gap-6">
          <div className="flex flex-1 gap-2" aria-label="Choose a project slide">
            {slides.map((item, itemIndex) => (
              <button
                key={item.name}
                type="button"
                aria-current={itemIndex === index ? "true" : undefined}
                aria-label={`Show ${item.name}`}
                onClick={() => goTo(itemIndex)}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  itemIndex === index ? "bg-brand" : "bg-line hover:bg-accent-light"
                }`}
              />
            ))}
          </div>
          <p className="shrink-0 text-sm font-medium text-ink/60" aria-hidden="true">
            {index + 1} / {slides.length}
          </p>
        </div>
      </div>
    </section>
  );
}

export default ProjectCarousel;
