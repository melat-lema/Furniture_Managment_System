import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import ProductDialog from './components/ProductDialog';
import { SiteProvider } from './hooks/useSite';
import About from './sections/About';
import Collections from './sections/Collections';
import Contact from './sections/Contact';
import Events from './sections/Events';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import Journey from './sections/Journey';
import Marquee from './sections/Marquee';
import Showrooms from './sections/Showrooms';

// the chatbot loads after everything else, so it never slows the first picture
const ChatWidget = lazy(() => import('./components/chat/ChatWidget'));

export default function App() {
  return (
    <SiteProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to the content
      </a>
      <Navbar />
      <main id="main">
        {/* the first screen stays pinned in place... */}
        <Hero />
        {/* ...while the rest of the page slides up over it. Do not add overflow-hidden here: it would stop the pinned journey from sticking. */}
        <div className="relative z-10 rounded-t-[1.75rem] bg-ivory shadow-[0_-20px_40px_-24px_rgb(43_39_36/0.2)]">
          <Marquee />
          <Collections />
          <Journey />
          <About />
          <Events />
          <Showrooms />
          <Contact />
        </div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <ProductDialog />
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </SiteProvider>
  );
}
