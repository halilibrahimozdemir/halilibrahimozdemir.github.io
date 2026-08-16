import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProjectGrid from './components/ProjectGrid.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <div className="app__glow app__glow--left" aria-hidden="true" />
      <div className="app__glow app__glow--right" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <ProjectGrid />
      </main>
      <Footer />
    </div>
  )
}
