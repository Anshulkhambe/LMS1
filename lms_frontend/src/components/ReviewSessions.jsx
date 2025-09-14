import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Brain, 
  Play, 
  CheckCircle, 
  Clock, 
  Target, 
  RotateCcw,
  Plus,
  Search,
  BookOpen,
  Award,
  TrendingUp,
  Zap,
  Timer,
  ArrowRight
} from 'lucide-react';

const ReviewSessions = () => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [currentCard, setCurrentCard] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionStats, setSessionStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchReviewSessions();
  }, []);

  const fetchReviewSessions = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API calls
      const mockSessions = [
        {
          id: 1,
          title: 'Mathematics Review',
          description: 'Review key mathematical concepts you struggled with',
          sessionType: 'FLASHCARD',
          isCompleted: false,
          scorePercentage: null,
          timeSpentMinutes: null,
          createdAt: '2024-01-25T10:00:00',
          cardCount: 8,
          completedCards: 0
        },
        {
          id: 2,
          title: 'Science Quiz Review',
          description: 'Practice quiz questions from recent lessons',
          sessionType: 'QUIZ',
          isCompleted: true,
          scorePercentage: 85,
          timeSpentMinutes: 15,
          createdAt: '2024-01-24T14:30:00',
          cardCount: 10,
          completedCards: 10
        },
        {
          id: 3,
          title: 'History Concepts',
          description: 'Reinforce historical events and dates',
          sessionType: 'CONCEPT_REVIEW',
          isCompleted: false,
          scorePercentage: null,
          timeSpentMinutes: null,
          createdAt: '2024-01-23T09:15:00',
          cardCount: 12,
          completedCards: 5
        }
      ];

      setSessions(mockSessions);
      
      const mockStats = {
        totalSessions: 15,
        completedSessions: 12,
        averageScore: 78,
        totalTimeSpent: 240
      };
      
      setSessionStats(mockStats);
    } catch (error) {
      console.error('Error fetching review sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const startSession = async (sessionId) => {
    try {
      const session = sessions.find(s => s.id === sessionId);
      setActiveSession(session);
      
      // Mock review cards
      const mockCards = [
        {
          id: 1,
          question: 'What is the quadratic formula?',
          answer: 'x = (-b ± √(b²-4ac)) / 2a',
          difficultyRating: 3,
          relatedContent: { title: 'Algebra Basics' }
        },
        {
          id: 2,
          question: 'Define photosynthesis',
          answer: 'The process by which plants convert light energy into chemical energy',
          difficultyRating: 2,
          relatedContent: { title: 'Plant Biology' }
        }
      ];
      
      setCurrentCard(mockCards[0]);
    } catch (error) {
      console.error('Error starting session:', error);
    }
  };

  const submitAnswer = () => {
    if (!userAnswer.trim()) return;
    
    setShowAnswer(true);
    // In real implementation, this would check the answer and update progress
  };

  const nextCard = () => {
    setShowAnswer(false);
    setUserAnswer('');
    // In real implementation, this would load the next card
    setCurrentCard(null);
    setActiveSession(null);
  };

  const createPersonalizedSession = async (sessionType) => {
    try {
      // Mock implementation
      const newSession = {
        id: Date.now(),
        title: `Personalized ${sessionType.replace('_', ' ')} Session`,
        description: 'Auto-generated based on your learning progress',
        sessionType,
        isCompleted: false,
        scorePercentage: null,
        timeSpentMinutes: null,
        createdAt: new Date().toISOString(),
        cardCount: 8,
        completedCards: 0
      };
      
      setSessions([newSession, ...sessions]);
    } catch (error) {
      console.error('Error creating session:', error);
    }
  };

  const getSessionTypeIcon = (type) => {
    switch (type) {
      case 'FLASHCARD': return <Brain className="w-5 h-5" />;
      case 'QUIZ': return <Target className="w-5 h-5" />;
      case 'PRACTICE_TEST': return <BookOpen className="w-5 h-5" />;
      case 'CONCEPT_REVIEW': return <RotateCcw className="w-5 h-5" />;
      default: return <Brain className="w-5 h-5" />;
    }
  };

  const getSessionTypeColor = (type) => {
    switch (type) {
      case 'FLASHCARD': return 'bg-blue-100 text-blue-800';
      case 'QUIZ': return 'bg-green-100 text-green-800';
      case 'PRACTICE_TEST': return 'bg-purple-100 text-purple-800';
      case 'CONCEPT_REVIEW': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredSessions = sessions.filter(session =>
    session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    session.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  // Active Session View
  if (activeSession && currentCard) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-lg shadow-sm p-8">
            {/* Session Header */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-900">{activeSession.title}</h1>
              <p className="text-gray-600 mt-2">Question 1 of {activeSession.cardCount}</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '12.5%' }}></div>
              </div>
            </div>

            {/* Question Card */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-8 mb-6">
                <div className="flex items-center mb-4">
                  <Brain className="w-6 h-6 text-indigo-600 mr-2" />
                  <span className="text-sm text-indigo-600 font-medium">
                    Related to: {currentCard.relatedContent.title}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  {currentCard.question}
                </h2>
                <div className="flex items-center">
                  <span className="text-sm text-gray-600 mr-2">Difficulty:</span>
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < currentCard.difficultyRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
              </div>

              {/* Answer Input */}
              {!showAnswer ? (
                <div className="space-y-4">
                  <textarea
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Type your answer here..."
                  />
                  <div className="flex justify-center">
                    <button
                      onClick={submitAnswer}
                      disabled={!userAnswer.trim()}
                      className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Submit Answer
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Correct Answer */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h3 className="font-medium text-green-800 mb-2">Correct Answer:</h3>
                    <p className="text-green-700">{currentCard.answer}</p>
                  </div>

                  {/* Your Answer */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-medium text-blue-800 mb-2">Your Answer:</h3>
                    <p className="text-blue-700">{userAnswer}</p>
                  </div>

                  <div className="flex justify-center">
                    <button
                      onClick={nextCard}
                      className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Next Question
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Review Sessions</h1>
          <p className="text-gray-600 mt-2">
            Personalized review sessions to reinforce your learning
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Sessions</p>
                <p className="text-3xl font-bold text-indigo-600">{sessionStats.totalSessions}</p>
              </div>
              <Brain className="w-8 h-8 text-indigo-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-green-600">{sessionStats.completedSessions}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Score</p>
                <p className="text-3xl font-bold text-purple-600">{sessionStats.averageScore}%</p>
              </div>
              <Award className="w-8 h-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Time Spent</p>
                <p className="text-3xl font-bold text-orange-600">{sessionStats.totalTimeSpent}m</p>
              </div>
              <Timer className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Personalized Session</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { type: 'FLASHCARD', label: 'Flashcards', icon: Brain, color: 'bg-blue-500' },
              { type: 'QUIZ', label: 'Quick Quiz', icon: Target, color: 'bg-green-500' },
              { type: 'PRACTICE_TEST', label: 'Practice Test', icon: BookOpen, color: 'bg-purple-500' },
              { type: 'CONCEPT_REVIEW', label: 'Concept Review', icon: RotateCcw, color: 'bg-orange-500' }
            ].map(sessionType => (
              <button
                key={sessionType.type}
                onClick={() => createPersonalizedSession(sessionType.type)}
                className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className={`${sessionType.color} p-3 rounded-lg text-white mb-3`}>
                  <sessionType.icon className="w-6 h-6" />
                </div>
                <span className="font-medium text-gray-900">{sessionType.label}</span>
                <span className="text-sm text-gray-500 mt-1">Auto-generated</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search review sessions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Sessions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSessions.map(session => (
            <div key={session.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-indigo-100 rounded-lg mr-3">
                      {getSessionTypeIcon(session.sessionType)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{session.title}</h3>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getSessionTypeColor(session.sessionType)}`}>
                        {session.sessionType.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4">{session.description}</p>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm text-gray-500">
                      {session.completedCards}/{session.cardCount}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{ width: `${(session.completedCards / session.cardCount) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="text-xs text-gray-500 mb-4">
                  <div className="flex items-center justify-between">
                    <span>Created: {new Date(session.createdAt).toLocaleDateString()}</span>
                    {session.isCompleted && session.scorePercentage && (
                      <span className="text-green-600 font-medium">
                        Score: {session.scorePercentage}%
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex gap-2">
                  {session.isCompleted ? (
                    <button
                      onClick={() => startSession(session.id)}
                      className="flex-1 flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Review Again
                    </button>
                  ) : session.completedCards > 0 ? (
                    <button
                      onClick={() => startSession(session.id)}
                      className="flex-1 flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Continue
                    </button>
                  ) : (
                    <button
                      onClick={() => startSession(session.id)}
                      className="flex-1 flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start Session
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSessions.length === 0 && (
          <div className="text-center py-12">
            <Brain className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No review sessions found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Create a personalized session to start reviewing your learning materials
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSessions;
