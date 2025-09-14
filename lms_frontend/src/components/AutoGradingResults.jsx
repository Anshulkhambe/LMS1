import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  User, 
  FileText,
  BarChart3,
  TrendingUp,
  Award,
  Eye,
  Download,
  RefreshCw,
  Filter,
  Search
} from 'lucide-react';
import Navbar from './Navbar';

const AutoGradingResults = () => {
  const { user } = useAuth();
  const [attempts, setAttempts] = useState([]);
  const [filteredAttempts, setFilteredAttempts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAssessment, setFilterAssessment] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [selectedAttempt, setSelectedAttempt] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockAttempts = [
      {
        id: 1,
        assessment: {
          id: 1,
          title: "JavaScript Fundamentals Quiz",
          assessmentType: "QUIZ",
          totalPoints: 50
        },
        user: {
          id: 1,
          username: "john_doe",
          firstName: "John",
          lastName: "Doe"
        },
        attemptNumber: 1,
        status: "GRADED",
        scorePoints: 42,
        scorePercentage: 84,
        timeSpentMinutes: 25,
        startedAt: "2024-01-24T14:00:00",
        submittedAt: "2024-01-24T14:25:00",
        gradedAt: "2024-01-24T14:25:30",
        responses: [
          {
            id: 1,
            question: { id: 1, questionText: "What is a closure?", points: 5 },
            selectedOptions: ["A function that has access to outer scope"],
            isCorrect: true,
            pointsEarned: 5
          },
          {
            id: 2,
            question: { id: 2, questionText: "What does 'this' refer to?", points: 5 },
            selectedOptions: ["The current object"],
            isCorrect: false,
            pointsEarned: 0
          }
        ]
      },
      {
        id: 2,
        assessment: {
          id: 1,
          title: "JavaScript Fundamentals Quiz",
          assessmentType: "QUIZ",
          totalPoints: 50
        },
        user: {
          id: 2,
          username: "jane_smith",
          firstName: "Jane",
          lastName: "Smith"
        },
        attemptNumber: 1,
        status: "GRADED",
        scorePoints: 46,
        scorePercentage: 92,
        timeSpentMinutes: 22,
        startedAt: "2024-01-24T15:30:00",
        submittedAt: "2024-01-24T15:52:00",
        gradedAt: "2024-01-24T15:52:15",
        responses: []
      },
      {
        id: 3,
        assessment: {
          id: 2,
          title: "React Components Exam",
          assessmentType: "EXAM",
          totalPoints: 100
        },
        user: {
          id: 3,
          username: "mike_johnson",
          firstName: "Mike",
          lastName: "Johnson"
        },
        attemptNumber: 1,
        status: "IN_PROGRESS",
        scorePoints: null,
        scorePercentage: null,
        timeSpentMinutes: 45,
        startedAt: "2024-01-25T10:00:00",
        submittedAt: null,
        gradedAt: null,
        responses: []
      }
    ];

    setTimeout(() => {
      setAttempts(mockAttempts);
      setFilteredAttempts(mockAttempts);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter attempts
  useEffect(() => {
    let filtered = attempts;

    if (searchTerm) {
      filtered = filtered.filter(a => 
        a.assessment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.user.username.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterAssessment !== 'ALL') {
      filtered = filtered.filter(a => a.assessment.id.toString() === filterAssessment);
    }

    if (filterStatus !== 'ALL') {
      filtered = filtered.filter(a => a.status === filterStatus);
    }

    setFilteredAttempts(filtered);
  }, [attempts, searchTerm, filterAssessment, filterStatus]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-800';
      case 'SUBMITTED': return 'bg-blue-100 text-blue-800';
      case 'GRADED': return 'bg-green-100 text-green-800';
      case 'ABANDONED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (percentage) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const AttemptDetailModal = ({ attempt, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Attempt Details</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-6">
          {/* Attempt Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-600">Student</p>
                <p className="text-sm text-gray-900">{attempt.user.firstName} {attempt.user.lastName}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Assessment</p>
                <p className="text-sm text-gray-900">{attempt.assessment.title}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Time Spent</p>
                <p className="text-sm text-gray-900">{attempt.timeSpentMinutes} minutes</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Score</p>
                <p className={`text-sm font-medium ${attempt.scorePercentage ? getScoreColor(attempt.scorePercentage) : 'text-gray-900'}`}>
                  {attempt.scorePercentage ? `${attempt.scorePoints}/${attempt.assessment.totalPoints} (${attempt.scorePercentage.toFixed(1)}%)` : 'In Progress'}
                </p>
              </div>
            </div>
          </div>
          
          {/* Question Responses */}
          {attempt.responses && attempt.responses.length > 0 && (
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-4">Question Responses</h4>
              <div className="space-y-4">
                {attempt.responses.map((response, index) => (
                  <div key={response.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-medium text-gray-600">Question {index + 1}</span>
                      <div className="flex items-center space-x-2">
                        {response.isCorrect ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600" />
                        )}
                        <span className="text-sm font-medium">
                          {response.pointsEarned}/{response.question.points} pts
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-900 mb-2">{response.question.questionText}</p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Answer:</span> {response.selectedOptions.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Close
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Auto-Grading Results</h1>
          <p className="text-gray-600 mt-2">Review automatically graded assessment attempts</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Attempts</p>
                <p className="text-2xl font-bold text-gray-900">{attempts.length}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Auto-Graded</p>
                <p className="text-2xl font-bold text-gray-900">
                  {attempts.filter(a => a.status === 'GRADED').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-gray-900">
                  {attempts.filter(a => a.status === 'IN_PROGRESS').length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {attempts.filter(a => a.scorePercentage).length > 0 ? Math.round(
                    attempts.filter(a => a.scorePercentage).reduce((sum, a) => sum + a.scorePercentage, 0) / 
                    attempts.filter(a => a.scorePercentage).length
                  ) : 0}%
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search by assessment or student..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <select
                value={filterAssessment}
                onChange={(e) => setFilterAssessment(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Assessments</option>
                <option value="1">JavaScript Fundamentals Quiz</option>
                <option value="2">React Components Exam</option>
              </select>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Status</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="SUBMITTED">Submitted</option>
                <option value="GRADED">Graded</option>
              </select>
            </div>
          </div>
        </div>

        {/* Attempts List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Assessment Attempts ({filteredAttempts.length})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredAttempts.map((attempt) => (
              <div key={attempt.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(attempt.status)}`}>
                        {attempt.status.replace('_', ' ')}
                      </span>
                      <span className="text-xs text-gray-500">
                        Attempt #{attempt.attemptNumber}
                      </span>
                      {attempt.status === 'GRADED' && (
                        <span className={`text-sm font-medium ${getScoreColor(attempt.scorePercentage)}`}>
                          {attempt.scorePercentage.toFixed(1)}%
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-medium text-gray-900 mb-1">
                      {attempt.assessment.title}
                    </h3>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {attempt.user.firstName} {attempt.user.lastName}
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {attempt.timeSpentMinutes} min
                      </span>
                      {attempt.submittedAt && (
                        <span className="flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          {new Date(attempt.submittedAt).toLocaleString()}
                        </span>
                      )}
                    </div>
                    
                    {attempt.status === 'GRADED' && (
                      <div className="bg-green-50 p-3 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-green-900">
                            Score: {attempt.scorePoints}/{attempt.assessment.totalPoints} points
                          </span>
                          <span className="text-sm text-green-700">
                            Auto-graded at {new Date(attempt.gradedAt).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <button 
                      onClick={() => setSelectedAttempt(attempt)}
                      className="p-2 text-gray-400 hover:text-blue-600"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600" title="Download Report">
                      <Download className="w-4 h-4" />
                    </button>
                    {attempt.status === 'SUBMITTED' && (
                      <button className="p-2 text-gray-400 hover:text-purple-600" title="Re-grade">
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredAttempts.length === 0 && (
            <div className="text-center py-12">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No attempts found</h3>
              <p className="text-gray-600">
                {searchTerm || filterAssessment !== 'ALL' || filterStatus !== 'ALL' 
                  ? 'Try adjusting your search or filters' 
                  : 'No assessment attempts available'}
              </p>
            </div>
          )}
        </div>
      </div>

      {selectedAttempt && (
        <AttemptDetailModal 
          attempt={selectedAttempt} 
          onClose={() => setSelectedAttempt(null)} 
        />
      )}
    </div>
  );
};

export default AutoGradingResults;
