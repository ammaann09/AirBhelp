
import React from "react"
import { Link } from "react-router-dom"

const Home = () => {
  const features = [
    {
      title: "Baggage Calculator",
      description: "Calculate baggage allowance and excess fees for any airline",
      link: "/baggage-calculator",
      color: "bg-blue-50 border-blue-200",
      textColor: "text-blue-700"
    },
    {
      title: "Passenger Rights",
      description: "Know your rights for delays, cancellations, and baggage issues",
      link: "/passenger-rights",
      color: "bg-green-50 border-green-200",
      textColor: "text-green-700"
    },
    {
      title: "Complaint Generator",
      description: "Generate professional complaint letters and compensation claims",
      link: "/complaint-letter",
      color: "bg-red-50 border-red-200",
      textColor: "text-red-700"
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <div className="text-center py-12 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Your Complete Airport Passenger Rights Assistant
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Calculate baggage fees, understand your rights, and generate complaint letters - 
          all in one place. Free, fast, and reliable.
        </p>
        <Link
          to="/baggage-calculator"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          Start Calculating →
        </Link>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {features.map((feature, index) => (
          <Link
            key={index}
            to={feature.link}
            className={`${feature.color} p-6 rounded-xl border-2 hover:shadow-lg transition-shadow`}
          >
            <h3 className={`text-xl font-bold mb-3 ${feature.textColor}`}>{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </Link>
        ))}
      </div>

      {/* Popular Airlines */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Popular Airlines
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { id: "indigo", name: "IndiGo" },
            { id: "airindia", name: "Air India" },
            { id: "spicejet", name: "SpiceJet" },
            { id: "vistara", name: "Vistara" }
          ].map((airline) => (
            <Link
              key={airline.id}
              to={`/airline/${airline.id}`}
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition text-center"
            >
              <div className="text-lg font-medium text-gray-800">{airline.name}</div>
              <div className="text-sm text-gray-500 mt-1">Baggage Rules</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Warning Banner */}
      <div className="mt-16 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <div className="flex items-start">
          <div className="text-yellow-800 font-bold text-lg mr-4">⚠️</div>
          <div>
            <h3 className="font-bold text-yellow-800 mb-2">Important Legal Disclaimer</h3>
            <p className="text-yellow-700">
              This tool provides general information about passenger rights and baggage rules. 
              It is not legal advice. Airline policies change frequently. Always verify with official sources.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
