import React from 'react'
import Input from '../inputs/Input'
import {
    LuPlus,
    LuTrash2
} from 'react-icons/lu';
import RatingInput from '../inputs/RatingInput';

const AdditionalInfoForm = ({ languages, interests, updateArrayItem, addArrayItem, removeArrayItem }) => {
  return (
    <div className='px-5 pt-5'>
      <h2 className='text-lg font-semibold text-gray-900 mb-8'>Additional Information</h2>
      
      {/* Languages Section */}
      <div className='mb-12'>
        <div className='flex items-center justify-between mb-6'>
          <h3 className='text-base font-medium text-gray-800'>Languages</h3>
          <button
            onClick={() => addArrayItem('languages', { name: '', proficiency: 0 })}
            className='flex items-center gap-2 px-3 py-1.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-all duration-300 font-medium text-sm'
          >
            <LuPlus className='w-3.5 h-3.5' />
            Add Language
          </button>
        </div>
        
        <div className='space-y-6'>
          {languages?.map((lang, index) => (
            <div key={index} className='p-6 bg-gray-50 rounded-lg border border-gray-200 relative'>
              {languages.length > 1 && (
                <button
                  onClick={() => removeArrayItem('languages', index)}
                  className='absolute top-4 right-4 p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-all duration-200'
                  title='Remove this language'
                >
                  <LuTrash2 className='w-4 h-4' />
                </button>
              )}
              
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-end'>
                <Input
                  label='Language'
                  placeholder='English, Spanish, French...'
                  type='text'
                  value={lang.name || ''}
                  onChange={({target}) => updateArrayItem('languages', index, 'name', target.value)}
                />
                
                <div className='space-y-2'>
                  <label className='block text-sm font-medium text-gray-700'>
                    Proficiency Level
                  </label>
                  <RatingInput
                    maxRating={5}
                    value={lang.proficiency || 0}
                    onChange={(value) => updateArrayItem('languages', index, 'proficiency', value)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interests Section */}
      <div>
        <div className='flex items-center justify-between mb-6'>
          <h3 className='text-base font-medium text-gray-800'>Interests</h3>
          <button
            onClick={() => addArrayItem('interests', '')}
            className='flex items-center gap-2 px-3 py-1.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-all duration-300 font-medium text-sm'
          >
            <LuPlus className='w-3.5 h-3.5' />
            Add Interest
          </button>
        </div>
        
        <div className='space-y-4'>
          {interests?.map((interest, index) => (
            <div key={index} className='p-4 bg-gray-50 rounded-lg border border-gray-200 relative'>
              {interests.length > 1 && (
                <button
                  onClick={() => removeArrayItem('interests', index)}
                  className='absolute top-3 right-3 p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-all duration-200'
                  title='Remove this interest'
                >
                  <LuTrash2 className='w-4 h-4' />
                </button>
              )}
              
              <Input
                label='Interest'
                placeholder='Photography, Traveling, Reading...'
                type='text'
                value={interest || ''}
                onChange={({target}) => updateArrayItem('interests', index, null, target.value)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )

}

export default AdditionalInfoForm