// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Home from "./components/Home"
import About from "./components/About"
import Contact from "./components/Contact"
import Offers from "./components/Offers"
import Franchisee from "./components/Franchisee"
import OurMenu from "./components/OurMenu"
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/about" element={<About />} />
        <Route path="/ourmenu" element={<OurMenu />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/franchisee" element={<Franchisee />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
