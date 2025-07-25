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
          {['Python',  'TypeScript', 'Javascript', 'React', 'Vite', 'Node.js', 'Next.js', 'Angular', 'Flask'].map((skill, index) => (
            <span
              key={skill}
              className="px-6 py-2 text-sm font-light rounded-full transition-all duration-200 cursor-default bg-gray-800 border border-gray-700 text-gray-200 hover:bg-gray-700 hover:text-white hover:border-gray-500 hover:shadow-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
