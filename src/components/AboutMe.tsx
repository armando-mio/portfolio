export default function AboutMe() {
  return (
    <section className="w-full px-6 lg:px-8 py-8 lg:py-12" aria-labelledby="about-heading">
      <div className="max-w-4xl w-full mx-auto">
        {/* Section header */}
        <div className="mb-6 lg:mb-8">
          <h2 id="about-heading" className="text-xl md:text-2xl lg:text-3xl font-semibold text-zinc-900 mb-4 tracking-tight">
            About Me
          </h2>
        </div>

        {/* Content */}
        <div className="space-y-4 lg:space-y-6">
          <div className="group">
            <p className="text-sm md:text-base text-zinc-800 leading-relaxed font-light transition-colors duration-300">
              I'm Armando, a <strong>Sports Data Scientist</strong> and <strong>Full Stack Engineer</strong> based in Pordenone, Italy.
            </p>
          </div>

          <div className="group">
            <p className="text-sm md:text-base text-zinc-800 leading-relaxed font-light transition-colors duration-300">
              My main focus is <strong>football analytics</strong>. I recently co-developed <a href="https://contextual-football-scouting.vercel.app/" target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-zinc-950 transition-colors">Contextual Football Scouting</a>, a live platform powered by <strong>UEFA Euro 2024 StatsBomb 360°</strong> data covering <strong>200+ players</strong> across the competition. Built entirely from scratch, the dashboard models, indexes, and makes searchable key metrics such as <strong>space control</strong>, <strong>decision quality</strong>, and <strong>off-ball movement</strong>.
            </p>
          </div>

          <div className="group">
            <p className="text-sm md:text-base text-zinc-800 leading-relaxed font-light transition-colors duration-300">
              During the day I work as a <strong>Full Stack Engineer</strong> at <strong>Eye-Tech</strong>, where I deal with everything from database schema to developing webapps, including the officail website for the <strong><a href="https://eyof2027.org" target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-zinc-950 transition-colors">2027 Youth Olympics</a></strong>.
            </p>
          </div>

          <div className="group">
            <p className="text-sm md:text-base text-zinc-800 leading-relaxed font-light transition-colors duration-300">
              Before that, I spent time at <strong>Vimar SpA</strong> building <strong>NLP</strong> and <strong>RAG</strong> systems, and did a <strong>technical scouting analysis</strong> for <strong>Girona FC</strong>.
            </p>
          </div>

          <div className="group">
            <p className="text-sm md:text-base text-zinc-800 leading-relaxed font-light transition-colors duration-300">
              I'm also wrapping up a <strong>CS degree</strong> at the <strong>University of Padova</strong> and a <strong>Postgraduate in Sports Analytics</strong> at <strong>Barça Innovation Hub</strong> at the same time; I had one exam left at UNIPD and figured I'd make the overlap work in my favour.
            </p>
          </div>


          <div className="group">
            <p className="text-sm md:text-base text-zinc-800 leading-relaxed font-light transition-colors duration-300">
              When I'm not in front of a screen: <strong>calisthenics</strong>, <strong>football</strong>, and <strong>movies</strong> I half-watch while thinking about the next project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}