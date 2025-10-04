import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Brain,
  Clock,
  Target,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Shuffle,
  Copy,
  Check,
  Code,
  Terminal,
  FileText,
} from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import toast from 'react-hot-toast';

const InterviewPrep = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const [interviewMode, setInterviewMode] = useState('study');
  const [showAnswer, setShowAnswer] = useState(true);
  const [completedQuestionsStudy, setCompletedQuestionsStudy] = useState(new Set());
  const [completedQuestionsTimed, setCompletedQuestionsTimed] = useState(new Set());
  const [copiedCode, setCopiedCode] = useState({});

  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timePerQuestion] = useState(120);

  const [sessionStats, setSessionStats] = useState({
    totalTime: 0,
    questionsCompleted: 0,
    averageTimePerQuestion: 0,
    startTime: null,
  });

  // Fetch session data
  const fetchSessionData = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(API_PATHS.SESSION.GET_ONE(sessionId));
      if (res.data.success) {
        setSession(res.data.session);
        setQuestions(res.data.session.questions || []);
      }
    } catch {
      toast.error('Failed to load session');
      navigate('/ai-dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sessionId) fetchSessionData();
  }, [sessionId]);

  // Timer
  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => setTimer((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Handle mode changes
  useEffect(() => {
    if (interviewMode === 'study') {
      setShowAnswer(true);
      setIsTimerRunning(false);
    } else if (interviewMode === 'timed') {
      setShowAnswer(false);
      setIsTimerRunning(true);
    }
  }, [interviewMode]);

  const goToQuestion = (i) => {
    if (i >= 0 && i < questions.length) {
      setCurrentQuestionIndex(i);
      if (interviewMode === 'timed') {
        setShowAnswer(false);
        setIsTimerRunning(true);
      }
    }
  };
  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      goToQuestion(currentQuestionIndex + 1);
    }
  };
  const previousQuestion = () => goToQuestion(currentQuestionIndex - 1);

  const shuffleQuestions = () => {
    setQuestions([...questions].sort(() => Math.random() - 0.5));
    setCurrentQuestionIndex(0);
    toast.success('Questions shuffled!');
  };

  // Helper functions to get current completed questions based on mode
  const getCurrentCompletedQuestions = () => {
    return interviewMode === 'study' ? completedQuestionsStudy : completedQuestionsTimed;
  };

  const setCurrentCompletedQuestions = (updateFn) => {
    if (interviewMode === 'study') {
      setCompletedQuestionsStudy(updateFn);
    } else {
      setCompletedQuestionsTimed(updateFn);
    }
  };

  const markQuestionCompleted = (id) => {
    setCurrentCompletedQuestions((prev) => new Set([...prev, id]));
    // Only update session stats in timed mode
    if (interviewMode === 'timed') {
      setSessionStats((prev) => ({
        ...prev,
        questionsCompleted: prev.questionsCompleted + 1,
        totalTime: prev.totalTime + timer,
        averageTimePerQuestion: (prev.totalTime + timer) / (prev.questionsCompleted + 1),
      }));
    }
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  const getProgressPercentage = () => {
    const completedQuestions = getCurrentCompletedQuestions();
    return questions.length > 0 ? (completedQuestions.size / questions.length) * 100 : 0;
  };

  // Generate dynamic colors based on session role (same logic as AiSummaryCard)
  const getHeaderBackground = () => {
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
    
    const hash = session?.role ? session.role.split('').reduce((a, b) => a + b.charCodeAt(0), 0) : 0;
    return colorVariants[hash % colorVariants.length];
  };

  const getMainBackground = () => {
    if (!session?.role) return 'bg-gray-25';
    
    // Use the same logic as header but return the actual background class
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
    
    const hash = session.role.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    return colorVariants[hash % colorVariants.length];
  };

  const getIconColors = () => {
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
    
    const hash = session?.role ? session.role.split('').reduce((a, b) => a + b.charCodeAt(0), 0) : 0;
    return iconVariants[hash % iconVariants.length];
  };

  const currentQuestion = questions[currentQuestionIndex];

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
        <Brain className="h-12 w-12 text-blue-500 animate-pulse" />
        <p className="mt-2 text-gray-600">Loading your interview session...</p>
      </div>
    );
  }

  if (!session || questions.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
        <AlertCircle className="h-12 w-12 text-gray-400" />
        <h2 className="text-xl font-bold mt-4">No Questions Available</h2>
        <button
          onClick={() => navigate('/ai-dashboard')}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${getMainBackground()}`}>
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('/ai-dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={18} />
            <span className="font-medium">Dashboard</span>
          </button>
          <div className="flex bg-gray-100 rounded-lg p-1">
            {['study', 'timed'].map((mode) => (
              <button
                key={mode}
                onClick={() => setInterviewMode(mode)}
                className={`px-4 py-1.5 rounded-md capitalize transition ${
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
      </header>

      {/* Session Information Header */}
      {session && (
        <div className={`${getHeaderBackground()} border-b border-gray-200`}>
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Session Title and Details */}
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {session.role || 'Interview Session'}
                </h1>
                <div className="flex flex-wrap gap-3 text-sm">
                  <div className={`flex items-center gap-2 ${getIconColors().bg} ${getIconColors().text} px-3 py-1.5 rounded-lg`}>
                    <Target className="h-4 w-4" />
                    <span className="font-medium">Focus: {session.topicToFocus || 'General Interview'}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-green-100 text-green-600 px-3 py-1.5 rounded-lg">
                    <Briefcase className="h-4 w-4" />
                    <span className="font-medium">Experience: {session.experience}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-purple-100 text-purple-600 px-3 py-1.5 rounded-lg">
                    <Brain className="h-4 w-4" />
                    <span className="font-medium">{questions.length} Questions</span>
                  </div>
                </div>
                {session.description && (
                  <p className="mt-3 text-gray-700 text-sm leading-relaxed bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                    {session.description}
                  </p>
                )}
              </div>

              {/* Session Stats Summary */}
              <div className="flex gap-3">
                <div className={`text-center bg-white p-4 rounded-lg border border-gray-200 shadow-sm`}>
                  <div className={`text-2xl font-bold ${getIconColors().text}`}>
                    {getCurrentCompletedQuestions().size}
                  </div>
                  <div className={`text-xs ${getIconColors().text} font-medium`}>
                    {interviewMode === 'study' ? 'Read' : 'Completed'}
                  </div>
                </div>
                <div className="text-center bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                  <div className="text-2xl font-bold text-orange-600">
                    {questions.length - getCurrentCompletedQuestions().size}
                  </div>
                  <div className="text-xs text-orange-600 font-medium">Remaining</div>
                </div>
                {interviewMode === 'timed' && (
                  <div className="text-center bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="text-2xl font-bold text-green-600">
                      {formatTime(timer)}
                    </div>
                    <div className="text-xs text-green-600 font-medium">Time</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Layout */}
      <main className="max-w-7xl mx-auto px-6 py-8 grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Progress - Only show in timed mode */}
          {interviewMode === 'timed' && (
            <div className="bg-white p-5 rounded-xl shadow-sm">
              <div className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                <span>Progress</span>
                <span>
                  {getCurrentCompletedQuestions().size}/{questions.length}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${getProgressPercentage()}%` }}
                />
              </div>
            </div>
          )}

          {/* Timer - Only show in timed mode */}
          {interviewMode === 'timed' && (
            <div className="bg-white p-5 rounded-xl shadow-sm">
              <div className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                <span>Timer</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    {isTimerRunning ? '⏸' : '▶'}
                  </button>
                  <button onClick={() => setTimer(0)} className="p-1 hover:bg-gray-100 rounded">
                    <RotateCcw size={16} />
                  </button>
                </div>
              </div>
              <div className="text-2xl font-mono text-center text-blue-600">{formatTime(timer)}</div>
            </div>
          )}

          {/* Actions */}
          <div className="bg-white p-5 rounded-xl shadow-sm space-y-2">
            <button
              onClick={shuffleQuestions}
              className="w-full flex items-center gap-2 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg"
            >
              <Shuffle size={16} /> Shuffle Questions
            </button>
            {interviewMode === 'timed' && (
              <button
                onClick={() => setShowAnswer(!showAnswer)}
                className="w-full flex items-center gap-2 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg"
              >
                <Lightbulb size={16} /> {showAnswer ? 'Hide' : 'Show'} Answer
              </button>
            )}
          </div>
        </aside>

        {/* Main */}
        <section className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            {/* Question Header */}
            <div className="flex justify-between items-center border-b pb-4 mb-4">
              <span className="font-semibold text-lg">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
            </div>

            {/* Question Text */}
            <div className="mb-6 text-gray-800">{currentQuestion.question}</div>

            {/* Answer */}
            {showAnswer && (
              <div className="bg-blue-50 rounded-lg p-4 mb-6">{currentQuestion.answer}</div>
            )}

            {/* Navigation */}
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={previousQuestion}
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 disabled:opacity-50"
              >
                <ChevronLeft size={16} /> Previous
              </button>

              <div className="flex gap-3">
                {!getCurrentCompletedQuestions().has(currentQuestion._id) && (
                  <button
                    onClick={() => {
                      markQuestionCompleted(currentQuestion._id);
                      toast.success(interviewMode === 'study' ? 'Question marked as read!' : 'Question completed!');
                    }}
                    className={`px-4 py-2 text-white rounded-lg hover:opacity-90 ${
                      interviewMode === 'study' 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : 'bg-green-600 hover:bg-green-700'
                    }`}
                  >
                    {interviewMode === 'study' ? 'Mark as Read' : 'Mark Complete'}
                  </button>
                )}
                {interviewMode === 'timed' && (
                  <button
                    onClick={() => setShowAnswer(!showAnswer)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    {showAnswer ? 'Hide' : 'Show'} Answer
                  </button>
                )}
              </div>

              <button
                onClick={nextQuestion}
                disabled={currentQuestionIndex === questions.length - 1}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 disabled:opacity-50"
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Question Overview */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-semibold mb-4">All Questions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {questions.map((q, i) => (
                <button
                  key={q._id}
                  onClick={() => goToQuestion(i)}
                  className={`p-4 rounded-lg border-2 text-left ${
                    i === currentQuestionIndex
                      ? 'border-blue-500 bg-blue-50'
                      : getCurrentCompletedQuestions().has(q._id)
                      ? 'border-green-200 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between text-sm mb-2">
                    <span>Q{i + 1}</span>
                    <div className="flex items-center gap-1">
                      {getCurrentCompletedQuestions().has(q._id) && (
                        <CheckCircle size={12} className={interviewMode === 'study' ? 'text-blue-500' : 'text-green-500'} />
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-800 line-clamp-2">{q.question}</p>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default InterviewPrep;
