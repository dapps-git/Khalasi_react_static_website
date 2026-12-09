import Header from './components/Header'
import Hero from './components/Hero'
import QuickBar from './components/QuickBar'
import Services from './components/Services'
import Legacy from './components/Legacy'
import Gallery from './components/Gallery'
import MediaGoogle from './components/MediaGoogle'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppWidget from './components/WhatsAppWidget'

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <QuickBar />
        <Services />
        <Legacy />
        <Gallery />
        <MediaGoogle />
        <Contact />
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  )
}
