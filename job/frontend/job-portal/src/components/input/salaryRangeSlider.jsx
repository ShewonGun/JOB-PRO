import React, { useState, useEffect } from 'react'

const SalaryRangeSlider = ({ filters, handleFilterChange }) => {
  const [minSalary, setMinSalary] = useState(filters?.minSalary || 1000)
  const [maxSalary, setMaxSalary] = useState(filters?.maxSalary || 50000)
  
  // Define the salary range limits
  const MIN_LIMIT = 0
  const MAX_LIMIT = 100000
  
  // Update local state when filters change
  useEffect(() => {
    if (filters?.minSalary !== undefined) {
      setMinSalary(filters.minSalary || MIN_LIMIT)
    }
    if (filters?.maxSalary !== undefined) {
      setMaxSalary(filters.maxSalary || MAX_LIMIT)
    }
  }, [filters?.minSalary, filters?.maxSalary])

  // Handle min salary change
  const handleMinChange = (e) => {
    const value = parseInt(e.target.value)
    if (value <= maxSalary) {
      setMinSalary(value)
      handleFilterChange('minSalary', value)
    }
  }

  // Handle max salary change
  const handleMaxChange = (e) => {
    const value = parseInt(e.target.value)
    if (value >= minSalary) {
      setMaxSalary(value)
      handleFilterChange('maxSalary', value)
    }
  }

  // Format salary for display
  const formatSalary = (value) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}k`
    }
    return `$${value}`
  }

  // Calculate percentage for styling
  const getPercentage = (value) => {
    return ((value - MIN_LIMIT) / (MAX_LIMIT - MIN_LIMIT)) * 100
  }

  return (
    <div className="space-y-4">
      {/* Range Display */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span className="font-medium">{formatSalary(minSalary)}</span>
        <span className="text-gray-400">to</span>
        <span className="font-medium">{formatSalary(maxSalary)}</span>
      </div>

      {/* Dual Range Slider */}
      <div className="relative">
        <div className="relative h-2 bg-gray-200 rounded-lg">
          {/* Active range track */}
          <div 
            className="absolute h-2 bg-blue-500 rounded-lg"
            style={{
              left: `${getPercentage(minSalary)}%`,
              width: `${getPercentage(maxSalary) - getPercentage(minSalary)}%`
            }}
          />
          
          {/* Min range input */}
          <input
            type="range"
            min={MIN_LIMIT}
            max={MAX_LIMIT}
            step={1000}
            value={minSalary}
            onChange={handleMinChange}
            className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer range-slider"
            style={{ zIndex: 1 }}
          />
          
          {/* Max range input */}
          <input
            type="range"
            min={MIN_LIMIT}
            max={MAX_LIMIT}
            step={1000}
            value={maxSalary}
            onChange={handleMaxChange}
            className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer range-slider"
            style={{ zIndex: 2 }}
          />
        </div>
      </div>

      {/* Input Fields */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Min Salary
          </label>
          <input
            type="number"
            min={MIN_LIMIT}
            max={maxSalary}
            step={1000}
            value={minSalary}
            onChange={(e) => {
              const value = parseInt(e.target.value) || MIN_LIMIT
              if (value <= maxSalary) {
                setMinSalary(value)
                handleFilterChange('minSalary', value)
              }
            }}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Min"
          />
        </div>
        
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Max Salary
          </label>
          <input
            type="number"
            min={minSalary}
            max={MAX_LIMIT}
            step={1000}
            value={maxSalary}
            onChange={(e) => {
              const value = parseInt(e.target.value) || MAX_LIMIT
              if (value >= minSalary) {
                setMaxSalary(value)
                handleFilterChange('maxSalary', value)
              }
            }}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Max"
          />
        </div>
      </div>

      {/* Custom CSS for slider styling */}
      <style jsx>{`
        .range-slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
          cursor: pointer;
        }
        
        .range-slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
          cursor: pointer;
          border: none;
        }
        
        .range-slider::-webkit-slider-track {
          background: transparent;
        }
        
        .range-slider::-moz-range-track {
          background: transparent;
        }
        
        .range-slider:focus {
          outline: none;
        }
        
        .range-slider:focus::-webkit-slider-thumb {
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
        }
      `}</style>
    </div>
  )
}

export default SalaryRangeSlider