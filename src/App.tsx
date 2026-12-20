import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Advisory } from './components/Advisory';
import { WhyMohit } from './components/WhyMohit';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { useReveal } from './hooks/useReveal';

function App() {
  useReveal();

  return (
    <div className="relative">
      <Header />
      <main>
        <Hero />
        <Advisory />
        <WhyMohit />
        <Contact />
      </main>
      <Footer />
      <div className="h-20 md:hidden" aria-hidden="true" />
      <MobileActionBar />
    </div>
  );
}

export default App;
