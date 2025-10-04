import React from 'react'
import {
  MapPin,
  DollarSign,
  Building2,
  Clock,
  Users,
  ArrowLeft,
  Calendar,
  Bookmark,
  Share2,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Briefcase
} from 'lucide-react'
import moment from 'moment'
import { useParams, useNavigate } from 'react-router-dom'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import { useAuth } from '../../context/AuthContext'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import Navbar from '../../components/layout/Navbar'
import StatusBadge from '../../components/StatusBadge'
import LoadingSpinner from '../../components/LoadingSpinner'


const JobDetails = () => {
  const { user } = useAuth()
  const { jobId } = useParams()
  const navigate = useNavigate()

  const [jobDetails, setJobDetails] = useState(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [saving, setSaving] = useState(false)

  const getJobDetailsById = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get(API_PATHS.JOBS.GET_JOB_BY_ID(jobId),
        {
          params: {
            userId: user?._id || null
          }
        }
      )
      setJobDetails(response.data)
    } catch (error) {
      console.error('Error fetching job details:', error)
      toast.error('Failed to fetch job details')
    } finally {
      setLoading(false)
    }
  }

  const applyToJob = async () => {
    if (!user) {
      toast.error('Please login to apply for jobs')
      navigate('/login')
      return
    }

    try {
      setApplying(true)
      if(jobId){
        const response = await axiosInstance.post(API_PATHS.APPLICATIONS.APPLY_TO_JOB(jobId))
        toast.success('Application submitted successfully')
      }

      getJobDetailsById()
      
    } catch (error) {
      console.error('Error applying to job:', error)
      toast.error('Failed to apply to job')
    } finally {
      setApplying(false)
    }
  }

  // Save/unsave job
  const handleSaveJob = async () => {
    if (!user) {
      toast.error('Please login to save jobs')
      navigate('/login')
      return
    }

    try {
      setSaving(true)
      
      if (jobDetails.isSaved) {
        await axiosInstance.delete(API_PATHS.SAVED_JOBS.UNSAVE_JOB(jobId));
        toast.success('Job removed from saved jobs')
      } else {
        await axiosInstance.post(API_PATHS.SAVED_JOBS.SAVE_JOB(jobId));
        toast.success('Job saved successfully!')
      }
      
      // Update job state
      setJobDetails(prev => ({
        ...prev,
        isSaved: !prev.isSaved
      }))
      
    } catch (error) {
      console.error('Error saving job:', error)
      const errorMsg = error.response?.data?.message || 'Failed to save job. Please try again.'
      toast.error(errorMsg)
    } finally {
      setSaving(false)
    }
  }

  // Share job
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: jobDetails.title,
          text: `Check out this job opportunity: ${jobDetails.title} at ${jobDetails.company?.companyName}`,
          url: window.location.href,
        })
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(window.location.href)
        toast.success('Job link copied to clipboard!')
      }
    } catch (error) {
      console.error('Error sharing:', error)
      toast.error('Failed to share job')
    }
  }

  // Format salary
  const formatSalary = (min, max) => {
    const formatNumber = (num) => {
      if (num >= 1000) return `$${(num / 1000).toFixed(0)}k`
      return `$${num}`
    }
    return `${formatNumber(min)} - ${formatNumber(max)}`
  }
  useEffect(() => {
    if(jobId && user){
      getJobDetailsById()
    }
  }, [jobId, user])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-16">
          <LoadingSpinner />
        </div>
      </div>
    )
  }

  if (!jobDetails) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-16 px-4">
          <div className="max-w-4xl mx-auto py-16 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Job Not Found</h2>
            <p className="text-gray-600 mb-6">The job you are looking for does not exist.</p>
            <button
              onClick={() => navigate('/find-jobs')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Browse Jobs
            </button>
          </div>
        </div>
      </div>
    )
  }

  const canApply = user && user.role === 'jobseeker' && !jobDetails.applicationStatus

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <Navbar />
      
      <div className="pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <div className="mb-6 mt-6">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white/80 backdrop-blur-sm border border-white/20 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Jobs</span>
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="xl:col-span-3 space-y-6">
              {/* Job Header */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl hover:bg-white/80 transition-all duration-300">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-start space-x-4 mb-4">
                      {jobDetails.company?.companyLogo ? (
                        <img
                          src={jobDetails.company.companyLogo}
                          alt="Company Logo"
                          className="w-16 h-16 rounded-lg object-cover border border-white/20 shadow-md"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-white/50 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 shadow-md">
                          <Building2 className="w-8 h-8 text-gray-400" />
                        </div>
                      )}
                      
                      <div className="flex-1">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{jobDetails.title}</h1>
                        <div className="flex flex-wrap items-center gap-3 text-gray-600 mb-3">
                          <div className="flex items-center space-x-1 bg-white/50 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/20">
                            <Building2 className="w-4 h-4 text-blue-600" />
                            <span className="font-medium">{jobDetails.company?.companyName}</span>
                          </div>
                          <div className="flex items-center space-x-1 bg-white/50 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/20">
                            <MapPin className="w-4 h-4 text-green-600" />
                            <span>{jobDetails.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Job Meta */}
                    <div className="flex flex-wrap items-center gap-3 text-sm mb-4">
                      <div className="flex items-center space-x-1 bg-blue-50/80 backdrop-blur-sm px-2 py-1 rounded border border-blue-200/50">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span className="text-blue-800">Posted {moment(jobDetails.createdAt).fromNow()}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-green-500 " />
                        <span className={`px-2 py-1 rounded text-sm font-medium border backdrop-blur-sm ${
                          jobDetails.type === 'Full-time' ? 'bg-green-50/80 text-green-700 border-green-200/50' 
                          : jobDetails.type === 'Part-time' ? 'bg-yellow-50/80 text-yellow-700 border-yellow-200/50'
                          : jobDetails.type === 'Contract' ? 'bg-purple-50/80 text-purple-700 border-purple-200/50'
                          : 'bg-blue-50/80 text-blue-700 border-blue-200/50'
                        }`}>
                          {jobDetails.type}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Briefcase className="w-4 h-4 text-gray-500" />
                        <span className="px-2 py-1 bg-gray-50/80 backdrop-blur-sm text-gray-700 rounded text-sm font-medium border border-gray-200/50">
                          {jobDetails.category}
                        </span>
                      </div>

                      {jobDetails.applicationStatus && (
                        <StatusBadge status={jobDetails.applicationStatus} />
                      )}
                    </div>

                    {/* Salary */}
                    <div className="mt-4">
                      <div className="bg-green-50/80 backdrop-blur-sm border border-green-200/50 rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="w-5 h-5 text-green-600" />
                          <div>
                            <span className="text-2xl font-bold text-green-700">
                              {formatSalary(jobDetails.salaryMin, jobDetails.salaryMax)}
                            </span>
                            <span className="text-green-600 font-medium ml-1">/ month</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <button
                      onClick={handleShare}
                      className="p-2 bg-white/60 backdrop-blur-sm border border-white/30 rounded-lg hover:bg-white/80 hover:shadow-md transition-all duration-200"
                      title="Share Job"
                    >
                      <Share2 className="w-4 h-4 text-gray-600 hover:text-blue-600 transition-colors" />
                    </button>
                    
                    {user && (
                      <button
                        onClick={handleSaveJob}
                        disabled={saving}
                        className={`p-2 border rounded-lg backdrop-blur-sm transition-all duration-200 hover:shadow-md ${
                          jobDetails.isSaved 
                            ? 'bg-blue-50/80 border-blue-300/50 text-blue-600 hover:bg-blue-100/80' 
                            : 'bg-white/60 border-white/30 text-gray-600 hover:bg-white/80 hover:text-blue-600'
                        }`}
                        title={jobDetails.isSaved ? "Unsave Job" : "Save Job"}
                      >
                        <Bookmark className={`w-4 h-4 transition-colors ${jobDetails.isSaved ? 'fill-current' : ''}`} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Apply Button */}
                {canApply && (
                  <button
                    onClick={applyToJob}
                    disabled={applying}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-4 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    {applying ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Applying...</span>
                      </div>
                    ) : (
                      'Apply Now'
                    )}
                  </button>
                )}

                {jobDetails.applicationStatus && (
                  <div className="bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                      <span className="text-blue-800 font-medium">
                        You have already applied for this position
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Job Description */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl hover:bg-white/80 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-100/80 backdrop-blur-sm p-2 rounded-lg border border-blue-200/30">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Job Description</h2>
                </div>
                <div className="prose max-w-none">
                  <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                    {jobDetails.description}
                  </div>
                </div>
              </div>

              {/* Requirements */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl hover:bg-white/80 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-purple-100/80 backdrop-blur-sm p-2 rounded-lg border border-purple-200/30">
                    <CheckCircle className="w-5 h-5 text-purple-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Requirements</h2>
                </div>
                <div className="prose max-w-none">
                  <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                    {jobDetails.requirements}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Company Info */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 sticky top-24 hover:shadow-xl hover:bg-white/80 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-indigo-100/80 backdrop-blur-sm p-2 rounded-lg border border-indigo-200/30">
                    <Building2 className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">About the Company</h3>
                </div>
                
                <div className="flex items-center space-x-3 mb-4">
                  {jobDetails.company?.companyLogo ? (
                    <img
                      src={jobDetails.company.companyLogo}
                      alt="Company Logo"
                      className="w-12 h-12 rounded-lg object-cover border border-white/20 shadow-md"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-white/50 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 shadow-md">
                      <Building2 className="w-6 h-6 text-gray-400" />
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-gray-900">{jobDetails.company?.companyName}</h4>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <MapPin className="w-3 h-3" />
                      <p className="text-sm">{jobDetails.location}</p>
                    </div>
                  </div>
                </div>

                {jobDetails.company?.companyDescription && (
                  <div className="bg-gray-50/80 backdrop-blur-sm rounded-lg p-3 text-gray-700 text-sm leading-relaxed border border-gray-200/30">
                    {jobDetails.company.companyDescription}
                  </div>
                )}
              </div>

              {/* Job Summary */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl hover:bg-white/80 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-green-100/80 backdrop-blur-sm p-2 rounded-lg border border-green-200/30">
                    <Briefcase className="w-4 h-4 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Job Summary</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100/50">
                    <span className="text-gray-600">Job Type</span>
                    <span className={`px-2 py-1 rounded text-sm font-medium backdrop-blur-sm ${
                      jobDetails.type === 'Full-time' ? 'bg-green-50/80 text-green-700 border border-green-200/50' 
                      : jobDetails.type === 'Part-time' ? 'bg-yellow-50/80 text-yellow-700 border border-yellow-200/50'
                      : jobDetails.type === 'Contract' ? 'bg-purple-50/80 text-purple-700 border border-purple-200/50'
                      : 'bg-blue-50/80 text-blue-700 border border-blue-200/50'
                    }`}>{jobDetails.type}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-2 border-b border-gray-100/50">
                    <span className="text-gray-600">Category</span>
                    <span className="font-medium text-gray-900">{jobDetails.category}</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-b border-gray-100/50">
                    <span className="text-gray-600">Location</span>
                    <span className="font-medium text-gray-900">{jobDetails.location}</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-b border-gray-100/50">
                    <span className="text-gray-600">Salary</span>
                    <span className="font-medium text-green-600">
                      {formatSalary(jobDetails.salaryMin, jobDetails.salaryMax)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Posted</span>
                    <span className="font-medium text-gray-900">
                      {moment(jobDetails.createdAt).format('MMM DD, YYYY')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Apply Section for Mobile */}
              {canApply && (
                <div className="lg:hidden bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-4 hover:shadow-xl hover:bg-white/80 transition-all duration-300">
                  <button
                    onClick={applyToJob}
                    disabled={applying}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    {applying ? 'Applying...' : 'Apply Now'}
                  </button>
                </div>
              )}
            </div>
          </div>

          
        </div>
      </div>
    </div>
  )
}

export default JobDetails