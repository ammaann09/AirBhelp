export const airlineRules = {
  "version": "1.0",
  "effectiveDate": "2024-01-01",
  "airlines": {
    "indigo": {
      "name": "IndiGo",
      "rules": {
        "domestic": {
          "economy": {
            "cabinBaggage": {
              "maxWeight": 7
            },
            "checkedBaggage": {
              "freeAllowance": 15
            },
            "excessFees": {
              "perKg": 400
            }
          }
        }
      }
    },
    "airindia": {
      "name": "Air India",
      "rules": {
        "domestic": {
          "economy": {
            "cabinBaggage": {
              "maxWeight": 8
            },
            "checkedBaggage": {
              "freeAllowance": 15
            },
            "excessFees": {
              "perKg": 450
            }
          }
        }
      }
    },
    "spicejet": {
      "name": "SpiceJet",
      "rules": {
        "domestic": {
          "economy": {
            "cabinBaggage": {
              "maxWeight": 7
            },
            "checkedBaggage": {
              "freeAllowance": 15
            },
            "excessFees": {
              "perKg": 500
            }
          }
        }
      }
    },
    "vistara": {
      "name": "Vistara",
      "rules": {
        "domestic": {
          "economy": {
            "cabinBaggage": {
              "maxWeight": 7
            },
            "checkedBaggage": {
              "freeAllowance": 15
            },
            "excessFees": {
              "perKg": 600
            }
          }
        }
      }
    }
  }
}
