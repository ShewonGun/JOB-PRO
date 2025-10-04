import React from 'react'
import Input from '../inputs/Input'
import RatingInput from '../inputs/RatingInput'
import {
    LuPlus,
    LuTrash2
} from 'react-icons/lu';

const SkillsInfoForm = ({skillsInfo, updateArrayItem, addArrayItem, removeArrayItem}) => {
  return (
    <div className='px-5 pt-5'>
        <div className='flex items-center justify-between mb-6'>
            <h2 className='text-lg font-semibold text-gray-900'>Skills</h2>
            <button
                onClick={() => addArrayItem({
                    name: '',
                    progress: 0
                })}
                className='flex items-center gap-2 px-3 py-1.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-all duration-300 font-medium text-sm'
            >
                <LuPlus className='w-3.5 h-3.5' />
                Add Skill
            </button>
        </div>

        <div className='space-y-8 mb-12'>
            {skillsInfo?.map((skill, index) => (
                <div key={index} className='p-6 bg-gray-50 rounded-lg border border-gray-200 relative'>
                    {skillsInfo.length > 1 && (
                        <button
                            onClick={() => removeArrayItem(index)}
                            className='absolute top-4 right-4 p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-all duration-200'
                            title='Remove this skill'
                        >
                            <LuTrash2 className='w-4 h-4' />
                        </button>
                    )}
                    
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <Input
                            label="Skill Name"
                            placeholder="e.g. JavaScript, React, Python"
                            type="text"
                            value={skill.name || ''}
                            onChange={({ target }) => updateArrayItem(index, 'name', target.value)}
                        />

                        <div className='space-y-2'>
                            <RatingInput
                                label="Proficiency Level"
                                value={skill.progress || 0}
                                maxRating={5}
                                onChange={(newValue) => updateArrayItem(index, 'progress', newValue)}
                            />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default SkillsInfoForm