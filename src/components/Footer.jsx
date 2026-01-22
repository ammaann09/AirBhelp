
import React from "react"

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm opacity-75">
          ⚠️ <strong>Disclaimer:</strong> This tool is for informational purposes only. 
          It does not constitute legal advice. Please verify with official airline policies.
        </p>
        <p className="mt-4 text-sm opacity-60">
          © {new Date().getFullYear()} Airport Passenger Rights Calculator
        </p>
      </div>
    </footer>
  )
}

export default Footer
