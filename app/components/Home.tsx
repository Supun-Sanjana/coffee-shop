'use client'

import About from './About'
import Contact from './Contact'
import Footer from './Footer'
import Hero from './Hero'
import Menu from './Menu'
import Navbar from './Navbar'

const Home = () => {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}

export default Home