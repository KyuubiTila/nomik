import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <article className="group">
      <Link to={project.link} className="block overflow-hidden rounded-[1.25rem]">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      {project.caption && (
        <p className="mt-3 text-xs text-ink/50">{project.caption}</p>
      )}
      <div className="mt-6 flex gap-6">
        <span className="text-sm font-bold text-accent">{project.id}</span>
        <div>
          <h3 className="display text-2xl">
            <Link to={project.link} className="hover:text-brand">{project.title}</Link>
          </h3>
          <p className="mt-2 max-w-xl leading-7 text-ink/70">{project.summary}</p>
          <Link to={project.link} className="mt-4 inline-block border-b-2 border-accent pb-1 text-sm font-semibold text-accent-dark hover:text-brand">
            View this work
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
