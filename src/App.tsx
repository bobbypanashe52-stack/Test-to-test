import Hero from './components/Hero';
import Features from './components/Features';
import Products from './components/Products';
import SeasonalCalendar from './components/SeasonalCalendar';
import Blog from './components/Blog';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <Products />
      <SeasonalCalendar />
      <Blog />
      <Newsletter />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
