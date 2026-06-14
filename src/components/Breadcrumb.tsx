export default function Breadcrumb() {
  // Define external URLs for each section
  const socialLinks = [
    {
      key: 'github',
      label: 'GitHub',
      url: 'https://github.com/armando-mio'
    },
    {
      key: 'linkedin',
      label: 'Linkedin',
      url: 'https://linkedin.com/in/armando-mio'
    },
    {
      key: 'email',
      label: 'Contact Me',
      url: 'mailto:mioarmando2000@gmail.com'
    },
  ];

  const handleClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <nav className="bg-transparent border-b border-zinc-200 py-4" role="navigation" aria-label="Breadcrumb navigation">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex justify-center gap-2 sm:gap-3" aria-label="Social links">
          {socialLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => handleClick(link.url)}
              className="flex-1 max-w-[140px] px-4 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 cursor-pointer bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-300 hover:shadow-sm"
              aria-label={`${link.label} (opens in new tab)`}
            >
              <span className="flex items-center justify-center">
                <span className="truncate">{link.label}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </span>
            </button>
          ))}
          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Armando_Mio_Resume.pdf"
            className="flex-1 max-w-[140px] px-4 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 cursor-pointer bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-300 hover:shadow-sm flex items-center justify-center"
            title="Download Armando Mio's Resume"
            aria-label="Download Armando Mio's Resume (PDF)"
          >
            <span className="flex items-center justify-center">
              <span className="truncate">Resume</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3 w-3 ml-1 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
}