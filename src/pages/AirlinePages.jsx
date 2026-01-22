
import React from "react"
import { useParams } from "react-router-dom"
import { airlineRules } from "../data/airlineRules"

const AirlinePages = () => {
  const { airlineSlug } = useParams()
  const airline = airlineRules.airlines[airlineSlug]

  if (!airline) {
    return <div className="text-center py-12">Airline not found</div>
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">{airline.name} Baggage Rules</h1>
      <p className="text-gray-600 mb-8">Complete baggage allowance and fees information</p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Domestic Rules */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-blue-700">Domestic Flights</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-700">Economy Class</h3>
              <ul className="text-sm text-gray-600 space-y-1 mt-2">
                <li>Cabin: {airline.rules.domestic.economy.cabinBaggage.maxWeight} kg</li>
                <li>Checked: {airline.rules.domestic.economy.checkedBaggage.freeAllowance} kg free</li>
                <li>Excess: ₹{airline.rules.domestic.economy.excessFees.perKg}/kg</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-blue-700">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-800 mb-2">What is the cabin baggage allowance?</h3>
              <p className="text-gray-600">Economy: {airline.rules.domestic.economy.cabinBaggage.maxWeight} kg</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-800 mb-2">What are excess baggage charges?</h3>
              <p className="text-gray-600">Domestic: ₹{airline.rules.domestic.economy.excessFees.perKg} per kg</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AirlinePages
