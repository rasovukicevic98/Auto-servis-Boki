import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';
import Map from './components/Map';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />  {/* ← This brings back navigation + language selector */}

      <main className="flex-1">
        <div id="about">
          <Hero />  {/* About Us section */}
        </div>
        <div id="services">
          <Services />
        </div>
        <div id="contact">
          <Contact />
          <Map />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;