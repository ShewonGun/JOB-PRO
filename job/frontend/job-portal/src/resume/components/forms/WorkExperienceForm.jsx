import React from 'react'
import Input from '../inputs/Input'
import {
    LuPlus,
    LuTrash2
} from 'react-icons/lu';

const WorkExperienceForm = ({workExperience, updateArrayItem, addArrayItem, removeArrayItem}) => {
  return (
    <div className='px-5 pt-5'>
        <div className='flex items-center justify-between mb-6'>
            <h2 className='text-lg font-semibold text-gray-900'>Work Experience</h2>
            <button
                onClick={() => addArrayItem({
                    company: '',
                    role: '',
                    startDate: '',
                    endDate: '',
                    description: '',

                })}
                className='flex items-center gap-2 px-3 py-1.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-all duration-300 font-medium text-sm'
            >
                <LuPlus className='w-3.5 h-3.5' />
                Add Experience
            </button>
        </div>

        <div className='space-y-8'>
            {workExperience?.map((experience, index) => (
                <div key={index} className='p-6 bg-gray-50 rounded-lg border border-gray-200 relative'>
                    {workExperience.length > 1 && (
                        <button
                            onClick={() => removeArrayItem(index)}
                            className='absolute top-4 right-4 p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-all duration-200'
                            title='Remove this experience'
                        >
                            <LuTrash2 className='w-4 h-4' />
                        </button>
                    )}
                    
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <Input
                            label='Company'
                            placeholder='ABC Corp'
                            type='text'
                            value={experience.company || ''}
                            onChange={({target}) => updateArrayItem(index, 'company', target.value)}
                        />

                        <Input
                            label='Role'
                            placeholder='Software Engineer'
                            type='text'
                            value={experience.role || ''}
                            onChange={({target}) => updateArrayItem(index, 'role', target.value)}
                        />

                        <Input
                            label='Start Date'
                            type='month'
                            value={experience.startDate ? new Date(experience.startDate).toISOString().slice(0, 7) : ''}
                            onChange={({target}) => updateArrayItem(index, 'startDate', target.value)}
                        />

                        <Input
                            label='End Date'
                            type='month'
                            value={experience.endDate ? new Date(experience.endDate).toISOString().slice(0, 7) : ''}
                            onChange={({target}) => updateArrayItem(index, 'endDate', target.value)}
                        />
                    </div>

                    <div className='mt-6 space-y-2'>
                        <label className='block text-sm font-medium text-gray-700'>
                            Description
                        </label>
                        <textarea
                            placeholder='Describe your responsibilities and achievements...'
                            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 resize-none hover:border-purple-300 placeholder-gray-400 text-gray-700 bg-white'
                            value={experience.description || ''}
                            onChange={({target}) => updateArrayItem(index, 'description', target.value)}
                            rows={3}
                        />
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default WorkExperienceForm