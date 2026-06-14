import Header from './components/Header'
import AboutMe from './components/AboutMe'
import Projects from './components/Projects'
import Breadcrumb from './components/Breadcrumb'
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
      <main className="min-h-screen bg-zinc-50 flex flex-col antialiased">
        {/* Container with max-width */}
        <div className="w-full max-w-[1200px] mx-auto min-h-screen flex flex-col">
          {/* Header */}
          <div className="flex-shrink-0 h-auto min-h-[20vh] lg:min-h-[25vh] flex items-center justify-center border-b border-zinc-200">
            <Header />
          </div>

          {/* Breadcrumb */}
          <Breadcrumb />

          {/* Content section */}
          <div className="flex-1 flex flex-col">
            {/* About Me */}
            <div className="border-b border-zinc-200">
              <AboutMe />
            </div>

            {/* Projects */}
            <div>
              <Projects />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default App