import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  BookOpen, 
  Calendar, 
  Award,
  Clock,
  Target,
  CheckCircle,
  MessageSquare,
  FileText,
  PieChart,
  Activity
} from 'lucide-react';
import { analyticsAPI, studentProgressAPI } from '../services/api';

const InstructorDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [selectedClass, setSelectedClass] = useState('all');
  const [timeRange, setTimeRange] = useState('week');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, [selectedClass]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      // For demo purposes, using instructor ID 1 and class ID 1
      const metricsResponse = await analyticsAPI.getInstructorMetrics(1, 1);
      const atRiskResponse = await studentProgressAPI.getAtRiskStudents(1);
      
      setDashboardData({
        ...mockDashboardData,
        metrics: metricsResponse.data,
        atRiskStudents: atRiskResponse.data || []
      });
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Error fetching dashboard data:', err);
      // Fallback to mock data on error
      setDashboardData(mockDashboardData);
    } finally {
      setLoading(false);
    }
  };

  // Mock data for fallback
  const mockDashboardData = {
    classes: [
      { id: 1, name: "Mathematics 101", students: 25 },
      { id: 2, name: "Physics 201", students: 18 },
      { id: 3, name: "Chemistry 301", students: 22 }
    ],
    metrics: {
      totalStudents: 65,
      activeStudents: 58,
      averageGrade: 78.5,
      averageAttendance: 85.2,
      pendingGrading: 12,
      atRiskStudents: 8,
      topPerformers: 15,
      engagementScore: 72.3
    },
    recentActivity: [
      { type: "assessment", student: "Alice Johnson", action: "Submitted Midterm Exam", time: "2 hours ago", grade: 92 },
      { type: "assignment", student: "Bob Smith", action: "Late submission: Problem Set 3", time: "4 hours ago", grade: null },
      { type: "forum", student: "Carol Davis", action: "Posted in Discussion Forum", time: "6 hours ago", grade: null },
      { type: "grade", student: "David Wilson", action: "Received grade for Quiz 5", time: "1 day ago", grade: 88 }
    ],
    gradeDistribution: [
      { range: "90-100%", count: 15, percentage: 23 },
      { range: "80-89%", count: 22, percentage: 34 },
      { range: "70-79%", count: 18, percentage: 28 },
      { range: "60-69%", count: 8, percentage: 12 },
      { range: "Below 60%", count: 2, percentage: 3 }
    ],
    atRiskStudents: [
      { id: 1, name: "Bob Smith", riskLevel: "HIGH", grade: 65, attendance: 72, issues: ["Low grades", "Poor attendance"] },
      { id: 2, name: "Jane Doe", riskLevel: "MEDIUM", grade: 68, attendance: 88, issues: ["Declining performance"] },
      { id: 3, name: "Mike Wilson", riskLevel: "HIGH", grade: 58, attendance: 65, issues: ["Multiple missing assignments"] }
    ]
  };

  // Remove mock auto-fill; rely on real API via fetchDashboardData

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'LOW': return 'text-green-600 bg-green-100';
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-100';
      case 'HIGH': return 'text-red-600 bg-red-100';
      case 'CRITICAL': return 'text-red-800 bg-red-200';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Instructor Dashboard</h1>
        <div className="flex space-x-4">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Classes</option>
            {dashboardData.classes.map(cls => (
              <option key={cls.id} value={cls.id}>{cls.name}</option>
            ))}
          </select>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="semester">This Semester</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardData.metrics.totalStudents}</p>
              <p className="text-xs text-green-600">
                {dashboardData.metrics.activeStudents} active
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Award className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Grade</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardData.metrics.averageGrade}%</p>
              <p className="text-xs text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +2.3% from last week
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <AlertTriangle className="w-8 h-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">At Risk Students</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardData.metrics.atRiskStudents}</p>
              <p className="text-xs text-red-600">Needs attention</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Clock className="w-8 h-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Grading</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardData.metrics.pendingGrading}</p>
              <p className="text-xs text-orange-600">Items to grade</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grade Distribution */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Grade Distribution</h2>
          <div className="space-y-4">
            {dashboardData.gradeDistribution.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 w-20">{item.range}</span>
                <div className="flex-1 mx-4">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-blue-600 h-4 rounded-full flex items-center justify-end pr-2"
                      style={{ width: `${item.percentage}%` }}
                    >
                      <span className="text-xs text-white font-medium">{item.count}</span>
                    </div>
                  </div>
                </div>
                <span className="text-sm text-gray-600 w-12">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* At Risk Students */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">At Risk Students</h2>
          <div className="space-y-4">
            {dashboardData.atRiskStudents.map((student) => (
              <div key={student.id} className="p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{student.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(student.riskLevel)}`}>
                    {student.riskLevel}
                  </span>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Grade: {student.grade}% | Attendance: {student.attendance}%</p>
                  <p className="text-xs text-red-600">
                    Issues: {student.issues.join(', ')}
                  </p>
                </div>
                <button className="mt-2 text-xs text-blue-600 hover:text-blue-800">
                  View Details →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4 max-h-80 overflow-y-auto">
            {dashboardData.recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  {activity.type === 'assessment' && <Award className="w-5 h-5 text-blue-600" />}
                  {activity.type === 'assignment' && <BookOpen className="w-5 h-5 text-green-600" />}
                  {activity.type === 'forum' && <MessageSquare className="w-5 h-5 text-purple-600" />}
                  {activity.type === 'grade' && <TrendingUp className="w-5 h-5 text-orange-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.student}</p>
                  <p className="text-sm text-gray-600">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
                {activity.grade && (
                  <span className="text-sm font-medium text-green-600">{activity.grade}%</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <FileText className="w-8 h-8 text-blue-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">Create Assessment</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <BookOpen className="w-8 h-8 text-green-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">Grade Assignments</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <BarChart3 className="w-8 h-8 text-purple-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">View Analytics</span>
            </button>
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <MessageSquare className="w-8 h-8 text-orange-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">Send Message</span>
            </button>
          </div>
        </div>
      </div>

      {/* Performance Trends */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Trends</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-3">
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Grade Trend</h3>
            <p className="text-sm text-gray-600 mb-2">Average class performance</p>
            <p className="text-2xl font-bold text-blue-600">+5.2%</p>
            <p className="text-xs text-green-600">Improving</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-3">
              <Calendar className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Attendance</h3>
            <p className="text-sm text-gray-600 mb-2">Class attendance rate</p>
            <p className="text-2xl font-bold text-green-600">{dashboardData.metrics.averageAttendance}%</p>
            <p className="text-xs text-green-600">Stable</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mx-auto mb-3">
              <Activity className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Engagement</h3>
            <p className="text-sm text-gray-600 mb-2">Student engagement score</p>
            <p className="text-2xl font-bold text-purple-600">{dashboardData.metrics.engagementScore}%</p>
            <p className="text-xs text-yellow-600">Needs attention</p>
          </div>
        </div>
      </div>

      {/* Class Breakdown */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Class Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Students</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">At Risk</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dashboardData.classes.map((cls) => (
                <tr key={cls.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <BookOpen className="w-5 h-5 text-blue-600 mr-3" />
                      <span className="text-sm font-medium text-gray-900">{cls.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{cls.students}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm font-medium">78.5%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">85.2%</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      2 students
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                    <button className="text-green-600 hover:text-green-900">Analyze</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Action Items</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div className="flex items-center">
                <AlertTriangle className="w-5 h-5 text-red-600 mr-3" />
                <span className="text-sm font-medium text-gray-900">Review at-risk students</span>
              </div>
              <span className="text-xs text-red-600 font-medium">High Priority</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-orange-600 mr-3" />
                <span className="text-sm font-medium text-gray-900">Grade pending assignments</span>
              </div>
              <span className="text-xs text-orange-600 font-medium">12 items</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center">
                <MessageSquare className="w-5 h-5 text-blue-600 mr-3" />
                <span className="text-sm font-medium text-gray-900">Respond to forum posts</span>
              </div>
              <span className="text-xs text-blue-600 font-medium">5 new</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Top Performers:</span>
              <span className="text-sm font-medium text-green-600">{dashboardData.metrics.topPerformers} students</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Average Engagement:</span>
              <span className="text-sm font-medium text-purple-600">{dashboardData.metrics.engagementScore}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Active Students:</span>
              <span className="text-sm font-medium text-blue-600">{dashboardData.metrics.activeStudents}/{dashboardData.metrics.totalStudents}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Completion Rate:</span>
              <span className="text-sm font-medium text-indigo-600">82.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
