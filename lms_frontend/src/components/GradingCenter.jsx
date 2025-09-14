import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  CheckCircle, 
  Clock, 
  FileText, 
  User, 
  Calendar,
  Download,
  Upload,
  MessageSquare,
  Star,
  AlertCircle,
  Filter,
  Search,
  Eye,
  Edit
} from 'lucide-react';
import Navbar from './Navbar';

const GradingCenter = () => {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterType, setFilterType] = useState('ALL');
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockSubmissions = [
      {
        id: 1,
        assignment: {
          id: 1,
          title: "React Component Project",
          assignmentType: "PROJECT",
          maxPoints: 100,
          dueDate: "2024-01-25T23:59:59"
        },
        student: {
          id: 1,
          username: "john_doe",
          firstName: "John",
          lastName: "Doe"
        },
        status: "SUBMITTED",
        submissionNotes: "Completed the React component with all required features including state management and props handling.",
        fileName: "react-project.zip",
        submittedAt: "2024-01-24T18:30:00",
        scorePoints: null,
        scorePercentage: null,
        feedback: null
      },
      {
        id: 2,
        assignment: {
          id: 2,
          title: "Database Design Presentation",
          assignmentType: "PRESENTATION",
          maxPoints: 75,
          dueDate: "2024-01-26T14:00:00"
        },
        student: {
          id: 2,
          username: "jane_smith",
          firstName: "Jane",
          lastName: "Smith"
        },
        status: "GRADED",
        submissionNotes: "Presentation covers all database normalization concepts with practical examples.",
        fileName: "db-design-presentation.pptx",
        submittedAt: "2024-01-25T10:15:00",
        scorePoints: 68,
        scorePercentage: 90.67,
        feedback: "Excellent work! Clear explanations and good examples. Minor improvement needed in slide design.",
        gradedAt: "2024-01-26T09:30:00",
        gradedBy: { username: "prof_wilson" }
      },
      {
        id: 3,
        assignment: {
          id: 3,
          title: "Lab Work - Circuit Analysis",
          assignmentType: "LAB_WORK",
          maxPoints: 50,
          dueDate: "2024-01-23T17:00:00"
        },
        student: {
          id: 3,
          username: "mike_johnson",
          firstName: "Mike",
          lastName: "Johnson"
        },
        status: "LATE_SUBMISSION",
        submissionNotes: "Completed all circuit measurements and calculations. Had equipment issues which caused delay.",
        fileName: "lab-report.pdf",
        submittedAt: "2024-01-24T19:45:00",
        scorePoints: null,
        scorePercentage: null,
        feedback: null
      }
    ];

    setTimeout(() => {
      setSubmissions(mockSubmissions);
      setFilteredSubmissions(mockSubmissions);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter submissions
  useEffect(() => {
    let filtered = submissions;

    if (searchTerm) {
      filtered = filtered.filter(s => 
        s.assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.student.username.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'ALL') {
      filtered = filtered.filter(s => s.status === filterStatus);
    }

    if (filterType !== 'ALL') {
      filtered = filtered.filter(s => s.assignment.assignmentType === filterType);
    }

    setFilteredSubmissions(filtered);
  }, [submissions, searchTerm, filterStatus, filterType]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'SUBMITTED': return 'bg-yellow-100 text-yellow-800';
      case 'GRADED': return 'bg-green-100 text-green-800';
      case 'LATE_SUBMISSION': return 'bg-red-100 text-red-800';
      case 'RETURNED_FOR_REVISION': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'PROJECT': return 'bg-blue-100 text-blue-800';
      case 'PRESENTATION': return 'bg-purple-100 text-purple-800';
      case 'LAB_WORK': return 'bg-green-100 text-green-800';
      case 'PRACTICAL_EXAM': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const GradingModal = ({ submission, onClose }) => {
    const [score, setScore] = useState(submission.scorePoints || '');
    const [feedback, setFeedback] = useState(submission.feedback || '');

    const handleSubmitGrade = () => {
      // API call to grade submission
      console.log('Grading submission:', { score, feedback });
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Grade Submission</h3>
            <button onClick={onClose}>
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900">{submission.assignment.title}</h4>
              <p className="text-sm text-gray-600">Student: {submission.student.firstName} {submission.student.lastName}</p>
              <p className="text-sm text-gray-600">Submitted: {new Date(submission.submittedAt).toLocaleString()}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Submission Notes</label>
              <div className="p-3 bg-gray-50 rounded-md text-sm text-gray-700">
                {submission.submissionNotes}
              </div>
            </div>
            
            {submission.fileName && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Submitted File</label>
                <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-md">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-800">{submission.fileName}</span>
                  <button className="text-blue-600 hover:text-blue-800">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Score (out of {submission.assignment.maxPoints} points)
              </label>
              <input
                type="number"
                min="0"
                max={submission.assignment.maxPoints}
                value={score}
                onChange={(e) => setScore(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter score..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Feedback</label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Provide feedback to the student..."
              />
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitGrade}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Submit Grade
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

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
          <h1 className="text-3xl font-bold text-gray-900">Grading Center</h1>
          <p className="text-gray-600 mt-2">Review and grade student submissions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Grading</p>
                <p className="text-2xl font-bold text-gray-900">
                  {submissions.filter(s => s.status === 'SUBMITTED' || s.status === 'LATE_SUBMISSION').length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Graded</p>
                <p className="text-2xl font-bold text-gray-900">
                  {submissions.filter(s => s.status === 'GRADED').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Late Submissions</p>
                <p className="text-2xl font-bold text-gray-900">
                  {submissions.filter(s => s.status === 'LATE_SUBMISSION').length}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {submissions.filter(s => s.scorePercentage).length > 0 ? Math.round(
                    submissions.filter(s => s.scorePercentage).reduce((sum, s) => sum + s.scorePercentage, 0) / 
                    submissions.filter(s => s.scorePercentage).length
                  ) : 0}%
                </p>
              </div>
              <Star className="w-8 h-8 text-purple-600" />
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
                  placeholder="Search by assignment or student..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Status</option>
                <option value="SUBMITTED">Pending Grading</option>
                <option value="GRADED">Graded</option>
                <option value="LATE_SUBMISSION">Late Submission</option>
                <option value="RETURNED_FOR_REVISION">Needs Revision</option>
              </select>
              
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Types</option>
                <option value="PROJECT">Project</option>
                <option value="PRESENTATION">Presentation</option>
                <option value="LAB_WORK">Lab Work</option>
                <option value="PRACTICAL_EXAM">Practical Exam</option>
              </select>
            </div>
          </div>
        </div>

        {/* Submissions List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Submissions ({filteredSubmissions.length})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredSubmissions.map((submission) => (
              <div key={submission.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(submission.status)}`}>
                        {submission.status.replace('_', ' ')}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(submission.assignment.assignmentType)}`}>
                        {submission.assignment.assignmentType.replace('_', ' ')}
                      </span>
                      {submission.status === 'LATE_SUBMISSION' && (
                        <span className="text-xs text-red-600 flex items-center">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Late
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-medium text-gray-900 mb-1">
                      {submission.assignment.title}
                    </h3>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {submission.student.firstName} {submission.student.lastName}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        Submitted {new Date(submission.submittedAt).toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <Star className="w-4 h-4 mr-1" />
                        {submission.assignment.maxPoints} points max
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-3 text-sm">
                      {submission.submissionNotes}
                    </p>
                    
                    {submission.fileName && (
                      <div className="flex items-center space-x-2 mb-3">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-blue-800">{submission.fileName}</span>
                        <button className="text-blue-600 hover:text-blue-800">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                    
                    {submission.status === 'GRADED' && (
                      <div className="bg-green-50 p-3 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-green-900">
                            Score: {submission.scorePoints}/{submission.assignment.maxPoints} ({submission.scorePercentage.toFixed(1)}%)
                          </span>
                          <span className="text-sm text-green-700">
                            Graded by {submission.gradedBy.username}
                          </span>
                        </div>
                        {submission.feedback && (
                          <p className="text-sm text-green-800">{submission.feedback}</p>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <button 
                      onClick={() => setSelectedSubmission(submission)}
                      className="p-2 text-gray-400 hover:text-blue-600"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {submission.status !== 'GRADED' && (
                      <button 
                        onClick={() => setSelectedSubmission(submission)}
                        className="p-2 text-gray-400 hover:text-green-600"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    )}
                    <button className="p-2 text-gray-400 hover:text-purple-600">
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredSubmissions.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions found</h3>
              <p className="text-gray-600">
                {searchTerm || filterStatus !== 'ALL' || filterType !== 'ALL' 
                  ? 'Try adjusting your search or filters' 
                  : 'No submissions available for grading'}
              </p>
            </div>
          )}
        </div>
      </div>

      {selectedSubmission && (
        <GradingModal 
          submission={selectedSubmission} 
          onClose={() => setSelectedSubmission(null)} 
        />
      )}
    </div>
  );
};

export default GradingCenter;
