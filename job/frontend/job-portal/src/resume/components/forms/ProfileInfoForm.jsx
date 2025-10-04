import React from 'react'
import ProfilePhotoSelector from '../inputs/ProfilePhotoSelector'
import Input from '../inputs/Input'

const ProfileInfoForm = ({ profileData, updateSection, onNext }) => {
  return (
    <div className='px-5 pt-5'>
        <h2 className='text-lg font-semibold text-gray-900'>
            Personal Information
        </h2>

        <div className='mt-4'>
            <ProfilePhotoSelector
                image={profileData?.profileImg || profileData?.profilePreviewUrl}
                setImage={(value) => updateSection('profileImg', value)}
                preview={profileData?.profilePreviewUrl}
                setPreview={(value) => updateSection('profilePreviewUrl', value)}
            />

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-8'>
                <Input
                    value={profileData?.fullName || ''}
                    onChange={({target}) => updateSection('fullName', target.value)}
                    label="Full Name"
                    placeholder="John Doe"
                    type="text"
                />

                <Input
                    value={profileData?.designation || ''}
                    onChange={({target}) => updateSection('designation', target.value)}
                    label="Designation"
                    placeholder="Software Engineer"
                    type="text"
                />

                <div className='md:col-span-2 space-y-2 mt-6 mb-8'>
                    <label className='block text-sm font-semibold text-gray-700'>
                        Summary
                    </label>
                    <textarea
                        placeholder='Write a brief summary about yourself, your experience, and career objectives...'
                        className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 resize-none hover:border-purple-300 placeholder-gray-400 text-gray-700 bg-white'
                        value={profileData.summary || ''}
                        rows={4}
                        onChange={({target}) => updateSection('summary', target.value)}
                    />
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProfileInfoForm