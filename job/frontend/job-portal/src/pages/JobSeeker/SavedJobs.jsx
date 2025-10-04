import React from 'react'
import {
  ArrowLeft,
  Bookmark,
  Grid,
  List
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import { useEffect, useState } from 'react'
import Navbar from '../../components/layout/Navbar'
import JobCard from '../../components/cards/JobCard'
import toast from 'react-hot-toast'

const SavedJobs = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [savedJobList, setSavedJobList] = useState([])
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'

  const getSavedJobs = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.SAVED_JOBS.GET_SAVED_JOBS)
      // Extract the job data from the saved jobs
      const jobs = response.data.savedJobs?.map(savedJob => savedJob.job) || []
      setSavedJobList(jobs)
    } catch (error) {
      console.error('Error fetching saved jobs:', error)
      toast.error('Failed to fetch saved jobs')
    }
  }

  const handleUnsaveJob = async (jobId) => {
    try {
      await axiosInstance.delete(API_PATHS.SAVED_JOBS.UNSAVE_JOB(jobId));
      toast.success('Job unsaved successfully')
      getSavedJobs() // Refresh the list
    } catch (error) {
      console.error('Error unsaving job:', error)
      toast.error('Failed to unsave job')
    }
  }

  useEffect(() => {
    if (user) {
      getSavedJobs()
    }
  }, [user])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Saved Jobs</h1>
                <p className="text-gray-600 mt-2">
                  {savedJobList.length} job{savedJobList.length !== 1 ? 's' : ''} saved
                </p>
              </div>
              
              {/* View Mode Toggle */}
              <div className="flex items-center space-x-2 bg-white border border-gray-200 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Jobs List */}
          {savedJobList.length === 0 ? (
            <div className="text-center py-16">
              <Bookmark className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No saved jobs yet</h3>
              <p className="text-gray-600 mb-6">
                Start saving jobs you're interested in to see them here
              </p>
              <button
                onClick={() => navigate('/find-jobs')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Browse Jobs
              </button>
            </div>
          ) : (
            <div className={`${
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-4'
            }`}>
              {savedJobList.map((job) => (
                <JobCard
                  key={job._id}
                  job={job}
                  onClick={() => navigate(`/job/${job._id}`)}
                  onToggleSave={() => handleUnsaveJob(job._id)}
                  saved={true}
                  hideApply={false}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SavedJobs