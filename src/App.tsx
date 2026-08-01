import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Problem } from './components/Problem'
import { Protocol } from './components/Protocol'
import { Operators } from './components/Operators'
import { Api } from './components/Api'
import { Principles } from './components/Principles'
import { Cta } from './components/Cta'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="grain min-h-dvh bg-bg text-fg">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Protocol />
        <Operators />
        <Api />
        <Principles />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
