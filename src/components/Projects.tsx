import { useState, useEffect } from 'react';
import AnimatedList from './AnimatedList'

interface Project {
  title: string;
  description: string;
  tech: string[];
  status: string;
  url?: string;
}

interface RepoConfig {
  repo: string;
  customDescription?: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Manual JSON array of repos in "owner/repo" format
  const repos: RepoConfig[] = [
    { 
      repo: "Byte-Your-Dreams/Vimar-GENIALE",
      customDescription: "An AI assistant that supports Vimar S.p.A. technicians through a chatbot, providing answers to their questions about device information by pulling data directly from the company's official website."
    },
    { repo: "armando-mio/BRUHT_PoC" },
    { 
      repo: "AiREdward/GameStart",
      customDescription: 'Concept website for a game store "GameStart", focused on accessibility and compliance with WCAG 2.2 AA standards. Built with native HTML, CSS, JavaScript, and PHP.'
    },
    { 
      repo: "AiREdward/LinkinPark",
      customDescription: 'Concept website for the band "Linkin Park", focused on accessibility and compliance with WCAG 2.2 AA standards. Built with native HTML, CSS, JavaScript, and PHP.'
    },
    { repo: "armando-mio/ClimateHub" },
    { repo: "armando-mio/GAMEBOX_DB" },
    { 
      repo: "AiREdward/SuperLeague_DB", 
      customDescription: "A comprehensive SQL database system designed to manage a European football super league featuring 25 elite clubs from across Europe's top divisions."
    },
    { repo: "armando-mio/Omegle_BlackList" },
    { repo: "armando-mio/Perfect-Mashup" },
    { repo: "armando-mio/BrAIn_Betting" },
    { repo: "armando-mio/Fifa_Sniperbot_NodeJS" }
  ];

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Get GitHub token from environment variables
        const token = import.meta.env.VITE_GITHUB_TOKEN;
        
        const headers: HeadersInit = {
          'Accept': 'application/vnd.github.v3+json',
        };
        
        // Only add authorization header if token exists
        if (token) {
          headers['Authorization'] = `token ${token}`;
        }

        const projectData = await Promise.all(
          repos.map(async (repoConfig) => {
            try {
              const repoResponse = await fetch(`https://api.github.com/repos/${repoConfig.repo}`, {
                headers
              });
              
              if (!repoResponse.ok) {
                throw new Error(`Failed to fetch ${repoConfig.repo}: ${repoResponse.status}`);
              }
              
              const repoData = await repoResponse.json();

              const langsResponse = await fetch(`https://api.github.com/repos/${repoConfig.repo}/languages`, {
                headers
              });
              
              let langs = {};
              if (langsResponse.ok) {
                langs = await langsResponse.json();
              }

              return {
                title: repoData.name || 'Unknown',
                description: repoConfig.customDescription || repoData.description || 'No description',
                tech: Object.keys(langs),
                status: repoData.archived ? 'Archived' : 'Active',
                url: repoData.html_url,
              };
            } catch (err) {
              console.error(`Error fetching ${repoConfig.repo}:`, err);
              return {
                title: repoConfig.repo.split('/')[1] || 'Unknown',
                description: repoConfig.customDescription || 'Failed to load repository data',
                tech: [],
                status: 'Unknown',
              };
            }
          })
        );

        setProjects(projectData);
      } catch (err) {
        setError('Failed to load projects');
        console.error('Error fetching repos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  if (loading) {
    return (
      <section className="h-full bg-transparent flex items-center justify-center px-8 py-12" aria-labelledby="projects-heading">
        <div className="text-center" aria-live="polite">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4" role="status" aria-label="Loading projects"></div>
          <p className="text-gray-300">Loading projects...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="h-full bg-transparent flex items-center justify-center px-8 py-12" aria-labelledby="projects-heading">
        <div className="text-center" aria-live="assertive">
          <p className="text-red-400 mb-4">{error}</p>
          <p className="text-gray-400 text-sm">Check console for details</p>
        </div>
      </section>
    );
  }

  // Custom project item renderer
  const renderProjectItem = (item: string, index: number) => {
    const project = projects[index];
    if (!project) return item;

    return (
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="font-medium">{project.title}</span>
          {project.url && (
            <a 
              id={project.title}
              href={project.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open ${project.title} repository in a new tab`}
              title={`Open ${project.title} in new tab`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>
        {project.description && (
          <p className="text-sm text-gray-400 mt-1">{project.description}</p>
        )}
        {project.tech && project.tech.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2" aria-label="Technologies used">
            {project.tech.map((tech) => (
              <span key={tech} className="px-2 py-1 bg-gray-800 text-xs text-gray-300 rounded">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="h-full flex flex-col justify-center px-6 lg:px-8 py-4 lg:py-6 overflow-y-auto lg:overflow-hidden" aria-labelledby="projects-heading">
      <div className="max-w-4xl w-full mx-auto h-full flex flex-col">
        <h2 id="projects-heading" className="text-xl md:text-2xl lg:text-3xl font-medium text-white mb-4 lg:mb-6 tracking-tight text-center flex-shrink-0">
          GitHub Projects
        </h2>
        <div className="flex-1 flex justify-center items-center min-h-0">
          <AnimatedList
            items={repos.map(r => r.repo) as string[]}
            onItemSelect={(_item: string, index: number) => {
              const project = projects[index];
              if (project?.url) {
                window.open(project.url, '_blank');
              }
            }}
            showGradients={false}
            enableArrowNavigation={true}
            displayScrollbar={true}
            className="mx-auto w-full max-w-full sm:max-w-[500px]"
            renderItem={renderProjectItem}
            aria-label="List of GitHub projects"
          />
        </div>
      </div>
    </section>
  );
}
