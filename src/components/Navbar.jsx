
import React from "react"
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold">
            ✈️ AirPassengerRights
          </Link>
          
          <div className="flex space-x-6">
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
        </div>
      </div>
    </nav>
  )
}

export default Navbar
