
import React, { useState } from "react"

const BaggageCalculator = () => {
  const [form, setForm] = useState({
    weight: 0,
    cabinWeight: 0,
    airline: "indigo",
    route: "domestic"
  })

  const [result, setResult] = useState(null)

  const calculate = () => {
    // Basic calculation logic
    const allowedCabin = 7 // kg
    const allowedChecked = 15 // kg
    const excessPerKg = 400 // ₹ per kg

    const cabinExcess = Math.max(0, form.cabinWeight - allowedCabin)
    const checkedExcess = Math.max(0, form.weight - allowedChecked)
    const totalExcessFee = (cabinExcess + checkedExcess) * excessPerKg

    setResult({
      allowedCabin,
      allowedChecked,
      cabinExcess,
      checkedExcess,
      totalExcessFee
    })
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Baggage Calculator</h1>
      <p className="text-gray-600 mb-8">Calculate your baggage allowance and excess fees</p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Enter Your Details</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Airline</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded"
                value={form.airline}
                onChange={(e) => setForm({...form, airline: e.target.value})}
              >
                <option value="indigo">IndiGo</option>
                <option value="airindia">Air India</option>
                <option value="spicejet">SpiceJet</option>
                <option value="vistara">Vistara</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Route</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded"
                value={form.route}
                onChange={(e) => setForm({...form, route: e.target.value})}
              >
                <option value="domestic">Domestic</option>
                <option value="international">International</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cabin Baggage Weight (kg)
              </label>
              <input 
                type="number" 
                className="w-full p-2 border border-gray-300 rounded"
                value={form.cabinWeight}
                onChange={(e) => setForm({...form, cabinWeight: parseFloat(e.target.value) || 0})}
                min="0"
                step="0.1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Checked Baggage Weight (kg)
              </label>
              <input 
                type="number" 
                className="w-full p-2 border border-gray-300 rounded"
                value={form.weight}
                onChange={(e) => setForm({...form, weight: parseFloat(e.target.value) || 0})}
                min="0"
                step="0.1"
              />
            </div>

            <button
              onClick={calculate}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Calculate Baggage Allowance
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Calculation Results</h2>
          
          {result ? (
            <div className="space-y-6">
              {/* Cabin Baggage Result */}
              <div className={`p-4 rounded-lg ${
                result.cabinExcess > 0 ? "bg-yellow-50 border border-yellow-200" : "bg-green-50 border border-green-200"
              }`}>
                <h3 className="font-medium mb-2">Cabin Baggage</h3>
                <p>Allowed: {result.allowedCabin} kg</p>
                <p>Your baggage: {form.cabinWeight} kg</p>
                {result.cabinExcess > 0 && (
                  <p className="text-yellow-700 font-medium">
                    Excess: {result.cabinExcess} kg
                  </p>
                )}
              </div>

              {/* Checked Baggage Result */}
              <div className={`p-4 rounded-lg ${
                result.checkedExcess > 0 ? "bg-yellow-50 border border-yellow-200" : "bg-green-50 border border-green-200"
              }`}>
                <h3 className="font-medium mb-2">Checked Baggage</h3>
                <p>Allowed: {result.allowedChecked} kg</p>
                <p>Your baggage: {form.weight} kg</p>
                {result.checkedExcess > 0 && (
                  <p className="text-yellow-700">Excess weight: {result.checkedExcess} kg</p>
                )}
                
                {result.totalExcessFee > 0 && (
                  <div className="mt-3 p-3 bg-red-50 rounded border border-red-200">
                    <p className="text-red-700 font-bold text-lg">
                      Estimated Excess Fee: ₹{result.totalExcessFee}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>Enter your baggage details and click "Calculate" to see results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BaggageCalculator
