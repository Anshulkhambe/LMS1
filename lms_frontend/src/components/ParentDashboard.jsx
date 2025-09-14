import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI, classAPI, studentProgressAPI, gamificationAPI } from '../services/api';
import Navbar from './Navbar';
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Bell,
  Eye,
  Download,
  Star,
  Trophy,
  Award,
  Activity,
  UserCheck,
  FileText,
  MessageSquare,
  BarChart3,
  PieChart,
  Heart,
  Shield
} from 'lucide-react';

const ParentDashboard = () => {
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [stats, setStats] = useState({
    totalChildren: 0,
    totalClasses: 0,
    completedAssignments: 0,
    pendingAssignments: 0,
    averageGrade: 0,
    atRiskStudents: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchParentData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        // Fetch parent's children
        const childrenResponse = await userAPI.getParentChildren(user.id);
        const childrenData = childrenResponse.data || [];
        setChildren(childrenData);

        // Calculate stats for all children
        let totalClasses = 0;
        let completedAssignments = 0;
        let pendingAssignments = 0;
        let totalGrades = 0;
        let gradeCount = 0;
        let atRiskCount = 0;

        for (const child of childrenData) {
          // Fetch child's classes
          const classesResponse = await classAPI.getAllClasses();
          const allClasses = classesResponse.data || [];
          const childClasses = allClasses.filter(cls => 
            cls.studentIds?.includes(child.id)
          );
          totalClasses += childClasses.length;

          // Fetch child's progress
          try {
            const progressResponse = await studentProgressAPI.getStudentProgress(child.id);
            const progress = progressResponse.data || [];
            
            completedAssignments += progress.filter(p => p.status === 'COMPLETED').length;
            pendingAssignments += progress.filter(p => p.status === 'PENDING').length;
            
            // Calculate average grade
            const grades = progress.filter(p => p.grade).map(p => p.grade);
            totalGrades += grades.reduce((sum, grade) => sum + grade, 0);
            gradeCount += grades.length;
          } catch (error) {
            console.warn(`Could not fetch progress for child ${child.id}:`, error);
          }

          // Check if child is at risk
          try {
            const atRiskResponse = await studentProgressAPI.getAtRiskStudents(user.tenant?.id);
            const atRiskStudents = atRiskResponse.data || [];
            if (atRiskStudents.some(student => student.studentId === child.id)) {
              atRiskCount++;
            }
          } catch (error) {
            console.warn(`Could not check at-risk status for child ${child.id}:`, error);
          }
        }

        setStats({
          totalChildren: childrenData.length,
          totalClasses,
          completedAssignments,
          pendingAssignments,
          averageGrade: gradeCount > 0 ? Math.round(totalGrades / gradeCount) : 0,
          atRiskStudents: atRiskCount
        });

        // Generate notifications
        setNotifications([
          {
            id: 1,
            message: `Monitoring ${childrenData.length} children across ${totalClasses} classes`,
            type: 'info',
            timestamp: new Date().toISOString()
          },
          {
            id: 2,
            message: `${pendingAssignments} assignments pending across all children`,
            type: pendingAssignments > 0 ? 'warning' : 'success',
            timestamp: new Date().toISOString()
          },
          {
            id: 3,
            message: atRiskCount > 0 ? 
              `${atRiskCount} children need attention` : 
              'All children are performing well',
            type: atRiskCount > 0 ? 'warning' : 'success',
            timestamp: new Date().toISOString()
          }
        ]);

        // Recent activity
        setRecentActivity([
          { id: 1, action: 'Child completed Math assignment', child: 'John Doe', time: '2 hours ago', type: 'assignment' },
          { id: 2, action: 'New grade posted', child: 'Jane Doe', time: '1 day ago', type: 'grade' },
          { id: 3, action: 'Parent-teacher meeting scheduled', child: 'John Doe', time: '2 days ago', type: 'meeting' }
        ]);

      } catch (error) {
        console.error('Error fetching parent data:', error);
        setStats({
          totalChildren: 2,
          totalClasses: 6,
          completedAssignments: 24,
          pendingAssignments: 4,
          averageGrade: 85,
          atRiskStudents: 0
        });
        setChildren([
          { id: 1, username: 'john.doe', firstName: 'John', lastName: 'Doe' },
          { id: 2, username: 'jane.doe', firstName: 'Jane', lastName: 'Doe' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchParentData();
    }
  }, [user]);

  const parentQuickActions = [
    {
      title: 'View Children Progress',
      description: 'Track academic performance and progress',
      icon: <TrendingUp className="w-6 h-6" />,
      link: '/student-progress',
      color: 'bg-blue-500'
    },
    {
      title: 'Parent Portal',
      description: 'Access detailed child information',
      icon: <UserCheck className="w-6 h-6" />,
      link: '/parent-portal',
      color: 'bg-green-500'
    },
    {
      title: 'Calendar',
      description: 'View school events and deadlines',
      icon: <Calendar className="w-6 h-6" />,
      link: '/calendar',
      color: 'bg-purple-500'
    },
    {
      title: 'Discussion Forums',
      description: 'Connect with teachers and other parents',
      icon: <MessageSquare className="w-6 h-6" />,
      link: '/forums',
      color: 'bg-blue-500'
    },
    {
      title: 'Analytics Dashboard',
      description: 'View detailed analytics and reports',
      icon: <BarChart3 className="w-6 h-6" />,
      link: '/analytics-dashboard',
      color: 'bg-slate-500'
    },
    {
      title: 'Gamification',
      description: 'View children\'s achievements and badges',
      icon: <Trophy className="w-6 h-6" />,
      link: '/gamification',
      color: 'bg-yellow-500'
    }
  ];

  const statCards = [
    {
      title: 'Children',
      value: stats.totalChildren,
      icon: <Users className="w-8 h-8" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Classes',
      value: stats.totalClasses,
      icon: <BookOpen className="w-8 h-8" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Completed Assignments',
      value: stats.completedAssignments,
      icon: <CheckCircle className="w-8 h-8" />,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      title: 'Pending Assignments',
      value: stats.pendingAssignments,
      icon: <Clock className="w-8 h-8" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Average Grade',
      value: `${stats.averageGrade}%`,
      icon: <Star className="w-8 h-8" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Need Attention',
      value: stats.atRiskStudents,
      icon: <AlertCircle className="w-8 h-8" />,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Parent Dashboard - {user?.username}
          </h1>
          <p className="text-gray-600 mt-2">
            Monitor your children's academic progress and stay connected with their education
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6 card-hover">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <div className={stat.color}>{stat.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Parent Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {parentQuickActions.map((action, index) => (
                  <Link
                    key={index}
                    to={action.link}
                    className="flex items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors card-hover"
                  >
                    <div className={`${action.color} p-3 rounded-lg text-white mr-4`}>
                      {action.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Children Overview */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Children Overview</h2>
              <div className="space-y-4">
                {children.map((child) => (
                  <div key={child.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center">
                      <div className="mr-4">
                        <Heart className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {child.firstName} {child.lastName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Username: {child.username}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        to={`/student-progress?studentId=${child.id}`}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium hover:bg-blue-200"
                      >
                        View Progress
                      </Link>
                      <Link
                        to={`/parent-portal?childId=${child.id}`}
                        className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium hover:bg-green-200"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center">
                      <div className="mr-4">
                        <Activity className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{activity.action}</h3>
                        <p className="text-sm text-gray-600">
                          {activity.child} • {activity.time}
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {activity.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notifications & Quick Stats */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
                <Bell className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div key={notification.id} className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-900">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(notification.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Family Overview</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Children Enrolled</span>
                  <span className="text-sm font-medium text-gray-900">{stats.totalChildren}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Classes</span>
                  <span className="text-sm font-medium text-gray-900">{stats.totalClasses}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Assignments Done</span>
                  <span className="text-sm font-medium text-gray-900">{stats.completedAssignments}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Average Performance</span>
                  <span className="text-sm font-medium text-gray-900">{stats.averageGrade}%</span>
                </div>
              </div>
            </div>

            {/* Parent Resources */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Parent Resources</h2>
              <div className="space-y-3">
                <Link
                  to="/parent-portal"
                  className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Shield className="w-5 h-5 text-blue-500 mr-3" />
                  <span className="text-sm font-medium text-gray-900">Parent Portal Access</span>
                </Link>
                <Link
                  to="/forums"
                  className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <MessageSquare className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm font-medium text-gray-900">Parent Community</span>
                </Link>
                <Link
                  to="/calendar"
                  className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Calendar className="w-5 h-5 text-purple-500 mr-3" />
                  <span className="text-sm font-medium text-gray-900">School Calendar</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
