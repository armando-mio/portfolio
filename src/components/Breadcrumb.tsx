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
    <nav className="bg-transparent border-b border-gray-800 py-4" role="navigation" aria-label="Breadcrumb navigation">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex justify-center gap-2 sm:gap-3" aria-label="Social links">
          {socialLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => handleClick(link.url)}
              className="flex-1 max-w-[140px] px-4 py-1.5 text-xs sm:text-sm font-light rounded-full transition-all duration-200 cursor-pointer bg-gray-800 border border-gray-700 text-gray-200 hover:bg-gray-700 hover:text-white hover:border-gray-500 hover:shadow-sm"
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
        </div>
      </div>
    </nav>
  );
}