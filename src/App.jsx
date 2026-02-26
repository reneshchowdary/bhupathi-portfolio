import { useState, useEffect } from "react";
import Contact from "./views/Contact";
import Navbar from "./components/Navbar";
import About from "./views/About";
import Home from './views/Home';
import Services from "./views/Services";
import Projects from "./views/Projects";
import { ThemeProvider } from "./themeProvider";

function App() {
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return (
    <ThemeProvider>
      <>
        {!loading ? (
          <div>
            <Navbar />
            <Home />
            <About />
            <Services />
            <Projects />
            <Contact />
          </div>
        ) : (
          <div className="flex items-center justify-center h-screen bg-gray-900">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-4 text-white text-xl">Loading...</p>
            </div>
          </div>
        )}
      </>
    </ThemeProvider>
  );
}

export default App;

// Made with Bob
