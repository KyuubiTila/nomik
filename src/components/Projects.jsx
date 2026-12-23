import ProjectCard from "./ProjectCard";
import projects from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="pb-24 pt-36 lg:pb-32">
      <div className="wrap">
        <p className="eyebrow">Projects and work areas</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <h1 className="display max-w-2xl text-5xl leading-tight sm:text-6xl">
            Selected work, by service.
          </h1>
          <p className="max-w-md leading-7 text-ink/70">
            A view of the design and delivery work we take on across Lagos
            and Ogun State. Ask us for the company profile and portfolio for
            project references relevant to your scope.
          </p>
        </div>
        <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
