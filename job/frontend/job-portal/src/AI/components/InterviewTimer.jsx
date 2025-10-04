import React from 'react';
import { Clock, Play, Pause, RotateCcw } from 'lucide-react';

const InterviewTimer = ({ 
  time, 
  isRunning, 
  onToggle, 
  onReset, 
  targetTime = null,
  size = 'default' 
}) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    if (!targetTime) return 0;
    return Math.min((time / targetTime) * 100, 100);
  };

  const getTimeColor = () => {
    if (!targetTime) return 'text-blue-600';
    const percentage = (time / targetTime) * 100;
    if (percentage <= 50) return 'text-green-600';
    if (percentage <= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const sizeClasses = {
    small: 'text-lg',
    default: 'text-2xl',
    large: 'text-3xl'
  };

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Timer</span>
        </div>
        <div className="flex space-x-1">
          <button
            onClick={onToggle}
            className={`p-1 rounded transition-colors ${
              isRunning 
                ? 'text-red-600 hover:bg-red-50' 
                : 'text-green-600 hover:bg-green-50'
            }`}
            title={isRunning ? 'Pause' : 'Start'}
          >
            {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button
            onClick={onReset}
            className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded transition-colors"
            title="Reset"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="text-center">
        <div className={`font-mono ${sizeClasses[size]} font-bold ${getTimeColor()}`}>
          {formatTime(time)}
        </div>
        
        {targetTime && (
          <>
            <div className="text-xs text-gray-500 mt-1">
              Target: {formatTime(targetTime)}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
              <div
                className={`h-1 rounded-full transition-all duration-300 ${
                  getProgressPercentage() <= 50 ? 'bg-green-500' :
                  getProgressPercentage() <= 80 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${getProgressPercentage()}%` }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InterviewTimer;
