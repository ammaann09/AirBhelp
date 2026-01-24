import { useState } from "react"
import { Link } from "react-router-dom"

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo */}
          <Link to="/" className="text-lg md:text-2xl font-bold">
            ✈️ TravelEase
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link to="/baggage-calculator" className="hover:text-blue-200 transition">
              Baggage Calculator
            </Link>
            <Link to="/passenger-rights" className="hover:text-blue-200 transition">
              Passenger Rights
            </Link>
            <Link to="/complaint-letter" className="hover:text-blue-200 transition">
              Complaint Letter
            </Link>
            <Link to="/airline/indigo" className="hover:text-blue-200 transition">
              Airline Rules
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl focus:outline-none"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden flex flex-col space-y-3 pb-4">
            <Link onClick={() => setOpen(false)} to="/baggage-calculator">Baggage Calculator</Link>
            <Link onClick={() => setOpen(false)} to="/passenger-rights">Passenger Rights</Link>
            <Link onClick={() => setOpen(false)} to="/complaint-letter">Complaint Letter</Link>
            <Link onClick={() => setOpen(false)} to="/airline/indigo">Airline Rules</Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
