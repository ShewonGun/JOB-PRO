import React, { useState } from 'react';
import { 
  Pin, 
  PinOff, 
  CheckCircle, 
  Lightbulb, 
  StickyNote, 
  Eye,
  EyeOff,
  BookmarkCheck
} from 'lucide-react';

const QuestionCard = ({
  question,
  questionNumber,
  isActive = false,
  isPinned = false,
  isCompleted = false,
  showAnswer = false,
  userNote = '',
  onPin,
  onComplete,
  onToggleAnswer,
  onNoteUpdate,
  onSelect,
  difficulty = 'medium'
}) => {
  const [noteText, setNoteText] = useState(userNote);
  const [isNoteExpanded, setIsNoteExpanded] = useState(false);

  const difficultyColors = {
    easy: 'bg-green-500',
    medium: 'bg-yellow-500',
    hard: 'bg-orange-500',
    expert: 'bg-red-500'
  };

  const handleNoteBlur = () => {
    if (noteText !== userNote) {
      onNoteUpdate(noteText);
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border-2 transition-all duration-200 ${
      isActive ? 'border-blue-500 shadow-lg' : 'border-gray-200 hover:border-gray-300'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${difficultyColors[difficulty]}`} />
          <span className="font-semibold text-gray-900">Question {questionNumber}</span>
          <div className="flex items-center space-x-1">
            {isPinned && <Pin className="h-4 w-4 text-yellow-500" />}
            {isCompleted && <CheckCircle className="h-4 w-4 text-green-500" />}
          </div>
        </div>
        
        <div className="flex items-center space-x-1">
          <button
            onClick={() => onPin()}
            className={`p-1.5 rounded-lg transition-colors ${
              isPinned
                ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200'
                : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
            }`}
            title={isPinned ? 'Unpin' : 'Pin question'}
          >
            {isPinned ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
          </button>
          
          <button
            onClick={() => onToggleAnswer()}
            className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
            title={showAnswer ? 'Hide answer' : 'Show answer'}
          >
            {showAnswer ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Question Content */}
      <div className="p-6">
        <h3 
          className="text-lg font-semibold text-gray-900 mb-4 leading-relaxed cursor-pointer hover:text-blue-600 transition-colors"
          onClick={() => onSelect()}
        >
          {question.question}
        </h3>

        {/* Answer Section */}
        {showAnswer && (
          <div className="bg-blue-50 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 mb-3">
              <Lightbulb className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Suggested Answer</span>
            </div>
            <div className="text-gray-800 text-sm leading-relaxed">
              {question.answer}
            </div>
          </div>
        )}

        {/* Notes Section */}
        <div className="mb-4">
          <button
            onClick={() => setIsNoteExpanded(!isNoteExpanded)}
            className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900 mb-2"
          >
            <StickyNote className="h-4 w-4" />
            <span>Notes</span>
            {userNote && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Has notes</span>}
          </button>
          
          {(isNoteExpanded || userNote) && (
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              onBlur={handleNoteBlur}
              placeholder="Add your thoughts about this question..."
              className="w-full p-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={3}
            />
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => onSelect()}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Practice this question →
          </button>
          
          {!isCompleted && (
            <button
              onClick={() => onComplete()}
              className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
            >
              <BookmarkCheck className="h-3 w-3" />
              <span>Mark Complete</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
