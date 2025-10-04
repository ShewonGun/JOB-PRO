import React, { useState } from 'react';
import { X, Brain, Briefcase, Target, Clock, FileText } from 'lucide-react';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';
import toast from 'react-hot-toast';

const CreateSessionModal = ({ isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    role: '',
    topicToFocus: '',
    experience: '',
    description: ''
  });
  const [isLoading, setIsLoading] = useState(false);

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
      // First, generate interview questions
      const questionsResponse = await axiosInstance.post(API_PATHS.AI.GENERATE_QUESTIONS, {
        role: formData.role,
        experience: formData.experience,
        topicToFocus: formData.topicToFocus,
        numberOfQuestions: 10 // Generate 10 questions by default
      });

      console.log('Questions generated:', questionsResponse.data);

      // Prepare the session data with generated questions
      const sessionData = {
        ...formData,
        questions: questionsResponse.data.questions || []
      };

      // Create the session with questions
      const response = await axiosInstance.post(API_PATHS.SESSION.CREATE, sessionData);
      toast.success('AI Session created successfully with interview questions!');
      onSuccess(response.data);
      onClose();
      
      // Reset form
      setFormData({
        role: '',
        topicToFocus: '',
        experience: '',
        description: ''
      });
    } catch (error) {
      console.error('Error creating session:', error);
      if (error.message?.includes('generate-questions')) {
        toast.error('Failed to generate questions. Please try again.');
      } else {
        toast.error(error.response?.data?.message || 'Failed to create session');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-white/10 backdrop-blur-sm transition-all duration-300"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Create AI Interview Session</h2>
                <p className="text-sm text-gray-600">Set up your personalized interview preparation</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-6">
              {/* Role Selection */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                  <Briefcase className="h-4 w-4" />
                  <span>Target Role *</span>
                </label>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    placeholder="Enter the role you're preparing for..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="flex flex-wrap gap-2">
                    {popularRoles.map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => handleInputChange('role', role)}
                        className="px-3 py-1 bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-700 rounded-full text-sm transition-colors"
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Topic Focus */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                  <Target className="h-4 w-4" />
                  <span>Focus Topic *</span>
                </label>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={formData.topicToFocus}
                    onChange={(e) => handleInputChange('topicToFocus', e.target.value)}
                    placeholder="What topic do you want to focus on?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="flex flex-wrap gap-2">
                    {topicSuggestions.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => handleInputChange('topicToFocus', topic)}
                        className="px-3 py-1 bg-gray-100 hover:bg-purple-100 text-gray-700 hover:text-purple-700 rounded-full text-sm transition-colors"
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
                  placeholder="Add any specific notes or requirements for your interview preparation..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-4 mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>Generating Questions...</span>
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4" />
                    <span>Create Session</span>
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

export default CreateSessionModal;
