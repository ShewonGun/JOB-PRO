import React from 'react';
import { Brain, Calendar, HelpCircle, Trash2, Eye, Edit3 } from 'lucide-react';

const AiSummaryCard = ({ 
  colors, 
  role, 
  topicToFocus, 
  experience, 
  questions, 
  description, 
  lastUpdated, 
  onSelect, 
  onDelete,
  onEdit 
}) => {
  // Generate a consistent but varied background color based on the role or a hash
  const getCardBackground = () => {
    const colorVariants = [
      'bg-blue-50',
      'bg-green-50', 
      'bg-purple-50',
      'bg-orange-50',
      'bg-pink-50',
      'bg-indigo-50',
      'bg-teal-50',
      'bg-yellow-50'
    ];
    
    // Create a simple hash from role to ensure consistent colors
    const hash = role ? role.split('').reduce((a, b) => a + b.charCodeAt(0), 0) : 0;
    return colorVariants[hash % colorVariants.length];
  };

  const getIconBackground = () => {
    const iconVariants = [
      { bg: 'bg-blue-100', text: 'text-blue-600' },
      { bg: 'bg-green-100', text: 'text-green-600' },
      { bg: 'bg-purple-100', text: 'text-purple-600' },
      { bg: 'bg-orange-100', text: 'text-orange-600' },
      { bg: 'bg-pink-100', text: 'text-pink-600' },
      { bg: 'bg-indigo-100', text: 'text-indigo-600' },
      { bg: 'bg-teal-100', text: 'text-teal-600' },
      { bg: 'bg-yellow-100', text: 'text-yellow-600' }
    ];
    
    const hash = role ? role.split('').reduce((a, b) => a + b.charCodeAt(0), 0) : 0;
    return iconVariants[hash % iconVariants.length];
  };

  const cardBg = getCardBackground();
  const iconStyle = getIconBackground();

  return (
    <div className={`relative ${cardBg} border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200 group`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className={`h-12 w-12 ${iconStyle.bg} rounded-lg flex items-center justify-center`}>
          <Brain className={`h-6 w-6 ${iconStyle.text}`} />
        </div>
        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={onEdit}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Edit Session"
          >
            <Edit3 className="h-4 w-4 text-gray-600" />
          </button>
          <button
            onClick={onDelete}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Delete Session"
          >
            <Trash2 className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Role & Topic */}
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-1 truncate">
          {role || 'AI Interview Session'}
        </h3>
        <p className="text-gray-600 text-sm truncate">
          Focus: {topicToFocus || 'General Interview'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <HelpCircle className="h-4 w-4 text-gray-500" />
            <span className="text-gray-500 text-xs font-medium">Questions</span>
          </div>
          <p className="text-gray-900 font-semibold text-lg">{questions}</p>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Calendar className="h-4 w-4 text-gray-500" />
            <span className="text-gray-500 text-xs font-medium">Experience</span>
          </div>
          <p className="text-gray-900 font-semibold text-lg">
            {experience} {experience == 1 ? 'year' : 'years'}
          </p>
        </div>
      </div>

      {/* Description */}
      {description && (
        <div className="mb-4">
          <p className="text-gray-700 text-sm line-clamp-2">
            {description}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <Calendar className="h-3 w-3 text-gray-400" />
          <span className="text-gray-500 text-xs">
            {lastUpdated || 'Recently updated'}
          </span>
        </div>
        <button
          onClick={onSelect}
          className="flex items-center space-x-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          <Eye className="h-4 w-4" />
          <span className="text-sm font-medium">View</span>
        </button>
      </div>
    </div>
  );
};

export default AiSummaryCard;