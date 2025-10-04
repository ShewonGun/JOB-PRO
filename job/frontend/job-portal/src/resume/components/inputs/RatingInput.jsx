import React, { useState } from 'react'
import { LuStar } from 'react-icons/lu'

const RatingInput = ({ label, value = 0, onChange, maxRating = 5 }) => {
  const [hoveredRating, setHoveredRating] = useState(0)

  const handleStarClick = (rating) => {
    onChange(rating)
  }

  const handleStarHover = (rating) => {
    setHoveredRating(rating)
  }

  const handleMouseLeave = () => {
    setHoveredRating(0)
  }

  const getStarColor = (starIndex) => {
    const currentRating = hoveredRating || value
    if (starIndex <= currentRating) {
      if (currentRating <= 2) return 'text-red-400' // Poor/Fair
      if (currentRating <= 3) return 'text-yellow-400' // Good
      if (currentRating <= 4) return 'text-blue-400' // Very Good
      return 'text-green-500' // Excellent
    }
    return 'text-gray-300'
  }

  const getRatingText = (rating) => {
    if (rating === 0) return 'No rating'
    if (rating <= 2) return 'Beginner'
    if (rating <= 3) return 'Intermediate'
    if (rating <= 4) return 'Advanced'
    return 'Expert'
  }

  return (
    <div className='space-y-2'>
      {label && (
        <label className='block text-sm font-medium text-gray-700'>
          {label}
        </label>
      )}
      
      <div className='flex items-center gap-2'>
        <div 
          className='flex items-center gap-0.5'
          onMouseLeave={handleMouseLeave}
        >
          {[...Array(maxRating)].map((_, index) => {
            const starIndex = index + 1
            return (
              <button
                key={starIndex}
                type='button'
                className={`p-0.5 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:ring-opacity-50 rounded ${getStarColor(starIndex)}`}
                onClick={() => handleStarClick(starIndex)}
                onMouseEnter={() => handleStarHover(starIndex)}
              >
                <LuStar 
                  className={`w-4 h-4 transition-all duration-200 ${
                    starIndex <= (hoveredRating || value) 
                      ? 'fill-current' 
                      : 'fill-none'
                  }`}
                />
              </button>
            )
          })}
        </div>
        
        <div className='flex items-center gap-1.5'>
          <span className='text-xs font-medium text-gray-600'>
            {hoveredRating || value}/5
          </span>
          <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${
            (hoveredRating || value) <= 2 ? 'bg-red-100 text-red-700' :
            (hoveredRating || value) <= 3 ? 'bg-yellow-100 text-yellow-700' :
            (hoveredRating || value) <= 4 ? 'bg-blue-100 text-blue-700' :
            (hoveredRating || value) === 5 ? 'bg-green-100 text-green-700' :
            'bg-gray-100 text-gray-600'
          }`}>
            {getRatingText(hoveredRating || value)}
          </span>
        </div>
      </div>
      
      {/* Progress bar */}
      <div className='w-full bg-gray-200 rounded-full h-1.5'>
        <div 
          className={`h-1.5 rounded-full transition-all duration-300 ${
            value <= 2 ? 'bg-gradient-to-r from-red-400 to-red-500' :
            value <= 3 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
            value <= 4 ? 'bg-gradient-to-r from-blue-400 to-blue-500' :
            value === 5 ? 'bg-gradient-to-r from-green-500 to-green-600' :
            'bg-gray-300'
          }`}
          style={{ width: `${((hoveredRating || value) / maxRating) * 100}%` }}
        />
      </div>
    </div>
  )
}

export default RatingInput