import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, X } from 'lucide-react';
import { RESUME_API_PATHS } from '../../utils/resumeApiPaths';
import axiosInstance from '../../../utils/axiosInstance';

const CreateResumeForm = ({ onClose, onSuccess }) => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  //Handle create resume
  const handleCreateResume = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Resume title is required.");
      return;
    }

    if (title.trim().length < 3) {
      setError("Resume title must be at least 3 characters long.");
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await axiosInstance.post(RESUME_API_PATHS.RESUME.CREATE, {
        title: title.trim()
      });
      
      if (response.data) {
        // Call success callback to refresh the resume list
        if (onSuccess) onSuccess();
        // Navigate to the edit page of the newly created resume
        navigate(`/resume/${response.data._id}`);
        // Close modal
        if (onClose) onClose();
      }
    } catch (error) {
      console.error("Error creating resume:", error);
      setError(error.response?.data?.message || "Failed to create resume. Please try again.");
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-auto overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Create New Resume</h3>
              <p className="text-purple-100 text-sm">Start building your professional resume</p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-6">
          <p className="text-gray-600 text-sm leading-relaxed">
            Give your resume a memorable title. You can customize all the details and sections later.
          </p>
        </div>

        <form onSubmit={handleCreateResume} className="space-y-4">
          <div>
            <label htmlFor="resumeTitle" className="block text-sm font-medium text-gray-700 mb-2">
              Resume Title *
            </label>
            <input 
              id="resumeTitle"
              type="text" 
              value={title} 
              onChange={({target}) => setTitle(target.value)} 
              placeholder="e.g., John Doe - Software Engineer" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-gray-900 placeholder-gray-400"
              disabled={loading}
              autoFocus
            />
            {error && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <span className="w-4 h-4 rounded-full bg-red-100 text-red-600 text-xs flex items-center justify-center mr-2">!</span>
                {error}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                disabled={loading}
              >
                Cancel
              </button>
            )}
            <button 
              type="submit" 
              className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              disabled={loading || !title.trim()}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  Create Resume
                </>
              )}
            </button>
          </div>
        </form>

        {/* Helper Text */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            After creation, you'll be redirected to the resume editor
          </p>
        </div>
      </div>
    </div>
  )
}

export default CreateResumeForm