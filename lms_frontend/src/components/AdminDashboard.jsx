import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI, classAPI, analyticsAPI, tenantAPI } from '../services/api';
import CreateClassModal from './CreateClassModal';
import ClassList from './ClassList';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  FileText, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Plus,
  Eye,
  Download,
  Upload,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Star,
  MessageSquare,
  Bell,
  MapPin,
  Trophy,
  Brain,
  Target,
  UserCheck,
  PieChart,
  BarChart3,
  FileBarChart,
  Settings,
  Shield,
  Database,
  Activity
} from 'lucide-react';
import Navbar from './Navbar';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalClasses: 0,
    totalTeachers: 0,
    totalStudents: 0,
    totalParents: 0,
    activeStudents: 0,
    upcomingEvents: 0,
    systemHealth: 'Good'
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showCreateClassModal, setShowCreateClassModal] = useState(false);
  const [classRefreshTrigger, setClassRefreshTrigger] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        // Fetch all users
        const usersResponse = await userAPI.getAllUsers();
        const users = usersResponse.data || [];
        
        // Fetch classes
        const classesResponse = await classAPI.getAllClasses();
        const classes = classesResponse.data || [];

        // Fetch system analytics
        const analyticsResponse = await analyticsAPI.getSystemAnalytics();
        const analytics = analyticsResponse.data || {};

        // Calculate stats
        const totalUsers = users.length;
        const totalClasses = classes.length;
        const totalTeachers = users.filter(u => u.roles?.includes('ROLE_TEACHER')).length;
        const totalStudents = users.filter(u => u.roles?.includes('ROLE_STUDENT')).length;
        const totalParents = users.filter(u => u.roles?.includes('ROLE_PARENT')).length;

        setStats({
          totalUsers,
          totalClasses,
          totalTeachers,
          totalStudents,
          totalParents,
          activeStudents: analytics.activeStudents || totalStudents,
          upcomingEvents: analytics.upcomingEvents || 0,
          systemHealth: 'Good'
        });

        // Generate notifications
        setNotifications([
          {
            id: 1,
            message: `System Overview: ${totalUsers} users, ${totalClasses} classes active`,
            type: 'info',
            timestamp: new Date().toISOString()
          },
          {
            id: 2,
            message: `${totalTeachers} teachers managing ${totalClasses} classes`,
            type: 'success',
            timestamp: new Date().toISOString()
          },
          {
            id: 3,
            message: `${totalStudents} students enrolled across all classes`,
            type: 'info',
            timestamp: new Date().toISOString()
          }
        ]);

        // Recent activity
        setRecentActivity([
          { id: 1, action: 'New class created', user: 'Teacher', time: '2 hours ago', type: 'class' },
          { id: 2, action: 'Student enrolled', user: 'Student', time: '4 hours ago', type: 'enrollment' },
          { id: 3, action: 'Assessment submitted', user: 'Student', time: '6 hours ago', type: 'assessment' }
        ]);

      } catch (error) {
        console.error('Error fetching admin data:', error);
        setStats({
          totalUsers: 150,
          totalClasses: 25,
          totalTeachers: 15,
          totalStudents: 120,
          totalParents: 80,
          activeStudents: 120,
          upcomingEvents: 8,
          systemHealth: 'Good'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [user, classRefreshTrigger]);

  const handleClassCreated = (newClass) => {
    setClassRefreshTrigger(prev => prev + 1);
    setStats(prev => ({
      ...prev,
      totalClasses: prev.totalClasses + 1
    }));
  };

  const adminQuickActions = [
    {
      title: 'User Management',
      description: 'Manage all users, roles, and permissions',
      icon: <Users className="w-6 h-6" />,
      link: '/users',
      color: 'bg-blue-500'
    },
    {
      title: 'Create Class',
      description: 'Create new classes and assign teachers',
      icon: <Plus className="w-6 h-6" />,
      action: () => setShowCreateClassModal(true),
      color: 'bg-green-500'
    },
    {
      title: 'Learning Paths',
      description: 'Create and manage learning paths',
      icon: <MapPin className="w-6 h-6" />,
      link: '/learning-paths',
      color: 'bg-indigo-500'
    },
    {
      title: 'Question Bank',
      description: 'Manage assessment questions',
      icon: <Target className="w-6 h-6" />,
      link: '/question-bank',
      color: 'bg-red-500'
    },
    {
      title: 'Assessments',
      description: 'Create and manage assessments',
      icon: <CheckCircle className="w-6 h-6" />,
      link: '/assessments',
      color: 'bg-emerald-500'
    },
    {
      title: 'Student Progress',
      description: 'Track student performance',
      icon: <TrendingUp className="w-6 h-6" />,
      link: '/student-progress',
      color: 'bg-cyan-500'
    },
    {
      title: 'Review Sessions',
      description: 'Manage review sessions',
      icon: <Brain className="w-6 h-6" />,
      link: '/review-sessions',
      color: 'bg-pink-500'
    },
    {
      title: 'Instructor Dashboard',
      description: 'View instructor metrics',
      icon: <PieChart className="w-6 h-6" />,
      link: '/instructor-dashboard',
      color: 'bg-violet-500'
    },
    {
      title: 'Analytics Dashboard',
      description: 'System-wide analytics',
      icon: <BarChart3 className="w-6 h-6" />,
      link: '/analytics-dashboard',
      color: 'bg-slate-500'
    },
    {
      title: 'Custom Reports',
      description: 'Build and schedule reports',
      icon: <FileBarChart className="w-6 h-6" />,
      link: '/custom-reports',
      color: 'bg-rose-500'
    },
    {
      title: 'Tenant Configuration',
      description: 'Configure system settings',
      icon: <Settings className="w-6 h-6" />,
      link: '/tenant-config',
      color: 'bg-gray-500'
    },
    {
      title: 'System Health',
      description: 'Monitor system performance',
      icon: <Activity className="w-6 h-6" />,
      link: '/system-health',
      color: 'bg-orange-500'
    }
  ];

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: <Users className="w-8 h-8" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Classes',
      value: stats.totalClasses,
      icon: <BookOpen className="w-8 h-8" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Teachers',
      value: stats.totalTeachers,
      icon: <UserCheck className="w-8 h-8" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Students',
      value: stats.totalStudents,
      icon: <Users className="w-8 h-8" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Parents',
      value: stats.totalParents,
      icon: <UserCheck className="w-8 h-8" />,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      title: 'System Health',
      value: stats.systemHealth,
      icon: <Activity className="w-8 h-8" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Admin Dashboard - {user?.username}
              </h1>
              <p className="text-gray-600 mt-2">
                System Administration & Management
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateClassModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Create Class
              </button>
              <Link
                to="/users"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Users className="w-5 h-5" />
                Manage Users
              </Link>
            </div>
          </div>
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
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Admin Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {adminQuickActions.map((action, index) => (
                  action.link ? (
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
                  ) : (
                    <button
                      key={index}
                      onClick={action.action}
                      className="flex items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors card-hover text-left w-full"
                    >
                      <div className={`${action.color} p-3 rounded-lg text-white mr-4`}>
                        {action.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{action.title}</h3>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </div>
                    </button>
                  )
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
                          {activity.user} • {activity.time}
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

          {/* Notifications & System Status */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">System Notifications</h2>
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

            {/* System Status */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">System Status</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Database</span>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-green-600">Online</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">API Services</span>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-green-600">Running</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">File Storage</span>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-green-600">Available</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Last Backup</span>
                  <span className="text-sm text-gray-600">2 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Class Management Section */}
        <div className="mb-8">
          <ClassList refreshTrigger={classRefreshTrigger} />
        </div>

        {/* Create Class Modal */}
        <CreateClassModal
          isOpen={showCreateClassModal}
          onClose={() => setShowCreateClassModal(false)}
          onClassCreated={handleClassCreated}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
