
import React, { useState } from "react"

const PassengerRights = () => {
  const [selectedIssue, setSelectedIssue] = useState("delay")

  const rightsData = {
    delay: {
      title: "Flight Delay",
      conditions: ["Delay of 2+ hours for domestic flights"],
      canRefuse: ["Continue with delayed flight"],
      compensation: ["Domestic: ₹5,000-10,000"],
      timeLimit: "File complaint within 30 days"
    },
    cancellation: {
      title: "Flight Cancellation",
      conditions: ["Cancellation less than 2 weeks before departure"],
      canRefuse: ["Accept voucher instead of cash refund"],
      compensation: ["Full refund + compensation up to ₹20,000"],
      timeLimit: "File within 30 days"
    },
    baggage: {
      title: "Baggage Issues",
      conditions: ["Baggage delayed more than 24 hours"],
      canRefuse: ["Accept delayed delivery without compensation"],
      compensation: ["Up to ₹20,000 for lost baggage"],
      timeLimit: "Report immediately upon discovery"
    }
  }

  const currentRights = rightsData[selectedIssue]

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Passenger Rights</h1>
      <p className="text-gray-600 mb-8">Know your rights as an airline passenger</p>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Issue Selection */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="font-medium text-lg mb-4">Select Issue</h3>
            <div className="space-y-2">
              {Object.keys(rightsData).map(issue => (
                <button
                  key={issue}
                  onClick={() => setSelectedIssue(issue)}
                  className={`w-full text-left p-3 rounded transition ${
                    selectedIssue === issue 
                      ? "bg-blue-100 text-blue-700 border-l-4 border-blue-500" 
                      : "hover:bg-gray-100"
                  }`}
                >
                  {rightsData[issue].title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Rights Details */}
        <div className="md:col-span-3">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-blue-600 text-white p-4">
              <h2 className="text-2xl font-bold">{currentRights.title}</h2>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">When These Rights Apply</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  {currentRights.conditions.map((condition, idx) => (
                    <li key={idx}>{condition}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">What You Can Refuse</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  {currentRights.canRefuse.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Compensation & Rights</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  {currentRights.compensation.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded">
                <h4 className="font-semibold text-yellow-800">⚠️ Important Time Limit</h4>
                <p className="text-yellow-700">{currentRights.timeLimit}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PassengerRights
