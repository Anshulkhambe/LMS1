import React, { useState, useEffect } from 'react';
import { 
  User, 
  Bell, 
  Calendar, 
  BookOpen, 
  TrendingUp, 
  MessageSquare, 
  Phone, 
  Mail,
  ChevronRight,
  Award,
  Clock,
  AlertTriangle,
  Activity
} from 'lucide-react';
import { parentPortalAPI } from '../services/api';

const ParentPortal = () => {
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchParentData();
  }, []);

  const fetchParentData = async () => {
    try {
      setLoading(true);
      setError(null);
      // For demo purposes, using parent ID 1
      const response = await parentPortalAPI.getParentAccess(1);
      setChildren(response.data || []);
      if (response.data && response.data.length > 0) {
        setSelectedChild(response.data[0]);
      }
    } catch (err) {
      setError('Failed to load parent portal data');
      console.error('Error fetching parent data:', err);
      // Fallback to mock data on error
      setChildren(mockChildren);
      setSelectedChild(mockChildren[0]);
    } finally {
      setLoading(false);
    }
  };

  // Mock data for fallback
  const mockChildren = [
    {
      id: 1,
      name: "Emma Johnson",
      grade: "10th Grade",
      className: "Mathematics 101",
      overallGrade: 87.5,
      attendancePercentage: 92.0,
      completionPercentage: 85.0,
      engagementScore: 78.0,
      riskLevel: "LOW",
      lastActivity: "2024-01-15T14:30:00",
      upcomingAssignments: 3,
      recentGrades: [88, 92, 85, 90]
    },
    {
      id: 2,
      name: "James Johnson",
      grade: "8th Grade",
      className: "Science 201",
      overallGrade: 72.0,
      attendancePercentage: 88.0,
      completionPercentage: 70.0,
      engagementScore: 65.0,
      riskLevel: "MEDIUM",
      lastActivity: "2024-01-14T16:20:00",
      upcomingAssignments: 2,
      recentGrades: [75, 68, 78, 70]
    }
  ];

  const mockNotifications = [
    {
      id: 1,
      type: "grade",
      message: "Emma received a new grade: 92% on Math Quiz 5",
      time: "2024-01-15T10:30:00",
      read: false
    },
    {
      id: 2,
      type: "assignment",
      message: "James has an upcoming assignment due tomorrow",
      time: "2024-01-15T09:15:00",
      read: false
    },
    {
      id: 3,
      type: "attendance",
      message: "Emma was marked present for today's class",
      time: "2024-01-15T08:00:00",
      read: true
    }
  ];

  const mockActivity = [
    { type: "ASSESSMENT_SUBMIT", time: "2024-01-15T14:30:00", details: "Completed Science Quiz 3", grade: 88 },
    { type: "ASSIGNMENT_SUBMIT", time: "2024-01-15T12:15:00", details: "Submitted Math Homework 8", grade: 92 },
    { type: "CONTENT_VIEW", time: "2024-01-15T10:45:00", details: "Watched Algebra Video Lesson", timeSpent: 35 },
    { type: "FORUM_POST", time: "2024-01-14T16:20:00", details: "Asked question about quadratic equations", engagement: 2 }
  ];

  useEffect(() => {
    setTimeout(() => {
      setChildren(mockChildren);
      setNotifications(mockNotifications);
      setSelectedChild(mockChildren[0]);
      setLoading(false);
    }, 1000);
  }, []);

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'LOW': return 'text-green-600 bg-green-100';
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-100';
      case 'HIGH': return 'text-red-600 bg-red-100';
      case 'CRITICAL': return 'text-red-800 bg-red-200';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'grade': return <Award className="w-5 h-5 text-blue-600" />;
      case 'assignment': return <BookOpen className="w-5 h-5 text-orange-600" />;
      case 'attendance': return <Calendar className="w-5 h-5 text-green-600" />;
      default: return <Bell className="w-5 h-5 text-gray-600" />;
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
        <h1 className="text-3xl font-bold text-gray-900">Parent Portal</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Bell className="w-6 h-6 text-gray-600" />
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Children Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">My Children</h2>
            <div className="space-y-3">
              {children.map((child) => (
                <div
                  key={child.id}
                  onClick={() => setSelectedChild(child)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedChild?.id === child.id ? 'bg-blue-100 border-blue-300' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">{child.name}</p>
                      <p className="text-xs text-gray-500">{child.grade}</p>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(child.riskLevel)}`}>
                      {child.riskLevel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-lg shadow p-4 mt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {notifications.map((notification) => (
                <div key={notification.id} className={`p-3 rounded-lg ${notification.read ? 'bg-gray-50' : 'bg-blue-50'}`}>
                  <div className="flex items-start">
                    {getNotificationIcon(notification.type)}
                    <div className="ml-3 flex-1">
                      <p className="text-sm text-gray-900">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(notification.time).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {selectedChild && (
            <div className="bg-white rounded-lg shadow">
              {/* Tab Navigation */}
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 px-6">
                  {[
                    { id: 'overview', name: 'Overview', icon: TrendingUp },
                    { id: 'grades', name: 'Grades', icon: Award },
                    { id: 'attendance', name: 'Attendance', icon: Calendar },
                    { id: 'activity', name: 'Activity', icon: Activity }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <tab.icon className="w-4 h-4 mr-2" />
                      {tab.name}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
                        <div className="flex items-center">
                          <Award className="w-8 h-8" />
                          <div className="ml-4">
                            <p className="text-blue-100">Overall Grade</p>
                            <p className="text-2xl font-bold">{selectedChild.overallGrade}%</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
                        <div className="flex items-center">
                          <Calendar className="w-8 h-8" />
                          <div className="ml-4">
                            <p className="text-green-100">Attendance</p>
                            <p className="text-2xl font-bold">{selectedChild.attendancePercentage}%</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-lg text-white">
                        <div className="flex items-center">
                          <Target className="w-8 h-8" />
                          <div className="ml-4">
                            <p className="text-purple-100">Completion</p>
                            <p className="text-2xl font-bold">{selectedChild.completionPercentage}%</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Stats</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Upcoming Assignments:</span>
                            <span className="font-medium">{selectedChild.upcomingAssignments}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Engagement Score:</span>
                            <span className="font-medium">{selectedChild.engagementScore}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Last Activity:</span>
                            <span className="font-medium">
                              {new Date(selectedChild.lastActivity).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Recent Grades</h3>
                        <div className="space-y-2">
                          {selectedChild.recentGrades.map((grade, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <span className="text-gray-600">Assessment {index + 1}:</span>
                              <span className={`font-medium ${grade >= 80 ? 'text-green-600' : grade >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>
                                {grade}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Grades Tab */}
                {activeTab === 'grades' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Grade History</h3>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">Current Average:</span>
                        <span className="text-lg font-bold text-blue-600">{selectedChild.overallGrade}%</span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {selectedChild.recentGrades.map((grade, index) => (
                          <div key={index} className="bg-white p-4 rounded-lg">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Quiz {index + 1}</span>
                              <span className={`text-lg font-bold ${grade >= 80 ? 'text-green-600' : grade >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>
                                {grade}%
                              </span>
                            </div>
                            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${grade >= 80 ? 'bg-green-500' : grade >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                style={{ width: `${grade}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Attendance Tab */}
                {activeTab === 'attendance' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Attendance Record</h3>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">Attendance Rate:</span>
                        <span className="text-lg font-bold text-green-600">{selectedChild.attendancePercentage}%</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-3">This Month</h4>
                        <div className="grid grid-cols-7 gap-1">
                          {Array.from({ length: 31 }, (_, i) => (
                            <div
                              key={i}
                              className={`w-8 h-8 rounded flex items-center justify-center text-xs ${
                                Math.random() > 0.1 ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                              }`}
                            >
                              {i + 1}
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between mt-3 text-sm">
                          <span className="flex items-center">
                            <div className="w-3 h-3 bg-green-200 rounded mr-2"></div>
                            Present
                          </span>
                          <span className="flex items-center">
                            <div className="w-3 h-3 bg-red-200 rounded mr-2"></div>
                            Absent
                          </span>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-3">Attendance Summary</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Total Classes:</span>
                            <span className="font-medium">28</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Classes Attended:</span>
                            <span className="font-medium text-green-600">26</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Absences:</span>
                            <span className="font-medium text-red-600">2</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Tardies:</span>
                            <span className="font-medium text-yellow-600">1</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Activity Tab */}
                {activeTab === 'activity' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                    <div className="space-y-4">
                      {mockActivity.map((activity, index) => (
                        <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                          <div className="flex-shrink-0">
                            {activity.type === 'ASSESSMENT_SUBMIT' && <Award className="w-6 h-6 text-blue-600" />}
                            {activity.type === 'ASSIGNMENT_SUBMIT' && <BookOpen className="w-6 h-6 text-green-600" />}
                            {activity.type === 'CONTENT_VIEW' && <Eye className="w-6 h-6 text-purple-600" />}
                            {activity.type === 'FORUM_POST' && <MessageCircle className="w-6 h-6 text-orange-600" />}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{activity.details}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(activity.time).toLocaleString()}
                            </p>
                            {activity.grade && (
                              <p className="text-sm text-green-600 mt-1">Grade: {activity.grade}%</p>
                            )}
                            {activity.timeSpent && (
                              <p className="text-sm text-blue-600 mt-1">Time spent: {activity.timeSpent} minutes</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Communication Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Communication</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <MessageCircle className="w-6 h-6 text-gray-400 mr-2" />
            <span className="text-gray-600">Message Teacher</span>
          </button>
          <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors">
            <Calendar className="w-6 h-6 text-gray-400 mr-2" />
            <span className="text-gray-600">Schedule Meeting</span>
          </button>
          <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors">
            <BookOpen className="w-6 h-6 text-gray-400 mr-2" />
            <span className="text-gray-600">Request Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentPortal;
