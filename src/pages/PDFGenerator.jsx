
import React, { useState } from "react"

const PDFGenerator = () => {
  const [formData, setFormData] = useState({
    name: "",
    flightNumber: "",
    date: "",
    issue: "delay",
    description: "",
    amount: ""
  })

  const generatePDF = () => {
    alert("PDF Generation coming soon! For now, your data:\n\n" +
          `Name: ${formData.name}\n` +
          `Flight: ${formData.flightNumber}\n` +
          `Issue: ${formData.issue}\n` +
          `Claim: ₹${formData.amount || "0"}`)
  }

  const copyEmail = () => {
    const emailText = `Subject: Complaint - Flight ${formData.flightNumber}
    
Dear Airline,
    
I am writing to complain about my flight ${formData.flightNumber} on ${formData.date}.
Issue: ${formData.issue}
Description: ${formData.description}
    
I expect compensation as per passenger rights regulations.
    
Sincerely,
${formData.name}`
    
    navigator.clipboard.writeText(emailText)
    alert("Email text copied to clipboard!")
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Complaint Letter Generator</h1>
      <p className="text-gray-600 mb-8">Generate complaint letters and claim compensation</p>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-2 border border-gray-300 rounded"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          
          <input
            type="text"
            placeholder="Flight Number"
            className="w-full p-2 border border-gray-300 rounded"
            value={formData.flightNumber}
            onChange={(e) => setFormData({...formData, flightNumber: e.target.value})}
          />
          
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
          />
          
          <select 
            className="w-full p-2 border border-gray-300 rounded"
            value={formData.issue}
            onChange={(e) => setFormData({...formData, issue: e.target.value})}
          >
            <option value="delay">Flight Delay</option>
            <option value="cancellation">Cancellation</option>
            <option value="baggage">Baggage Issue</option>
          </select>
          
          <textarea
            placeholder="Describe the issue..."
            className="w-full p-2 border border-gray-300 rounded h-32"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          />
          
          <input
            type="number"
            placeholder="Claim Amount (₹)"
            className="w-full p-2 border border-gray-300 rounded"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            onClick={generatePDF}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition font-medium"
          >
            📄 Generate PDF Complaint
          </button>
          <button
            onClick={copyEmail}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            📧 Copy Email Text
          </button>
        </div>
      </div>
    </div>
  )
}

export default PDFGenerator
