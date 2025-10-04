import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../utils/axiosInstance'
import { API_PATHS } from '../utils/apiPaths'
import JobCard from './cards/JobCard'
import LoadingSpinner from './LoadingSpinner'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const RelatedJobs = ({ currentJobId, category, location }) => {
  const [relatedJobs, setRelatedJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    const fetchRelatedJobs = async () => {
      try {
        setLoading(true)
        
        const params = {
          category: category,
          location: location,
          limit: 3
        }
        
        if (user) {
          params.userId = user._id
        }

        const response = await axiosInstance.get(API_PATHS.JOBS.GET_ALL_JOBS, {
          params
        })
        
        // Filter out the current job
        const filteredJobs = response.data.jobs?.filter(job => job._id !== currentJobId) || []
        setRelatedJobs(filteredJobs.slice(0, 3))
        
      } catch (error) {
        console.error('Error fetching related jobs:', error)
      } finally {
        setLoading(false)
      }
    }

    if (currentJobId && (category || location)) {
      fetchRelatedJobs()
    }
  }, [currentJobId, category, location, user])

  // Apply to job
  const handleApply = async (jobId) => {
    if (!user) {
      toast.error('Please login to apply for jobs')
      navigate('/login')
      return
    }

    try {
      await axiosInstance.post(API_PATHS.APPLICATIONS.APPLY_TO_JOB(jobId))
      toast.success('Application submitted successfully!')
      
      // Update the job in the list
      setRelatedJobs(prev => 
        prev.map(job => 
          job._id === jobId 
            ? { ...job, applicationStatus: 'pending' }
            : job
        )
      )
    } catch (error) {
      console.error('Error applying to job:', error)
      const errorMsg = error.response?.data?.message || 'Failed to apply. Please try again.'
      toast.error(errorMsg)
    }
  }

  // Toggle save job
  const handleToggleSave = async (jobId, isSaved) => {
    if (!user) {
      toast.error('Please login to save jobs')
      navigate('/login')
      return
    }

    try {
      if (isSaved) {
        await axiosInstance.delete(`${API_PATHS.SAVED_JOBS.UNSAVE_JOB}/${jobId}`)
        toast.success('Job removed from saved jobs')
      } else {
        await axiosInstance.post(API_PATHS.SAVED_JOBS.SAVE_JOB, { jobId })
        toast.success('Job saved successfully!')
      }
      
      // Update the job in the list
      setRelatedJobs(prev => 
        prev.map(job => 
          job._id === jobId 
            ? { ...job, isSaved: !isSaved }
            : job
        )
      )
    } catch (error) {
      console.error('Error saving job:', error)
      toast.error('Failed to save job. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Jobs</h2>
        <LoadingSpinner />
      </div>
    )
  }

  if (relatedJobs.length === 0) {
    return null
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Jobs</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedJobs.map((job) => (
          <JobCard
            key={job._id}
            job={job}
            onClick={() => navigate(`/job/${job._id}`)}
            onApply={() => handleApply(job._id)}
            onToggleSave={() => handleToggleSave(job._id, job.isSaved)}
          />
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <button
          onClick={() => navigate('/find-jobs')}
          className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          View All Jobs →
        </button>
      </div>
    </div>
  )
}

export default RelatedJobs
