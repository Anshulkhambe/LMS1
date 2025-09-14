import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { assessmentAPI } from '../services/api';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Play,
  Clock,
  Users,
  FileText,
  Calendar,
  CheckCircle,
  X,
  Settings
} from 'lucide-react';
import Navbar from './Navbar';

const AssessmentManagement = () => {
  const { user } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [filteredAssessments, setFilteredAssessments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const assessmentTypes = [
    { value: 'QUIZ', label: 'Quiz' },
    { value: 'EXAM', label: 'Exam' },
    { value: 'ASSIGNMENT', label: 'Assignment' },
    { value: 'PRACTICE_TEST', label: 'Practice Test' },
    { value: 'SURVEY', label: 'Survey' }
  ];

  // Load assessments from API
  useEffect(() => {
    const loadAssessments = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const tenantId = user?.tenant?.id || 1;
        const response = await assessmentAPI.getAssessmentsByTenant(tenantId);
        
        setAssessments(response.data);
        setFilteredAssessments(response.data);
      } catch (err) {
        console.error('Error loading assessments:', err);
        setError('Failed to load assessments. Using sample data.');
        
        // Fallback to mock data
        const mockAssessments = [
          {
            id: 1,
            title: "JavaScript Fundamentals Quiz",
            description: "Test your knowledge of JavaScript basics",
            assessmentType: "QUIZ",
            totalPoints: 50,
            timeLimitMinutes: 30,
            maxAttempts: 3,
            shuffleQuestions: true,
            showResultsImmediately: true,
            passingScorePercentage: 70,
            startDate: "2024-01-20T09:00:00",
            endDate: "2024-01-27T23:59:59",
            questions: [
              { id: 1, questionText: "What is a closure?", points: 5 },
              { id: 2, questionText: "Explain hoisting", points: 5 }
            ],
            attempts: [
              { id: 1, user: { username: "john_doe" }, scorePercentage: 85, status: "GRADED" },
              { id: 2, user: { username: "jane_smith" }, scorePercentage: 92, status: "GRADED" }
            ],
            createdAt: "2024-01-15T10:00:00",
            isActive: true
          }
        ];
        
        setAssessments(mockAssessments);
        setFilteredAssessments(mockAssessments);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadAssessments();
    }
  }, [user]);

  // Filter assessments
  useEffect(() => {
    let filtered = assessments;

    if (searchTerm) {
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'ALL') {
      filtered = filtered.filter(a => a.assessmentType === filterType);
    }

    if (filterStatus !== 'ALL') {
      const now = new Date();
      if (filterStatus === 'ACTIVE') {
        filtered = filtered.filter(a => 
          new Date(a.startDate) <= now && new Date(a.endDate) >= now
        );
      } else if (filterStatus === 'UPCOMING') {
        filtered = filtered.filter(a => new Date(a.startDate) > now);
      } else if (filterStatus === 'EXPIRED') {
        filtered = filtered.filter(a => new Date(a.endDate) < now);
      }
    }

    setFilteredAssessments(filtered);
  }, [assessments, searchTerm, filterType, filterStatus]);

  const getTypeColor = (type) => {
    switch (type) {
      case 'QUIZ': return 'bg-blue-100 text-blue-800';
      case 'EXAM': return 'bg-red-100 text-red-800';
      case 'ASSIGNMENT': return 'bg-green-100 text-green-800';
      case 'PRACTICE_TEST': return 'bg-purple-100 text-purple-800';
      case 'SURVEY': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (assessment) => {
    const now = new Date();
    const startDate = new Date(assessment.startDate);
    const endDate = new Date(assessment.endDate);

    if (startDate > now) return 'bg-yellow-100 text-yellow-800';
    if (endDate < now) return 'bg-gray-100 text-gray-800';
    return 'bg-green-100 text-green-800';
  };

  const getStatusText = (assessment) => {
    const now = new Date();
    const startDate = new Date(assessment.startDate);
    const endDate = new Date(assessment.endDate);

    if (startDate > now) return 'Upcoming';
    if (endDate < now) return 'Expired';
    return 'Active';
  };

  const CreateAssessmentModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Create New Assessment</h3>
          <button onClick={() => setShowCreateModal(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Assessment title..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Assessment description..."
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                {assessmentTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time Limit (minutes)</label>
              <input
                type="number"
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="60"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Attempts</label>
              <input
                type="number"
                min="1"
                defaultValue="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Passing Score (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                defaultValue="70"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="datetime-local"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input
                type="datetime-local"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm text-gray-700">Shuffle questions</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="mr-2" />
              <span className="text-sm text-gray-700">Show results immediately</span>
            </label>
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
              Create Assessment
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
            <h1 className="text-3xl font-bold text-gray-900">Assessment Management</h1>
            <p className="text-gray-600 mt-2">Create and manage quizzes, exams, and assignments</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Assessment</span>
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
                <p className="text-sm font-medium text-gray-600">Total Assessments</p>
                <p className="text-2xl font-bold text-gray-900">{assessments.length}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active</p>
                <p className="text-2xl font-bold text-gray-900">
                  {assessments.filter(a => {
                    const now = new Date();
                    return new Date(a.startDate) <= now && new Date(a.endDate) >= now;
                  }).length}
                </p>
              </div>
              <Play className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Attempts</p>
                <p className="text-2xl font-bold text-gray-900">
                  {assessments.reduce((sum, a) => sum + a.attempts.length, 0)}
                </p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {assessments.length > 0 ? Math.round(
                    assessments.reduce((sum, a) => {
                      const attempts = a.attempts.filter(att => att.scorePercentage);
                      return sum + (attempts.length > 0 ? attempts.reduce((s, att) => s + att.scorePercentage, 0) / attempts.length : 0);
                    }, 0) / assessments.length
                  ) : 0}%
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-orange-600" />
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
                  placeholder="Search assessments..."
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
                {assessmentTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="UPCOMING">Upcoming</option>
                <option value="EXPIRED">Expired</option>
              </select>
            </div>
          </div>
        </div>

        {/* Assessments List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Assessments ({filteredAssessments.length})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredAssessments.map((assessment) => (
              <div key={assessment.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(assessment.assessmentType)}`}>
                        {assessmentTypes.find(t => t.value === assessment.assessmentType)?.label}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(assessment)}`}>
                        {getStatusText(assessment)}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {assessment.timeLimitMinutes} min
                      </span>
                      <span className="text-sm text-gray-500 flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {assessment.attempts.length} attempts
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {assessment.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-3">
                      {assessment.description}
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Questions:</span> {assessment.questions.length}
                      </div>
                      <div>
                        <span className="font-medium">Total Points:</span> {assessment.totalPoints}
                      </div>
                      <div>
                        <span className="font-medium">Max Attempts:</span> {assessment.maxAttempts}
                      </div>
                      <div>
                        <span className="font-medium">Passing:</span> {assessment.passingScorePercentage}%
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                      <span>
                        <Calendar className="w-4 h-4 inline mr-1" />
                        {new Date(assessment.startDate).toLocaleDateString()} - {new Date(assessment.endDate).toLocaleDateString()}
                      </span>
                      <span>
                        Created {new Date(assessment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <button className="p-2 text-gray-400 hover:text-blue-600">
                      <Play className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600">
                      <Settings className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredAssessments.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No assessments found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || filterType !== 'ALL' || filterStatus !== 'ALL' 
                  ? 'Try adjusting your search or filters' 
                  : 'Create your first assessment to get started'}
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Create Assessment
              </button>
            </div>
          )}
        </div>
      </div>

      {showCreateModal && <CreateAssessmentModal />}
    </div>
  );
};

export default AssessmentManagement;
