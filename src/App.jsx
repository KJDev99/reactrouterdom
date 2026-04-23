import { Route, Routes } from "react-router-dom";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />

      <div className="grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        {/* <Home /> */}
        {/* <About /> */}
        {/* <Gallery /> */}
        {/* <Contact /> */}
      </div>

      <Footer />

    </div>
  )
}
