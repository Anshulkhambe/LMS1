import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  Calendar, 
  X, 
  CheckCircle, 
  Clock, 
  BookOpen,
  Target,
  Activity,
  Award
} from 'lucide-react';
import { studentProgressAPI } from '../services/api';

const StudentProgressTracking = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [filterRisk, setFilterRisk] = useState('ALL');
  const [filterClass, setFilterClass] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    fetchStudentProgress();
  }, []);

  const fetchStudentProgress = async () => {
    try {
      setLoading(true);
      setError(null);
      // For demo purposes, using tenant ID 1 and class ID 1
      const response = await studentProgressAPI.getClassProgress(1);
      setStudents(response.data || []);
    } catch (err) {
      setError('Failed to load student progress data');
      console.error('Error fetching student progress:', err);
      // Fallback to mock data on error
      setStudents(mockStudents);
    } finally {
      setLoading(false);
    }
  };

  // Mock data for fallback
  const mockStudents = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@example.com",
      className: "Mathematics 101",
      overallGrade: 92.5,
      attendancePercentage: 95.0,
      completionPercentage: 88.0,
      engagementScore: 85.0,
      riskLevel: "LOW",
      missedAssignments: 0,
      completedAssessments: 12,
      lastActivity: "2024-01-15T10:30:00",
      totalTimeSpent: 2450
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob@example.com",
      className: "Physics 201",
      overallGrade: 65.0,
      attendancePercentage: 72.0,
      completionPercentage: 60.0,
      engagementScore: 45.0,
      riskLevel: "HIGH",
      missedAssignments: 4,
      completedAssessments: 8,
      lastActivity: "2024-01-12T14:20:00",
      totalTimeSpent: 1200
    },
    {
      id: 3,
      name: "Carol Davis",
      email: "carol@example.com",
      className: "Chemistry 301",
      overallGrade: 78.5,
      attendancePercentage: 88.0,
      completionPercentage: 75.0,
      engagementScore: 70.0,
      riskLevel: "MEDIUM",
      missedAssignments: 2,
      completedAssessments: 10,
      lastActivity: "2024-01-14T16:45:00",
      totalTimeSpent: 1890
    }
  ];

  const mockActivityLog = [
    { type: "ASSESSMENT_SUBMIT", time: "2024-01-15T10:30:00", details: "Completed Midterm Exam", points: 85 },
    { type: "CONTENT_VIEW", time: "2024-01-15T09:15:00", details: "Viewed Chapter 5 - Calculus", timeSpent: 45 },
    { type: "ASSIGNMENT_SUBMIT", time: "2024-01-14T18:20:00", details: "Submitted Problem Set 3", points: 92 },
    { type: "FORUM_POST", time: "2024-01-14T15:30:00", details: "Posted question about derivatives", engagement: 3 },
    { type: "LOGIN", time: "2024-01-14T15:00:00", details: "Student logged in", duration: 120 }
  ];

  // Remove mock auto-fill; rely on real API via fetchStudentProgress

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'LOW': return 'text-green-600 bg-green-100';
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-100';
      case 'HIGH': return 'text-red-600 bg-red-100';
      case 'CRITICAL': return 'text-red-800 bg-red-200';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'LOW': return <CheckCircle className="w-4 h-4" />;
      case 'MEDIUM': return <Clock className="w-4 h-4" />;
      case 'HIGH': return <AlertTriangle className="w-4 h-4" />;
      case 'CRITICAL': return <AlertTriangle className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  const filteredStudents = students.filter(student => {
    const riskMatch = filterRisk === 'ALL' || student.riskLevel === filterRisk;
    const classMatch = filterClass === 'ALL' || student.className === filterClass;
    return riskMatch && classMatch;
  });

  const getUniqueClasses = () => {
    return [...new Set(students.map(s => s.className))];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading student progress data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Progress Tracking</h1>
          <p className="text-gray-600">Monitor student performance, engagement, and identify at-risk learners</p>
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600">{error}</p>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-4 items-center">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>
          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ALL">All Risk Levels</option>
            <option value="LOW">Low Risk</option>
            <option value="MEDIUM">Medium Risk</option>
            <option value="HIGH">High Risk</option>
            <option value="CRITICAL">Critical Risk</option>
          </select>
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ALL">All Classes</option>
            {getUniqueClasses().map(className => (
              <option key={className} value={className}>{className}</option>
            ))}
          </select>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <User className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900">{students.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <AlertTriangle className="w-8 h-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">At Risk</p>
              <p className="text-2xl font-bold text-gray-900">
                {students.filter(s => s.riskLevel === 'HIGH' || s.riskLevel === 'CRITICAL').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Grade</p>
              <p className="text-2xl font-bold text-gray-900">
                {(students.reduce((sum, s) => sum + s.overallGrade, 0) / students.length).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Activity className="w-8 h-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Engagement</p>
              <p className="text-2xl font-bold text-gray-900">
                {(students.reduce((sum, s) => sum + s.engagementScore, 0) / students.length).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Student Progress Overview</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Completion</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{student.name}</div>
                        <div className="text-sm text-gray-500">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.className}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {student.overallGrade >= 80 ? 
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" /> : 
                        <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                      }
                      <span className="text-sm font-medium">{student.overallGrade}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.attendancePercentage}%</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${student.completionPercentage}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500 mt-1">{student.completionPercentage}%</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRiskColor(student.riskLevel)}`}>
                      {getRiskIcon(student.riskLevel)}
                      <span className="ml-1">{student.riskLevel}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => {
                        setSelectedStudent(student);
                        setShowDetails(true);
                      }}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Details Modal */}
      {showDetails && selectedStudent && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {selectedStudent.name} - Progress Details
              </h3>
              <button
                onClick={() => setShowDetails(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="space-y-6">
              {/* Performance Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <Award className="w-6 h-6 text-blue-600" />
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-600">Overall Grade</p>
                      <p className="text-xl font-bold text-blue-600">{selectedStudent.overallGrade}%</p>
                    </div>
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <Calendar className="w-6 h-6 text-green-600" />
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-600">Attendance</p>
                      <p className="text-xl font-bold text-green-600">{selectedStudent.attendancePercentage}%</p>
                    </div>
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <Target className="w-6 h-6 text-purple-600" />
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-600">Completion</p>
                      <p className="text-xl font-bold text-purple-600">{selectedStudent.completionPercentage}%</p>
                    </div>
                  </div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <Activity className="w-6 h-6 text-orange-600" />
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-600">Engagement</p>
                      <p className="text-xl font-bold text-orange-600">{selectedStudent.engagementScore}%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk Assessment */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="text-md font-semibold text-gray-900 mb-3">Risk Assessment</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(selectedStudent.riskLevel)}`}>
                      {getRiskIcon(selectedStudent.riskLevel)}
                      <span className="ml-2">{selectedStudent.riskLevel} RISK</span>
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    Missed Assignments: <span className="font-medium">{selectedStudent.missedAssignments}</span>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-3">Recent Activity</h4>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {mockActivityLog.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <BookOpen className="w-5 h-5 text-gray-500 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.details}</p>
                        <p className="text-xs text-gray-500">
                          {activity.type} • {new Date(activity.time).toLocaleString()}
                        </p>
                      </div>
                      {activity.points && (
                        <span className="text-sm font-medium text-green-600">+{activity.points} pts</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  Send Message
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                  Schedule Meeting
                </button>
                <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default StudentProgressTracking;
