
import React from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import BaggageCalculator from "./pages/BaggageCalculator"
import PassengerRights from "./pages/PassengerRights"
import PDFGenerator from "./pages/PDFGenerator"
import AirlinePages from "./pages/AirlinePages"
import "./index.css"

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/baggage-calculator" element={<BaggageCalculator />} />
            <Route path="/passenger-rights" element={<PassengerRights />} />
            <Route path="/complaint-letter" element={<PDFGenerator />} />
            <Route path="/airline/:airlineSlug" element={<AirlinePages />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
