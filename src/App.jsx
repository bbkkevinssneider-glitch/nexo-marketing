import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Stats from './components/Stats'
import Achievements from './components/Achievements'
import Team from './components/Team'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <Achievements />
      <Team />
      <Footer />
    </div>
  )
}

export default App
