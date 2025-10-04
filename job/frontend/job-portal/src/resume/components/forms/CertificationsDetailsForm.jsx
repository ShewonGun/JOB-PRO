import React from 'react'
import Input from '../inputs/Input'
import {
    LuPlus,
    LuTrash2
} from 'react-icons/lu';

const CertificationsDetailsForm = ({
  certificationsInfo,
  updateArrayItem,
  addArrayItem,
  removeArrayItem
}) => {
  return (
    <div className='px-5 pt-5'>
        <div className='flex items-center justify-between mb-6'>
            <h2 className='text-lg font-semibold text-gray-900'>Certifications</h2>
            <button
                onClick={() => addArrayItem({
                    title: '',
                    issuer: '',
                    year: ''
                })}
                className='flex items-center gap-2 px-3 py-1.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-all duration-300 font-medium text-sm'
            >
                <LuPlus className='w-3.5 h-3.5' />
                Add Certification
            </button>
        </div>

        <div className='space-y-8'>
            {certificationsInfo?.map((certification, index) => (
                <div key={index} className='p-6 bg-gray-50 rounded-lg border border-gray-200 relative'>
                    {certificationsInfo.length > 1 && (
                        <button
                            onClick={() => removeArrayItem(index)}
                            className='absolute top-4 right-4 p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-all duration-200'
                            title='Remove this certification'
                        >
                            <LuTrash2 className='w-4 h-4' />
                        </button>
                    )}
                    
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <Input 
                            label='Certification Title'
                            type='text'
                            placeholder='Certified React Developer'
                            value={certification.title || ''}
                            onChange={({target}) => updateArrayItem(index, 'title', target.value)}
                        />

                        <Input
                            label="Issuer"
                            type="text"
                            placeholder="Coursera / Google / AWS / etc."
                            value={certification.issuer || ''}
                            onChange={({target}) => updateArrayItem(index, 'issuer', target.value)}
                        />

                        <Input
                            label="Year"
                            placeholder="2024"
                            type="text"
                            value={certification.year || ''}
                            onChange={({target}) => updateArrayItem(index, 'year', target.value)}
                        />
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default CertificationsDetailsForm