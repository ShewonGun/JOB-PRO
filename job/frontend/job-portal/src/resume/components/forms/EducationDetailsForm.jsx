import React from 'react'
import Input from '../inputs/Input'
import {
    LuPlus,
    LuTrash2
} from 'react-icons/lu';

const EducationDetailsForm = ({ educationInfo, updateArrayItem, addArrayItem, removeArrayItem }) => {
  return (
    <div className='px-5 pt-5'>
        <div className='flex items-center justify-between mb-6'>
            <h2 className='text-lg font-semibold text-gray-900'>Education</h2>
            <button
                onClick={() => addArrayItem({
                    degree: '',
                    institution: '',
                    startDate: '',
                    endDate: ''
                })}
                className='flex items-center gap-2 px-3 py-1.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-all duration-300 font-medium text-sm'
            >
                <LuPlus className='w-3.5 h-3.5' />
                Add Education
            </button>
        </div>

        <div className='space-y-8 mb-12'>
            {educationInfo?.map((education, index) => (
                <div key={index} className='p-6 bg-gray-50 rounded-lg border border-gray-200 relative'>
                    {educationInfo.length > 1 && (
                        <button
                            onClick={() => removeArrayItem(index)}
                            className='absolute top-4 right-4 p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-all duration-200'
                            title='Remove this education'
                        >
                            <LuTrash2 className='w-4 h-4' />
                        </button>
                    )}
                    
                    <div className='space-y-6'>
                        <Input
                            label="Degree"
                            placeholder="Bachelor of Science in Computer Science"
                            type="text"
                            value={education.degree || ''}
                            onChange={({ target }) => updateArrayItem(index, 'degree', target.value)}
                        />

                        <Input
                            label="Institution"
                            placeholder="University of Example"
                            type="text"
                            value={education.institution || ''}
                            onChange={({ target }) => updateArrayItem(index, 'institution', target.value)}
                        />

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <Input
                                label="Start Date"
                                type="month"
                                placeholder="2020-09"
                                value={education.startDate ? new Date(education.startDate).toISOString().slice(0, 7) : ''}
                                onChange={({ target }) => updateArrayItem(index, 'startDate', target.value)}
                            />

                            <Input
                                label="End Date"
                                type="month"
                                placeholder="2024-05"
                                value={education.endDate ? new Date(education.endDate).toISOString().slice(0, 7) : ''}
                                onChange={({ target }) => updateArrayItem(index, 'endDate', target.value)}
                            />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default EducationDetailsForm