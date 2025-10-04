import React from 'react'
import Input from '../inputs/Input'


const ContactInfoForm = ({contactInfo, updateSection}) => {
  return (
    <div className='px-5 pt-5'>
        <h2 className='text-lg font-semibold text-gray-900'>
            Contact Information
        </h2>

        <div className='mt-12 space-y-12'>
            <div className=''>
                <Input
                    label="Address"
                    placeholder="123 Main St, City, State"
                    type="text"
                    value={contactInfo.location || ''}
                    onChange={({target}) => updateSection('location', target.value)}
                />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                <Input 
                    label="Email"
                    placeholder="john@example.com"
                    type="email"
                    value={contactInfo.email || ''}
                    onChange={({target}) => updateSection('email', target.value)}
                />

                <Input
                    label="Phone Number"
                    placeholder="+1 (555) 123-4567"
                    type="text"
                    value={contactInfo.phone || ''}
                    onChange={({target}) => updateSection('phone', target.value)}
                />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                <Input
                    label="LinkedIn"
                    placeholder="https://www.linkedin.com/in/yourprofile"
                    type="text"
                    value={contactInfo.linkedin || ''}
                    onChange={({target}) => updateSection('linkedin', target.value)}
                />

                <Input
                    label="GitHub"
                    placeholder="https://github.com/yourprofile"
                    type="text"
                    value={contactInfo.github || ''}
                    onChange={({target}) => updateSection('github', target.value)}
                />
            </div>

            <div className='mb-12'>
                <Input
                    label="Portfolio / Website"
                    placeholder="https://yourportfolio.com"
                    type="text"
                    value={contactInfo.portfolio || ''}
                    onChange={({target}) => updateSection('portfolio', target.value)}
                />
            </div>
        </div>
    </div>
  )
}

export default ContactInfoForm