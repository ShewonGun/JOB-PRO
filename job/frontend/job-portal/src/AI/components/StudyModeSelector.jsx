import React from 'react';
import { 
  BookOpen, 
  Target, 
  Clock, 
  Zap, 
  Brain,
  Shuffle
} from 'lucide-react';

const StudyModeSelector = ({ 
  currentMode, 
  onModeChange, 
  onShuffle,
  questionCount,
  completedCount 
}) => {
  const modes = [
    {
      id: 'study',
      name: 'Study Mode',
      description: 'Take your time to learn and understand each question',
      icon: BookOpen,
      color: 'blue',
      features: ['No time pressure', 'Detailed answers', 'Take notes']
    },
    {
      id: 'practice',
      name: 'Practice Mode',
      description: 'Simulate interview conditions with guided practice',
      icon: Target,
      color: 'green',
      features: ['Structured practice', 'Progress tracking', 'Self-paced']
    },
    {
      id: 'timed',
      name: 'Timed Mode',
      description: 'Challenge yourself with time constraints',
      icon: Clock,
      color: 'orange',
      features: ['Time pressure', 'Real interview feel', 'Performance metrics']
    }
  ];

  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      activeBg: 'bg-blue-100',
      activeBorder: 'border-blue-500',
      text: 'text-blue-700',
      activeText: 'text-blue-800',
      icon: 'text-blue-600'
    },
    green: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      activeBg: 'bg-green-100',
      activeBorder: 'border-green-500',
      text: 'text-green-700',
      activeText: 'text-green-800',
      icon: 'text-green-600'
    },
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      activeBg: 'bg-orange-100',
      activeBorder: 'border-orange-500',
      text: 'text-orange-700',
      activeText: 'text-orange-800',
      icon: 'text-orange-600'
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Study Mode</h3>
          <p className="text-sm text-gray-500">Choose how you want to practice</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={onShuffle}
            className="flex items-center space-x-2 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Shuffle className="h-4 w-4" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Session Progress</span>
          <span className="text-sm text-gray-500">{completedCount}/{questionCount} completed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${questionCount > 0 ? (completedCount / questionCount) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* Mode Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {modes.map((mode) => {
          const isActive = currentMode === mode.id;
          const colors = colorClasses[mode.color];
          const Icon = mode.icon;

          return (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id)}
              className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                isActive
                  ? `${colors.activeBg} ${colors.activeBorder}`
                  : `${colors.bg} ${colors.border} hover:${colors.activeBg}`
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className={`p-2 rounded-lg ${isActive ? colors.activeBg : 'bg-white'}`}>
                  <Icon className={`h-5 w-5 ${colors.icon}`} />
                </div>
                <div>
                  <h4 className={`font-semibold ${isActive ? colors.activeText : colors.text}`}>
                    {mode.name}
                  </h4>
                  {isActive && (
                    <span className="text-xs bg-white px-2 py-0.5 rounded-full text-gray-600">
                      Active
                    </span>
                  )}
                </div>
              </div>
              
              <p className={`text-sm mb-3 ${colors.text}`}>
                {mode.description}
              </p>
              
              <div className="space-y-1">
                {mode.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-current' : colors.icon.replace('text-', 'bg-')}`} />
                    <span className={`text-xs ${colors.text}`}>{feature}</span>
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Brain className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Questions</span>
          </div>
          <div className="text-xl font-bold text-gray-900">{questionCount}</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Target className="h-4 w-4 text-green-500" />
            <span className="text-sm font-medium text-gray-700">Completed</span>
          </div>
          <div className="text-xl font-bold text-green-600">{completedCount}</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Zap className="h-4 w-4 text-orange-500" />
            <span className="text-sm font-medium text-gray-700">Remaining</span>
          </div>
          <div className="text-xl font-bold text-orange-600">{questionCount - completedCount}</div>
        </div>
      </div>
    </div>
  );
};

export default StudyModeSelector;
