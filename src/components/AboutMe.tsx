import DecryptedText from './DecryptedText';

export default function AboutMe() {
  return (
    <section className="h-full flex flex-col justify-start px-6 lg:px-8 py-4 lg:py-6 overflow-y-auto lg:overflow-hidden" aria-labelledby="about-heading">
      <div className="max-w-2xl w-full mx-auto">
        {/* Section header */}
        <div className="mb-6 lg:mb-8">
          <h2 id="about-heading" className="text-xl md:text-2xl lg:text-3xl font-medium text-white mb-4 tracking-tight">
            About Me
          </h2>
        </div>
        
        {/* Content */}
        <div className="space-y-4 lg:space-y-6">
          <div className="group">
            <p className="text-sm md:text-base text-white leading-relaxed font-light transition-colors duration-300">
              <DecryptedText
                text="Hi, I'm Armando, a passionate italian developer who enjoys solving problems through efficient solutions. Currently focused on continuously building my skills by learning while developing applications."
                speed={100}
                maxIterations={20}
                useOriginalCharsOnly={true}
                encryptedClassName="encrypted"
                aria-label="Hi, I'm Armando, a passionate italian developer who enjoys solving problems through efficient solutions. Currently focused on continuously building my skills by learning while developing applications."
              />
            </p>
          </div>
          
          <div className="group">
            <p className="text-sm md:text-base text-white leading-relaxed font-light transition-colors duration-300">
              <DecryptedText
                text="In my free time I either practice calisthenics, play football, watch movies, or work on some personal coding projects."
                speed={100}
                maxIterations={20}
                useOriginalCharsOnly={true}
                encryptedClassName="encrypted"
                aria-label="In my free time I either practice calisthenics, play football, watch movies, or work on some personal coding projects."
              />
            </p>
          </div>

          <div className="group">
            <p className="text-sm md:text-base text-white leading-relaxed font-light transition-colors duration-300">
              <DecryptedText
                text="The programming languages and frameworks I have used most extensively include the following:"
                speed={100}
                maxIterations={20}
                useOriginalCharsOnly={true}
                encryptedClassName="encrypted"
                aria-label="The programming languages and frameworks I have used most extensively include the following:"
              />
            </p>
          </div>
        </div>
        
        {/* Skills indicators */}
        <div className="mt-6 lg:mt-8 flex flex-wrap gap-3" aria-label="Skills">
          {[
            { name: 'Python', gradient: 'from-blue-500 to-yellow-400' },
            { name: 'TypeScript', gradient: 'from-blue-600 to-blue-400' },
            { name: 'Javascript', gradient: 'from-yellow-400 to-yellow-600' },
            { name: 'React', gradient: 'from-cyan-400 to-blue-500' },
            { name: 'Vite', gradient: 'from-purple-500 to-yellow-400' },
            { name: 'Node.js', gradient: 'from-green-500 to-green-700' },
            { name: 'Next.js', gradient: 'from-black to-gray-800' },
            { name: 'Angular', gradient: 'from-red-500 to-red-700' },
            { name: 'Flask', gradient: 'from-gray-600 to-gray-800' }
          ].map((skill, index) => (
            <span
              key={skill.name}
              className={`px-4 py-1 text-sm font-bold rounded-full transition-all duration-200 cursor-default bg-gradient-to-r ${skill.gradient} text-white border border-transparent hover:scale-105 hover:shadow-lg drop-shadow-sm`}
              style={{ 
                animationDelay: `${index * 100}ms`,
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)'
              }}
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
