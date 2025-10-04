import React from 'react'
import { useState, useEffect } from 'react'
import { Building2,Mail, Edit3 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import toast from 'react-hot-toast'
import DashboardLayout from '../../components/layout/DashboardLayout'
import EditProfileDetails from './EditProfileDetails'

const EmployerProfilePage = () => {
  const {user, updateUser} = useAuth()
  const[profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || null,
    companyName: user?.companyName || '',
    companyDescription: user?.companyDescription || '',
    companyLogo: user?.companyLogo || '',
  })

  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({...profileData})
  const [fileData, setFileData] = useState({avatar: null, companyLogo: null}) // Store actual files
  const [uploading, setUploading] = useState({avatar: false, companyLogo: false})
  const [saving, setSaving] = useState(false)

  const handleInputChange = (field, vallue) => {
    setFormData(prev => ({
      ...prev,
      [field]: vallue
    }))
  }


  const handleImageChange = async (e, type) => {
    const file = e.target.files[0]
    if (file) {
      const previewUrl = URL.createObjectURL(file)
      const field = type === 'avatar' ? 'avatar' : 'companyLogo'
      
      // Store the actual file for upload later
      setFileData(prev => ({
        ...prev,
        [field]: file
      }))
      
      // Set preview URL for display
      handleInputChange(field, previewUrl)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      // Create FormData for file upload
      const form = new FormData()
      
      // Add text fields
      form.append('name', formData.name)
      form.append('companyName', formData.companyName)
      form.append('companyDescription', formData.companyDescription)
      
      // Add files if they exist
      if (fileData.avatar) {
        form.append('avatar', fileData.avatar)
      }
      if (fileData.companyLogo) {
        form.append('companyLogo', fileData.companyLogo)
      }
      
      const response = await axiosInstance.put(API_PATHS.AUTH.UPDATE_PROFILE, form, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      if (response.status === 200) {
        toast.success("Profile updated successfully")
        // Update with server response data to get the uploaded URLs
        const updatedData = {
          ...formData,
          avatar: response.data.avatar || formData.avatar,
          companyLogo: response.data.companyLogo || formData.companyLogo,
        }
        updateUser(updatedData)
        setProfileData(updatedData)
        setFormData(updatedData)
        setFileData({avatar: null, companyLogo: null}) // Reset file data
        setEditMode(false)
      }
    } catch (error) {
      console.error("Error updating profile:", error)
      toast.error("Failed to update profile")
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setFormData({...profileData})
    setFileData({avatar: null, companyLogo: null}) // Reset file data
    setEditMode(false)
  }

  useEffect(() => {
  if (user) {
    const updatedProfile = {
      name: user.name || '',
      email: user.email || '',
      avatar: user.avatar || '',
      companyName: user.companyName || '',
      companyDescription: user.companyDescription || '',
      companyLogo: user.companyLogo || '',
    }
    setProfileData(updatedProfile)
    setFormData(updatedProfile)
  }
}, [user])

if (editMode) {
  return(
    <EditProfileDetails
      formData={formData}
      handleImageChange={handleImageChange}
      handleInputChange={handleInputChange}
      handleSave={handleSave}
      handleCancel={handleCancel}
      saving={saving}
      uploading={uploading}
    />
  )
}
    


  return (
    <DashboardLayout activeMenu='company-profile'>
      <div className='min-h-screen bg-gray-50 py-8 px-4'>
        <div className='max-w-4xl mx-auto'>
          <div className='bg-white rounded-xl shadow-lg overflow-hidden'>
            {/* Profile Header */}
            <div className='bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-6 flex items-center justify-between'>
              <h1 className='text-xl font-medium text-white'>
                Employer Profile
              </h1>
              <button
                onClick={() => setEditMode(true)}
                className='bg-white/10 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg flex items-center transition-colors space-x-2'
              >
                <Edit3 className='w-4 h-4' />
                <span>Edit Profile</span>
              </button>
            </div>

            {/* Profile Content */}
            <div className='p-8'>
              <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                {/* Personal Info */}
                <div className='space-y-6'>
                  <h2 className='text-lg font-semibold text-gray-900 border-b pb-2 border-gray-200'>
                    Personal Information
                  </h2>
                  {/* Avatar and name */}
                  <div className='flex items-center space-x-4'>
                    <img src={profileData.avatar} alt="Avatar" 
                    className='w-20 h-20 rounded-full object-cover border-4 border-blue-100'
                    />
                    <div >
                      <h3 className='text-lg font-semibold text-gray-800'>
                        {profileData.name}
                      </h3>
                      <div className='flex items-center text-sm text-gray-600 mt-1'>
                        <Mail className='w-4 h-4 mr-2'/>
                        <span>{profileData.email}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Company Info */}
                <div className='space-y-6'>
                  <h2 className='text-lg font-semibold text-gray-800 border-b pb-2 border-gray-200'>
                    Company Information
                  </h2>

                  {/* Company logo and Name */}
                  <div className='flex items-center space-x-4'>
                    <img src={profileData.companyLogo} alt="CompanyLogo"
                    className='w-20 h-20 rounded-lg object-cover border-4 border-blue-100'
                     />
                     <div className='text-lg font-semibold text-gray-800'>
                      <h3>
                        {profileData.companyName}
                      </h3>
                      <div className='flex items-center text-sm text-gray-600 mt-1'>
                        <Building2 className='w-4 h-4 mr-2' />
                        <span>Company</span>
                      </div>
                     </div>
                  </div>
                </div>
              </div>

              {/* Company Description */}
              <div className='mt-8'>
                <h2 className='text-lg font-semibold text-gray-800 border-b pb-2 border-gray-200 mb-6'>
                  About Company
                </h2>
                <p className='text-sm text-gray-700 leading-relaxed bg-gray-50 p-6 rounded-lg'>
                  {profileData.companyDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default EmployerProfilePage