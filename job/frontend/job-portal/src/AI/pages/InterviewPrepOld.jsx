import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight,
  Copy,
  Check,
  Code,
  Terminal,
  FileText,
  Eye,
  EyeOff
} from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/LoadingSpinner';

const InterviewPrep = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  // Core state
  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showAnswer, setShowAnswer] = useState(false);
  const [copiedCode, setCopiedCode] = useState({});

  // Current question
  const currentQuestion = questions[currentQuestionIndex];

  // Fetch session data
  const fetchSessionData = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`${API_PATHS.SESSIONS}/${sessionId}`);
      const sessionData = response.data;
      
      setSession(sessionData);
      setQuestions(sessionData.questions || []);
    } catch (error) {
      console.error('Error fetching session:', error);
      toast.error('Failed to load session');
      navigate('/ai-dashboard');
    } finally {
      setLoading(false);
    }
  };

  // Load session data on mount
  useEffect(() => {
    if (sessionId) {
      fetchSessionData();
    }
  }, [sessionId]);

  // Navigation functions
  const goToQuestion = (index) => {
    setCurrentQuestionIndex(index);
    setShowAnswer(false);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      goToQuestion(currentQuestionIndex + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      goToQuestion(currentQuestionIndex - 1);
    }
  };

  // Code block utilities
  const detectLanguage = (code) => {
    if (code.includes('function') || code.includes('const') || code.includes('let') || code.includes('=>')) return 'javascript';
    if (code.includes('def ') || code.includes('import ') || code.includes('print(')) return 'python';
    if (code.includes('public class') || code.includes('System.out')) return 'java';
    if (code.includes('#include') || code.includes('cout')) return 'cpp';
    if (code.includes('SELECT') || code.includes('FROM')) return 'sql';
    return 'text';
  };

  const copyToClipboard = async (text, codeId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(prev => ({ ...prev, [codeId]: true }));
      setTimeout(() => {
        setCopiedCode(prev => ({ ...prev, [codeId]: false }));
      }, 2000);
      toast.success('Code copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy code');
    }
  };

  const extractCodeBlocks = (text) => {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    const inlineCodeRegex = /`([^`]+)`/g;
    
    let result = text;
    let codeBlocks = [];
    let match;
    
    // Extract multiline code blocks
    while ((match = codeBlockRegex.exec(text)) !== null) {
      const language = match[1] || 'text';
      const code = match[2].trim();
      const id = `code-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      codeBlocks.push({
        id,
        language,
        code,
        fullMatch: match[0],
        isMultiline: true
      });
    }
    
    return { text: result, codeBlocks };
  };

  // Creative Code Block Component
  const CreativeCodeBlock = ({ language, code, id, isMultiline = true }) => {
    const languageColors = {
      javascript: { bg: 'bg-yellow-50', border: 'border-yellow-200', accent: 'bg-yellow-500' },
      python: { bg: 'bg-blue-50', border: 'border-blue-200', accent: 'bg-blue-500' },
      java: { bg: 'bg-red-50', border: 'border-red-200', accent: 'bg-red-500' },
      cpp: { bg: 'bg-purple-50', border: 'border-purple-200', accent: 'bg-purple-500' },
      sql: { bg: 'bg-green-50', border: 'border-green-200', accent: 'bg-green-500' },
      text: { bg: 'bg-gray-50', border: 'border-gray-200', accent: 'bg-gray-500' }
    };

    const colors = languageColors[language] || languageColors.text;
    const isCopied = copiedCode[id];

    const languageIcons = {
      javascript: <FileText className="h-4 w-4" />,
      python: <Terminal className="h-4 w-4" />,
      java: <Code className="h-4 w-4" />,
      cpp: <Terminal className="h-4 w-4" />,
      sql: <FileText className="h-4 w-4" />,
      text: <FileText className="h-4 w-4" />
    };

    if (!isMultiline) {
      return (
        <span className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm font-mono">
          {code}
        </span>
      );
    }

    return (
      <div className={`${colors.bg} ${colors.border} border-2 rounded-xl overflow-hidden my-4 shadow-sm`}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className={`${colors.accent} w-3 h-3 rounded-full`}></div>
            <div className="flex items-center space-x-2">
              {languageIcons[language]}
              <span className="text-sm font-semibold text-gray-700 capitalize">
                {language === 'cpp' ? 'C++' : language}
              </span>
            </div>
          </div>
          
          <button
            onClick={() => copyToClipboard(code, id)}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
              isCopied 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isCopied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code Content */}
        <div className="p-4">
          <pre className="text-sm overflow-x-auto">
            <code className="font-mono text-gray-800 leading-relaxed whitespace-pre-wrap">
              {code}
            </code>
          </pre>
        </div>

        {/* Footer with language info */}
        <div className="px-4 py-2 bg-white border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Lines: {code.split('\n').length}</span>
            <span>Characters: {code.length}</span>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced content renderer
  const renderContent = (text) => {
    if (!text) return null;
    
    const { codeBlocks } = extractCodeBlocks(text);
    
    // If no code blocks found, just render as normal text with inline code support
    if (codeBlocks.length === 0) {
      const textWithInlineCode = text.replace(/`([^`]+)`/g, (match, code) => {
        return `<span class="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm font-mono">${code}</span>`;
      });
      
      return (
        <div 
          className="text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: textWithInlineCode }}
        />
      );
    }
    
    let renderedText = text;
    
    // Replace code blocks with placeholders first
    codeBlocks.forEach((block, index) => {
      renderedText = renderedText.replace(block.fullMatch, `__CODE_BLOCK_${index}__`);
    });

    // Handle inline code
    renderedText = renderedText.replace(/`([^`]+)`/g, (match, code) => {
      return `<span class="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm font-mono">${code}</span>`;
    });

    // Split by code block placeholders
    const parts = renderedText.split(/__CODE_BLOCK_(\d+)__/);
    
    return (
      <div>
        {parts.map((part, index) => {
          if (part.match(/^\d+$/)) {
            // This is a code block index
            const blockIndex = parseInt(part);
            const block = codeBlocks[blockIndex];
            if (block) {
              return (
                <CreativeCodeBlock
                  key={`code-${index}`}
                  language={block.language}
                  code={block.code}
                  id={block.id}
                  isMultiline={block.isMultiline}
                />
              );
            }
            return null;
          } else if (part.trim()) {
            // Regular text content
            return (
              <div 
                key={`text-${index}`}
                className="text-gray-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: part }}
              />
            );
          }
          return null;
        })}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Brain className="h-16 w-16 mx-auto mb-4 text-blue-600 animate-pulse" />
          <p className="text-gray-600 text-lg">Loading your interview session...</p>
        </div>
      </div>
    );
  }

  if (!session || questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Questions Available</h2>
          <p className="text-gray-600 mb-6">This session doesn't have any questions yet.</p>
          <button
            onClick={() => navigate('/ai-dashboard')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/ai-dashboard')}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Dashboard</span>
              </button>
              <div className="h-6 w-px bg-gray-300"></div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{session.role}</h1>
                <p className="text-sm text-gray-500">{session.topicToFocus}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Mode Selector */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                {['study', 'practice', 'timed'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setInterviewMode(mode)}
                    className={`px-3 py-1 text-sm rounded-md transition-colors capitalize ${
                      interviewMode === mode
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
              {/* Progress */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm text-gray-500">
                    {completedQuestions.size}/{questions.length}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${getProgressPercentage()}%` }}
                  ></div>
                </div>
              </div>

              {/* Timer */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Timer</span>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => setIsTimerRunning(!isTimerRunning)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      {isTimerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => setTimer(0)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="text-2xl font-mono text-center text-blue-600">
                  {formatTime(timer)}
                </div>
                {interviewMode === 'timed' && (
                  <div className="text-xs text-center text-gray-500 mt-1">
                    Target: {formatTime(timePerQuestion)}
                  </div>
                )}
              </div>

              {/* Session Stats */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Session Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Experience:</span>
                    <span>{session.experience} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Questions:</span>
                    <span>{questions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Pinned:</span>
                    <span>{pinnedQuestions.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Avg Time:</span>
                    <span>{formatTime(sessionStats.averageTimePerQuestion || 0)}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-2">
                <button
                  onClick={shuffleQuestions}
                  className="w-full flex items-center justify-center space-x-2 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <Shuffle className="h-4 w-4" />
                  <span>Shuffle Questions</span>
                </button>
                <button
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="w-full flex items-center justify-center space-x-2 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <Lightbulb className="h-4 w-4" />
                  <span>{showAnswer ? 'Hide' : 'Show'} Answer</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm">
              {/* Question Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${getDifficultyColor(currentQuestionIndex)}`}></div>
                  <span className="text-lg font-semibold text-gray-900">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  {pinnedQuestions.has(currentQuestion._id) && (
                    <Pin className="h-4 w-4 text-yellow-500" />
                  )}
                  {completedQuestions.has(currentQuestion._id) && (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => togglePin(currentQuestion._id)}
                    className={`p-2 rounded-lg transition-colors ${
                      pinnedQuestions.has(currentQuestion._id)
                        ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200'
                        : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
                    }`}
                    title={pinnedQuestions.has(currentQuestion._id) ? 'Unpin' : 'Pin question'}
                  >
                    {pinnedQuestions.has(currentQuestion._id) ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Question Content */}
              <div className="p-8">
                <div className="mb-8">
                  <div className="text-2xl font-semibold text-gray-900 mb-4 leading-relaxed">
                    {renderContent(currentQuestion.question)}
                  </div>
                </div>

                {/* Answer Section */}
                {showAnswer && (
                  <div className="bg-blue-50 rounded-xl p-6 mb-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <Lightbulb className="h-5 w-5 text-blue-600" />
                      <h3 className="text-lg font-semibold text-blue-900">Suggested Answer</h3>
                    </div>
                    <div className="text-gray-800 leading-relaxed">
                      {renderContent(currentQuestion.answer)}
                    </div>
                  </div>
                )}

                {/* Notes Section */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <StickyNote className="h-4 w-4 text-gray-500" />
                    <label className="text-sm font-medium text-gray-700">Your Notes</label>
                  </div>
                  <textarea
                    value={userNotes[currentQuestion._id] || ''}
                    onChange={(e) => setUserNotes(prev => ({ ...prev, [currentQuestion._id]: e.target.value }))}
                    onBlur={(e) => updateNote(currentQuestion._id, e.target.value)}
                    placeholder="Add your thoughts, key points, or personal insights about this question..."
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={4}
                  />
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <button
                    onClick={previousQuestion}
                    disabled={currentQuestionIndex === 0}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center space-x-4">
                    {!completedQuestions.has(currentQuestion._id) && (
                      <button
                        onClick={() => markQuestionCompleted(currentQuestion._id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span>Mark Complete</span>
                      </button>
                    )}
                    
                    <button
                      onClick={() => setShowAnswer(!showAnswer)}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Lightbulb className="h-4 w-4" />
                      <span>{showAnswer ? 'Hide' : 'Show'} Answer</span>
                    </button>
                  </div>

                  <button
                    onClick={nextQuestion}
                    disabled={currentQuestionIndex === questions.length - 1}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Question Overview */}
            <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">All Questions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {questions.map((question, index) => (
                  <button
                    key={question._id}
                    onClick={() => goToQuestion(index)}
                    className={`p-4 text-left rounded-lg border-2 transition-all ${
                      index === currentQuestionIndex
                        ? 'border-blue-500 bg-blue-50'
                        : completedQuestions.has(question._id)
                        ? 'border-green-200 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Q{index + 1}</span>
                      <div className="flex space-x-1">
                        {pinnedQuestions.has(question._id) && (
                          <Pin className="h-3 w-3 text-yellow-500" />
                        )}
                        {completedQuestions.has(question._id) && (
                          <CheckCircle className="h-3 w-3 text-green-500" />
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-800 line-clamp-2">
                      {question.question}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrep;