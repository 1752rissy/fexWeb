import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import AppShowcase from './components/AppShowcase'
import Footer from './components/Footer'
import Contact from './components/Contact'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <Features />
      <AppShowcase />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
