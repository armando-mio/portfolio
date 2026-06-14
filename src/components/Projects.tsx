import AnimatedList from './AnimatedList'
import projectsData from '../config/projects.json'

interface Project {
  title: string;
  description: string;
  tech: string[];
  status: string;
  url?: string;
}

const projects = projectsData as Project[];

export default function Projects() {

  // Custom project item renderer
  const renderProjectItem = (item: string, index: number) => {
    const project = projects[index];
    if (!project) return item;

    return (
      <div className="flex flex-col text-left h-full justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-zinc-900 text-sm sm:text-base">{project.title}</span>
            {project.url && (
              <a
                id={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-zinc-900 transition-colors"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open ${project.title} repository in a new tab`}
                title={`Open ${project.title} in new tab`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
            {project.status === 'Archived' && (
              <span className="px-1.5 py-0.5 bg-amber-50 border border-amber-200 text-[10px] text-amber-700 font-medium rounded-md">
                Archived
              </span>
            )}
          </div>
          {project.description && (
            <p className="text-xs sm:text-sm text-zinc-600 mt-1.5 leading-relaxed font-light">{project.description}</p>
          )}
        </div>
        {project.tech && project.tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3" aria-label="Technologies used">
            {project.tech.map((tech) => (
              <span key={tech} className="px-2 py-0.5 bg-zinc-50 border border-zinc-200 text-[10px] sm:text-xs text-zinc-500 rounded-md font-medium">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="w-full px-6 lg:px-8 py-8 lg:py-12" aria-labelledby="projects-heading">
      <div className="max-w-4xl w-full mx-auto flex flex-col">
        {/* Section header */}
        <div className="mb-6 lg:mb-8">
          <h2 id="projects-heading" className="text-xl md:text-2xl lg:text-3xl font-semibold text-zinc-900 mb-4 tracking-tight flex-shrink-0">
            GitHub Projects
          </h2>
        </div>
        <div className="w-full">
          <AnimatedList
            items={projects.map(p => p.title) as string[]}
            onItemSelect={(_item: string, index: number) => {
              const project = projects[index];
              if (project?.url) {
                window.open(project.url, '_blank');
              }
            }}
            showGradients={false}
            enableArrowNavigation={true}
            displayScrollbar={false}
            isScrollable={false}
            className="w-full"
            renderItem={renderProjectItem}
            aria-label="List of GitHub projects"
          />
        </div>
      </div>
    </section>
  );
}
