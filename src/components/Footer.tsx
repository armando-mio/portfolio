export default function Footer() {
  // Define external URLs for each section
  const socialLinks = [
    {
      key: 'github',
      label: 'GitHub',
      url: 'https://github.com/armando-mio'
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/armando-mio'
    },
    {
      key: 'email',
      label: 'Email', 
      url: 'mailto:me@armandom.io'
    },
  ];

  const handleClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <footer className="bg-transparent border-t border-gray-800 py-6" role="contentinfo">
      <div className="max-w-[1200px] mx-auto px-6">
        <nav className="flex flex-wrap justify-center gap-3" aria-label="Social links">
          {socialLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => handleClick(link.url)}
              className="px-6 py-2 text-sm font-light rounded-full transition-all duration-200 cursor-pointer bg-gray-800 border border-gray-700 text-gray-200 hover:bg-gray-700 hover:text-white hover:border-gray-500 hover:shadow-sm"
              aria-label={`${link.label} (opens in new tab)`}
            >
              <span className="flex items-center">
                {link.label}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </span>
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}