import React, { useState, useEffect } from 'react';
import { X, Brain, Briefcase, Target, Clock, FileText, RefreshCw } from 'lucide-react';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';
import toast from 'react-hot-toast';

const EditSessionModal = ({ isOpen, onClose, onSuccess, sessionData }) => {
  const [formData, setFormData] = useState({
    role: '',
    topicToFocus: '',
    experience: '',
    description: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [regenerateQuestions, setRegenerateQuestions] = useState(false);

  const popularRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'React Developer',
    'Node.js Developer',
    'Data Scientist',
    'Product Manager',
    'UI/UX Designer',
    'DevOps Engineer',
    'Mobile Developer'
  ];

  const topicSuggestions = [
    'JavaScript Fundamentals',
    'React & Redux',
    'Node.js & Express',
    'Database Design',
    'System Design',
    'Data Structures',
    'Algorithms',
    'API Development',
    'Testing & QA',
    'Cloud Technologies'
  ];

  // Populate form when sessionData changes
  useEffect(() => {
    if (sessionData) {
      setFormData({
        role: sessionData.role || '',
        topicToFocus: sessionData.topicToFocus || '',
        experience: sessionData.experience || '',
        description: sessionData.description || ''
      });
    }
  }, [sessionData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.role || !formData.topicToFocus || !formData.experience) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Validate experience is a valid number
    const experienceNum = Number(formData.experience);
    if (isNaN(experienceNum) || experienceNum < 0 || experienceNum > 50) {
      toast.error('Please enter a valid number of years (0-50)');
      return;
    }

    setIsLoading(true);
    try {
      // Update the session
      const updateData = {
        ...formData,
        regenerateQuestions: regenerateQuestions,
        numberOfQuestions: 10 // Generate 10 questions if regenerating
      };

      const response = await axiosInstance.put(API_PATHS.SESSION.UPDATE(sessionData._id), updateData);
      
      if (regenerateQuestions) {
        toast.success('Session updated successfully with new questions generated!');
      } else {
        toast.success('Session updated successfully!');
      }
      
      onSuccess(response.data);
      onClose();
      
    } catch (error) {
      console.error('Error updating session:', error);
      toast.error(error.response?.data?.message || 'Failed to update session');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white/20 backdrop-blur-md flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Edit AI Session</h2>
              <p className="text-sm text-gray-500">Update your interview preparation session</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-6">
              {/* Role Field */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                  <Briefcase className="h-4 w-4" />
                  <span>Job Role *</span>
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => handleInputChange('role', e.target.value)}
                  placeholder="e.g., Frontend Developer, Data Scientist"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                
                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-2">Popular roles:</p>
                  <div className="flex flex-wrap gap-2">
                    {popularRoles.slice(0, 5).map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => handleInputChange('role', role)}
                        className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors"
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Topic Focus Field */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                  <Target className="h-4 w-4" />
                  <span>Topic to Focus *</span>
                </label>
                <input
                  type="text"
                  value={formData.topicToFocus}
                  onChange={(e) => handleInputChange('topicToFocus', e.target.value)}
                  placeholder="e.g., React Hooks, System Design, Algorithms"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                
                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-2">Suggested topics:</p>
                  <div className="flex flex-wrap gap-2">
                    {topicSuggestions.slice(0, 6).map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => handleInputChange('topicToFocus', topic)}
                        className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                  <Clock className="h-4 w-4" />
                  <span>Years of Experience *</span>
                </label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={formData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  placeholder="Enter years of experience (e.g., 3)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Description */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                  <FileText className="h-4 w-4" />
                  <span>Description (Optional)</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Any additional details about your preparation goals..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Regenerate Questions Option */}
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="regenerateQuestions"
                    checked={regenerateQuestions}
                    onChange={(e) => setRegenerateQuestions(e.target.checked)}
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <div className="flex-1">
                    <label htmlFor="regenerateQuestions" className="flex items-center space-x-2 text-sm font-medium text-blue-900 cursor-pointer">
                      <RefreshCw className="h-4 w-4" />
                      <span>Regenerate Interview Questions</span>
                    </label>
                    <p className="text-xs text-blue-700 mt-1">
                      Check this option to generate new questions based on your updated session details. 
                      This will replace all existing questions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-6">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>{regenerateQuestions ? 'Updating & Generating...' : 'Updating...'}</span>
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4" />
                    <span>Update Session</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditSessionModal;
