import React from 'react'
import { useEffect, useState } from 'react'
import { Save, X, Trash2, User, Mail, Camera, Upload, FileText, Edit3, ArrowLeft } from 'lucide-react'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import toast from 'react-hot-toast'
import uploadImage from '../../utils/uploadImage'
import Navbar from '../../components/layout/Navbar'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const UserProfile = () => {
  const {user, updateUser} = useAuth()
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || null,
    resume: user?.resume || '',
  })

  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({...profileData})
  const [fileData, setFileData] = useState({avatar: null, resume: null}) // Store actual files
  const [uploading, setUploading] = useState({avatar: false, resume: false})
  const [saving, setSaving] = useState(false)
  const [resumePreview, setResumePreview] = useState(null) // For PDF preview

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleImageChange = async (e, type) => {
    const file = e.target.files[0]
    if (file) {
      // Validate file type
      if (type === 'resume' && file.type !== 'application/pdf') {
        toast.error('Please select a PDF file for resume upload')
        return
      }
      
      if (type === 'avatar' && !file.type.startsWith('image/')) {
        toast.error('Please select an image file for profile picture')
        return
      }
      
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB')
        return
      }
      
      const previewUrl = URL.createObjectURL(file)
      const field = type === 'avatar' ? 'avatar' : 'resume'
      
      // Store the actual file for upload later
      setFileData(prev => ({
        ...prev,
        [field]: file
      }))
      
      // Set preview URL for display (only for avatar)
      if (type === 'avatar') {
        handleInputChange(field, previewUrl)
      } else if (type === 'resume') {
        // Set resume preview URL for PDF display
        setResumePreview(previewUrl)
        handleInputChange(field, file.name) // Store filename for display
      }
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      // Create FormData for file upload
      const form = new FormData()
      
      // Add text fields
      form.append('name', formData.name)
      
      // Add files if they exist
      if (fileData.avatar) {
        form.append('avatar', fileData.avatar)
      }
      if (fileData.resume) {
        form.append('resume', fileData.resume)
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
          resume: response.data.resume || formData.resume,
        }
        updateUser(updatedData)
        setProfileData(updatedData)
        setFormData(updatedData)
        setFileData({avatar: null, resume: null}) // Reset file data
        setResumePreview(null) // Clear resume preview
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
    setFileData({avatar: null, resume: null}) // Reset file data
    setResumePreview(null) // Clear resume preview
    setEditMode(false)
  }

  const DeleteResume = async () => {
    try {
      setUploading(prev => ({...prev, resume: true}))
      
      const response = await axiosInstance.delete(API_PATHS.AUTH.DELETE_RESUME, {
        data: { resumeUrl: formData.resume || '' }
      })
      
      if (response.status === 200) {
        // Update local state
        handleInputChange('resume', '')
        setProfileData(prev => ({...prev, resume: ''}))
        setResumePreview(null) // Clear preview
        
        // Update auth context
        updateUser({...user, resume: ''})
        
        toast.success('Resume deleted successfully')
      }
    } catch (error) {
      console.error('Error deleting resume:', error)
      toast.error('Failed to delete resume')
    } finally {
      setUploading(prev => ({...prev, resume: false}))
    }
  }

  useEffect(() => {
    if (user) {
      const updatedProfile = {
        name: user.name || '',
        email: user.email || '',
        avatar: user.avatar || '',
        resume: user.resume || '',
      }
      setProfileData(updatedProfile)
      setFormData(updatedProfile)
    }
  }, [user])




  // Edit Mode Component
  if (editMode) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <Navbar />
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => window.history.back()}
            className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-xl border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/80 transition-all duration-300 mb-6 shadow-lg hover:shadow-xl font-medium group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Back</span>
          </button>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Edit Header */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-6 flex items-center justify-between">
              <h1 className="text-xl font-medium text-white">
                Edit Profile
              </h1>
              <div className="flex space-x-3">
                <button
                  onClick={handleCancel}
                  className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg flex items-center transition-colors space-x-2"
                >
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving || uploading.avatar || uploading.resume}
                  className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg flex items-center transition-colors space-x-2 disabled:opacity-50"
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </div>

            {/* Edit Form */}
            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Personal Info */}
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b pb-2 border-gray-200">
                    Personal Information
                  </h2>
                  
                  {/* Avatar Upload */}
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      {formData.avatar ? (
                        <img 
                          src={formData.avatar} 
                          alt="Avatar" 
                          className="w-20 h-20 rounded-full object-cover border-4 border-blue-100"
                        />
                      ) : (
                        <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center border-4 border-blue-100">
                          <User className="w-8 h-8 text-gray-400" />
                        </div>
                      )}
                      {uploading.avatar && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full">
                          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                      <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors">
                        <Camera className="w-3 h-3" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageChange(e, 'avatar')}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  {/* Email (read-only) */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="w-4 h-4 mr-2" />
                      <span>{formData.email}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                  </div>
                </div>

                {/* Resume Info */}
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b pb-2 border-gray-200">
                    Resume
                  </h2>

                  {/* Resume Upload */}
                  {formData.resume || resumePreview ? (
                    <div className="space-y-4">
                      {/* Resume Info */}
                      <div className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                        <FileText className="w-5 h-5 text-emerald-600" />
                        <div className="flex-1">
                          <p className="font-medium text-emerald-800">
                            {resumePreview ? 'Resume selected' : 'Resume uploaded'}
                          </p>
                          <p className="text-sm text-emerald-600">
                            {resumePreview ? formData.resume : 'Click to view or delete'}
                          </p>
                        </div>
                      </div>

                      {/* Resume Preview */}
                      {resumePreview && (
                        <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                          <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                            <p className="text-sm font-medium text-gray-700">Resume Preview</p>
                          </div>
                          <div className="h-96">
                            <iframe
                              src={resumePreview}
                              className="w-full h-full"
                              title="Resume Preview"
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex space-x-3">
                        {!resumePreview && (
                          <a
                            href={formData.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-center font-medium hover:bg-blue-700 transition-colors"
                          >
                            View Resume
                          </a>
                        )}
                        
                        {resumePreview && (
                          <button
                            onClick={() => {
                              setResumePreview(null)
                              setFileData(prev => ({...prev, resume: null}))
                              handleInputChange('resume', profileData.resume)
                            }}
                            className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                          >
                            Cancel Upload
                          </button>
                        )}
                        
                        <button
                          onClick={DeleteResume}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Upload new resume option */}
                      <div className="mt-4">
                        <label className="block w-full p-4 border border-dashed border-gray-300 rounded-lg text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 group">
                          <Upload className="w-6 h-6 text-gray-400 group-hover:text-blue-500 mx-auto mb-2 transition-colors" />
                          <span className="text-gray-600 group-hover:text-blue-600 font-medium">Upload new resume</span>
                          <p className="text-sm text-gray-500 mt-1">PDF files only</p>
                          <input
                            type="file"
                            accept=".pdf"
                            onChange={(e) => handleImageChange(e, 'resume')}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <label className="block w-full p-6 border-2 border-dashed border-gray-300 rounded-lg text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 group">
                      <Upload className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mx-auto mb-2 transition-colors" />
                      <span className="text-gray-600 group-hover:text-blue-600 font-medium">Click to upload resume</span>
                      <p className="text-sm text-gray-500 mt-1">PDF files only</p>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => handleImageChange(e, 'resume')}
                        className="hidden"
                      />
                    </label>
                  )}
                  
                  {uploading.resume && (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-blue-600 font-medium">Uploading...</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <Navbar />
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => window.history.back()}
          className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-xl border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/80 transition-all duration-300 mb-6 shadow-lg hover:shadow-xl font-medium group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          <span>Back</span>
        </button>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-6 flex items-center justify-between">
            <h1 className="text-xl font-medium text-white">
              User Profile
            </h1>
            <button
              onClick={() => setEditMode(true)}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg flex items-center transition-colors space-x-2"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          </div>

          {/* Profile Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Personal Info */}
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 border-b pb-2 border-gray-200">
                  Personal Information
                </h2>
                {/* Avatar and name */}
                <div className="flex items-center space-x-4">
                  {profileData.avatar ? (
                    <img 
                      src={profileData.avatar} 
                      alt="Avatar" 
                      className="w-20 h-20 rounded-full object-cover border-4 border-blue-100"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center border-4 border-blue-100">
                      <User className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {profileData.name}
                    </h3>
                    <div className="flex items-center text-sm text-gray-600 mt-1">
                      <Mail className="w-4 h-4 mr-2"/>
                      <span>{profileData.email}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Resume Info */}
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-800 border-b pb-2 border-gray-200">
                  Resume
                </h2>

                {/* Resume display */}
                {profileData.resume ? (
                  <div className="flex items-center space-x-4">
                    <div className="w-20 h-20 bg-emerald-100 rounded-lg flex items-center justify-center border-4 border-emerald-200">
                      <FileText className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">Resume Uploaded</h3>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <FileText className="w-4 h-4 mr-2" />
                        <a 
                          href={profileData.resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 font-medium"
                        >
                          View Resume
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center border-4 border-gray-200">
                      <Upload className="w-8 h-8 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">No Resume</h3>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <Upload className="w-4 h-4 mr-2" />
                        <span>Upload your resume to get started</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile