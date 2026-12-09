import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./index.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Experience from "./Pages/Experience";
import AnimatedBackground from "./components/Background";
import Navbar from "./components/Navbar";
import Portofolio from "./Pages/Portofolio";
import ContactPage from "./Pages/Contact";
import ProjectDetails from "./components/ProjectDetail";

const Footer = () => (
  <footer className="relative border-t border-white/10 py-6 text-center text-sm text-gray-400">
    © {new Date().getFullYear()} Christopher Park. All rights reserved.
  </footer>
);

const LandingPage = () => (
  <>
    <Navbar />
    <AnimatedBackground />
    <main>
      <Home />
      <About />
      <Experience />
      <Portofolio />
      <ContactPage />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/project/:id" element={<><ProjectDetails /><Footer /></>} />
        <Route path="*" element={
          <main className="min-h-screen flex flex-col items-center justify-center gap-6 text-white">
            <h1 className="text-3xl font-bold">Page not found</h1>
            <Link to="/" className="text-indigo-300 underline">Back to portfolio</Link>
          </main>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
