import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { questionBankAPI } from '../services/api';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  BookOpen,
  Clock,
  Target,
  CheckCircle,
  X
} from 'lucide-react';
import Navbar from './Navbar';

const QuestionBank = () => {
  const { user } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const [filterDifficulty, setFilterDifficulty] = useState('ALL');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);

  const questionTypes = [
    { value: 'MULTIPLE_CHOICE', label: 'Multiple Choice' },
    { value: 'TRUE_FALSE', label: 'True/False' },
    { value: 'FILL_IN_BLANKS', label: 'Fill in Blanks' },
    { value: 'MATCHING', label: 'Matching' },
    { value: 'ESSAY', label: 'Essay' },
    { value: 'SHORT_ANSWER', label: 'Short Answer' }
  ];

  const difficultyLevels = [
    { value: 'BEGINNER', label: 'Beginner' },
    { value: 'INTERMEDIATE', label: 'Intermediate' },
    { value: 'ADVANCED', label: 'Advanced' }
  ];

  // Load questions and stats from API
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const tenantId = user?.tenant?.id || 1;
        
        // Load questions and stats in parallel
        const [questionsResponse, statsResponse] = await Promise.all([
          questionBankAPI.getQuestionsByTenant(tenantId),
          questionBankAPI.getQuestionStats(tenantId)
        ]);
        
        setQuestions(questionsResponse.data);
        setFilteredQuestions(questionsResponse.data);
        setStats(statsResponse.data);
      } catch (err) {
        console.error('Error loading questions:', err);
        setError('Failed to load questions. Using sample data.');
        
        // Fallback to mock data
        const mockQuestions = [
          {
            id: 1,
            questionText: "What is the capital of France?",
            questionType: "MULTIPLE_CHOICE",
            difficultyLevel: "BEGINNER",
            points: 2,
            timeLimitSeconds: 30,
            options: [
              { id: 1, optionText: "London", isCorrect: false },
              { id: 2, optionText: "Berlin", isCorrect: false },
              { id: 3, optionText: "Paris", isCorrect: true },
              { id: 4, optionText: "Madrid", isCorrect: false }
            ],
            tags: ["Geography", "Europe"],
            createdAt: "2024-01-15T10:00:00"
          },
          {
            id: 2,
            questionText: "JavaScript is a compiled language.",
            questionType: "TRUE_FALSE",
            difficultyLevel: "INTERMEDIATE",
            points: 1,
            timeLimitSeconds: 15,
            answers: [{ answerText: "false", isCorrect: true }],
            tags: ["Programming", "JavaScript"],
            createdAt: "2024-01-16T14:30:00"
          }
        ];
        
        setQuestions(mockQuestions);
        setFilteredQuestions(mockQuestions);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadData();
    }
  }, [user]);

  // Filter questions
  useEffect(() => {
    let filtered = questions;

    if (searchTerm) {
      filtered = filtered.filter(q => 
        q.questionText.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (filterType !== 'ALL') {
      filtered = filtered.filter(q => q.questionType === filterType);
    }

    if (filterDifficulty !== 'ALL') {
      filtered = filtered.filter(q => q.difficultyLevel === filterDifficulty);
    }

    setFilteredQuestions(filtered);
  }, [questions, searchTerm, filterType, filterDifficulty]);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'BEGINNER': return 'bg-green-100 text-green-800';
      case 'INTERMEDIATE': return 'bg-yellow-100 text-yellow-800';
      case 'ADVANCED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'MULTIPLE_CHOICE': return 'bg-blue-100 text-blue-800';
      case 'TRUE_FALSE': return 'bg-green-100 text-green-800';
      case 'FILL_IN_BLANKS': return 'bg-purple-100 text-purple-800';
      case 'MATCHING': return 'bg-orange-100 text-orange-800';
      case 'ESSAY': return 'bg-pink-100 text-pink-800';
      case 'SHORT_ANSWER': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const CreateQuestionModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Create New Question</h3>
          <button onClick={() => setShowCreateModal(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Question Text</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Enter your question..."
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Question Type</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                {questionTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                {difficultyLevels.map(level => (
                  <option key={level.value} value={level.value}>{level.label}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Points</label>
              <input
                type="number"
                min="1"
                defaultValue="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time Limit (seconds)</label>
              <input
                type="number"
                min="0"
                placeholder="Optional"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Explanation</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={2}
              placeholder="Explanation for the correct answer..."
            />
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Create Question
            </button>
          </div>
        </form>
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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Question Bank</h1>
            <p className="text-gray-600 mt-2">Manage your diverse question repository</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Question</span>
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800">{error}</p>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Questions</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.total || questions.length}</p>
              </div>
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Multiple Choice</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats?.multipleChoice || questions.filter(q => q.questionType === 'MULTIPLE_CHOICE').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">True/False</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats?.trueFalse || questions.filter(q => q.questionType === 'TRUE_FALSE').length}
                </p>
              </div>
              <Edit className="w-8 h-8 text-orange-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Essay Questions</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats?.essay || questions.filter(q => q.questionType === 'ESSAY').length}
                </p>
              </div>
              <Target className="w-8 h-8 text-purple-600" />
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
                  placeholder="Search questions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Types</option>
                {questionTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
              
              <select
                value={filterDifficulty}
                onChange={(e) => setFilterDifficulty(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Difficulties</option>
                {difficultyLevels.map(level => (
                  <option key={level.value} value={level.value}>{level.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Questions List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Questions ({filteredQuestions.length})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredQuestions.map((question) => (
              <div key={question.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(question.questionType)}`}>
                        {questionTypes.find(t => t.value === question.questionType)?.label}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(question.difficultyLevel)}`}>
                        {difficultyLevels.find(d => d.value === question.difficultyLevel)?.label}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center">
                        <Target className="w-4 h-4 mr-1" />
                        {question.points} pts
                      </span>
                      {question.timeLimitSeconds && (
                        <span className="text-sm text-gray-500 flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {question.timeLimitSeconds}s
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {question.questionText}
                    </h3>
                    
                    {question.options && (
                      <div className="space-y-1 mb-3">
                        {question.options.map((option, index) => (
                          <div key={option.id} className={`text-sm p-2 rounded ${option.isCorrect ? 'bg-green-50 text-green-800' : 'text-gray-600'}`}>
                            {String.fromCharCode(65 + index)}. {option.optionText}
                            {option.isCorrect && <CheckCircle className="w-4 h-4 inline ml-2" />}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {question.answers && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700">Correct Answer(s):</p>
                        {question.answers.map((answer, index) => (
                          <span key={index} className="text-sm text-green-800 bg-green-50 px-2 py-1 rounded mr-2">
                            {answer.answerText}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex flex-wrap gap-1 mb-2">
                      {question.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <p className="text-xs text-gray-500">
                      Created {new Date(question.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <button className="p-2 text-gray-400 hover:text-blue-600">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setEditingQuestion(question)}
                      className="p-2 text-gray-400 hover:text-green-600"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredQuestions.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No questions found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || filterType !== 'ALL' || filterDifficulty !== 'ALL' 
                  ? 'Try adjusting your search or filters' 
                  : 'Create your first question to get started'}
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Create Question
              </button>
            </div>
          )}
        </div>
      </div>

      {showCreateModal && <CreateQuestionModal />}
    </div>
  );
};

export default QuestionBank;
