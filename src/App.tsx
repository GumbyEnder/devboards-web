import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Screenshots } from './components/Screenshots'
import { Problem } from './components/Problem'
import { Shipped } from './components/Shipped'
import { Protocol } from './components/Protocol'
import { Operators } from './components/Operators'
import { Api } from './components/Api'
import { Docs } from './components/Docs'
import { Principles } from './components/Principles'
import { Cta } from './components/Cta'
import { Footer } from './components/Footer'
import { ChangelogPage } from './components/ChangelogPage'
import { ComparePage } from './components/ComparePage'
import { ProtocolPage } from './components/ProtocolPage'
import { PlaygroundPage } from './components/PlaygroundPage'
import { PricingPage } from './components/PricingPage'
import { NotFoundPage } from './components/NotFoundPage'
import { useRoute } from './hooks/useRoute'

export default function App() {
  const route = useRoute()

  return (
    <div className="grain min-h-dvh bg-bg text-fg">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        {route === 'home' && (
          <>
            <Hero />
            <Screenshots />
            <Problem />
            <Shipped />
            <Protocol />
            <Operators />
            <Api />
            <Docs />
            <Principles />
            <Cta />
          </>
        )}
        {route === 'changelog' && <ChangelogPage />}
        {route === 'compare' && <ComparePage />}
        {route === 'protocol' && <ProtocolPage />}
        {route === 'playground' && <PlaygroundPage />}
        {route === 'pricing' && <PricingPage />}
        {route === 'not-found' && <NotFoundPage />}
      </main>
      <Footer />
    </div>
  )
}
