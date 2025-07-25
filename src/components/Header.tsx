import { useState, useEffect } from 'react';

export default function Header() {
  const [currentTypeIndex, setCurrentTypeIndex] = useState(0);
  
  const developerTypes = [
    { text: 'Web', color: 'text-blue-400' },
    { text: 'Software', color: 'text-green-400' }, 
    { text: 'Frontend', color: 'text-purple-400' },
    { text: 'Backend', color: 'text-orange-400' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTypeIndex((prev) => (prev + 1) % developerTypes.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [developerTypes.length]);

  return (
    <header className="relative h-full bg-transparent flex flex-col items-center justify-center px-8 overflow-hidden" role="banner">
      {/* Title */}
      <div className="relative z-10 mb-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-none text-center text-white">
          &lt;/Armando Mio&gt;
        </h1>
        <span className="sr-only">Armando Mio</span>
      </div>

      {/* Rotating Subtitle - Fixed Layout with two separate divs */}
      <div className="relative z-10 h-8 flex items-center justify-center w-full">
        <div className="flex items-center">
          {/* Left div - Changing part aligned to right */}
          <div className="flex justify-end min-w-[100px]">
            <span 
              key={currentTypeIndex}
              className={`text-lg md:text-xl lg:text-2xl font-light animate-fade-in ${developerTypes[currentTypeIndex].color}`}
              style={{
                animation: 'fadeIn 0.5s ease-in-out'
              }}
            >
              {developerTypes[currentTypeIndex].text}
            </span>
          </div>
          
          {/* Small gap */}
          <div className="w-2"></div>
          
          {/* Right div - Fixed "Developer" aligned to left */}
          <div className="flex justify-start">
            <span className="text-lg md:text-xl lg:text-2xl font-light text-gray-300">
              Developer
            </span>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(10px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-in-out;
          }
        `}
      </style>
    </header>
  );
}
