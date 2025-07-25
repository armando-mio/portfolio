import Header from './components/Header'
import AboutMe from './components/AboutMe'
import Projects from './components/Projects'
import Footer from './components/Footer'
import { Helmet } from 'react-helmet-async'

function App() {
  return (
    <>
      <Helmet
        htmlAttributes={{
          lang: 'en'
        }}
      >
        <title>Armando Mio | Developer Portfolio</title>
        <meta name="description" content="Armando Mio - Developer portfolio showcasing projects and skills in React, TypeScript, Node.js and more" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Helmet>
      <main className="min-h-screen bg-gradient-to-b from-black to-gray-900 flex flex-col antialiased">
        {/* Container with max-width */}
        <div className="w-full max-w-[1200px] mx-auto min-h-screen flex flex-col">
          {/* Header - Fixed height at top */}
          <div className="flex-shrink-0 h-auto min-h-[20vh] lg:min-h-[25vh] flex items-center justify-center border-b border-gray-800">
            <Header />
          </div>

          {/* Content sections - Fill remaining space */}
          <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden lg:overflow-visible">
            {/* About Me - Left side / Top on mobile */}
            <div className="flex-1 border-b lg:border-b-0 lg:border-r border-gray-800 overflow-y-auto lg:overflow-hidden">
              <AboutMe />
            </div>

            {/* Projects - Right side / Bottom on mobile */}
            <div className="flex-1 overflow-y-auto lg:overflow-hidden">
              <Projects />
            </div>
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </main>
    </>
  )
}

export default App
