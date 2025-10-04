import React from 'react'
import {FaRegEye, FaRegEyeSlash} from 'react-icons/fa6'
import { useState } from 'react'  

const Input = ({value, onChange, placeholder, label, type}) => {

  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(prevState => !prevState);
  }



  return (
    <div className='space-y-2'>
      <label className='block text-sm font-semibold text-gray-700'>
        {label}
      </label>

      <div className='relative'>
        <input
          type = {
            type == "password" ? (showPassword ? "text" : "password") : type
          }
          value={value}
          placeholder={placeholder}
          className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 hover:border-purple-300 placeholder-gray-400 text-gray-700 bg-white pr-10'
          onChange={(e) => onChange(e)}
        />

        {type === "password" && (
          <div className='absolute inset-y-0 right-0 pr-3 flex items-center'>
            {showPassword ? (
              <FaRegEye 
                size={18}
                className='text-purple-600 cursor-pointer hover:text-purple-700'
                onClick={() => toggleShowPassword()} 
              />
            ) : (
              <FaRegEyeSlash
                size={18}
                className='text-gray-400 cursor-pointer hover:text-gray-600'
                onClick={() => toggleShowPassword()} 
              />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Input