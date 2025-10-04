import React from 'react';
import { 
  Target, 
  Clock, 
  CheckCircle, 
  Pin, 
  TrendingUp, 
  Award,
  Brain
} from 'lucide-react';

const SessionStats = ({ 
  session, 
  progress, 
  timeSpent, 
  averageTime, 
  pinnedCount, 
  completedCount,
  totalQuestions 
}) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPerformanceLevel = () => {
    if (progress >= 90) return { label: 'Excellent', color: 'text-green-600', icon: Award };
    if (progress >= 70) return { label: 'Good', color: 'text-blue-600', icon: TrendingUp };
    if (progress >= 50) return { label: 'Average', color: 'text-yellow-600', icon: Target };
    return { label: 'Starting', color: 'text-gray-600', icon: Brain };
  };

  const performance = getPerformanceLevel();
  const PerformanceIcon = performance.icon;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Session Overview</h3>
      
      {/* Session Info */}
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Brain className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{session.role}</h4>
            <p className="text-sm text-gray-500">{session.topicToFocus}</p>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          Experience Level: <span className="font-medium">{session.experience} years</span>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
          <span className="text-sm text-gray-500">{completedCount}/{totalQuestions}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-500">{progress.toFixed(1)}% Complete</span>
          <div className={`flex items-center space-x-1 ${performance.color}`}>
            <PerformanceIcon className="h-3 w-3" />
            <span className="text-xs font-medium">{performance.label}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Time Spent</span>
          </div>
          <div className="text-xl font-bold text-blue-600">{formatTime(timeSpent)}</div>
          <div className="text-xs text-blue-700">
            Avg: {formatTime(averageTime)}
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-green-900">Completed</span>
          </div>
          <div className="text-xl font-bold text-green-600">{completedCount}</div>
          <div className="text-xs text-green-700">
            {totalQuestions - completedCount} remaining
          </div>
        </div>

        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Pin className="h-4 w-4 text-yellow-600" />
            <span className="text-sm font-medium text-yellow-900">Pinned</span>
          </div>
          <div className="text-xl font-bold text-yellow-600">{pinnedCount}</div>
          <div className="text-xs text-yellow-700">
            Important questions
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-900">Accuracy</span>
          </div>
          <div className="text-xl font-bold text-purple-600">
            {totalQuestions > 0 ? Math.round((completedCount / totalQuestions) * 100) : 0}%
          </div>
          <div className="text-xs text-purple-700">
            Completion rate
          </div>
        </div>
      </div>

      {/* Session Description */}
      {session.description && (
        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Session Notes</h4>
          <p className="text-sm text-gray-600 leading-relaxed">{session.description}</p>
        </div>
      )}
    </div>
  );
};

export default SessionStats;
