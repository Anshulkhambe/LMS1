import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI, classAPI, analyticsAPI, studentProgressAPI } from '../services/api';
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
  GraduationCap,
  ClipboardList,
  BookMarked,
  Award
} from 'lucide-react';
import Navbar from './Navbar';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    myClasses: 0,
    totalStudents: 0,
    pendingGrading: 0,
    upcomingEvents: 0,
    atRiskStudents: 0,
    averageEngagement: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showCreateClassModal, setShowCreateClassModal] = useState(false);
  const [classRefreshTrigger, setClassRefreshTrigger] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeacherData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        // Fetch teacher's classes
        const classesResponse = await classAPI.getAllClasses();
        const allClasses = classesResponse.data || [];
        const myClasses = allClasses.filter(cls => cls.instructorId === user.id);

        // Fetch instructor metrics
        const instructorMetricsResponse = await analyticsAPI.getInstructorMetrics(user.id);
        const metrics = instructorMetricsResponse.data || {};

        // Fetch at-risk students
        const atRiskResponse = await studentProgressAPI.getAtRiskStudents(user.tenant?.id);
        const atRiskStudents = atRiskResponse.data || [];

        // Calculate stats
        const totalStudents = myClasses.reduce((sum, cls) => sum + (cls.studentIds?.length || 0), 0);

        setStats({
          myClasses: myClasses.length,
          totalStudents,
          pendingGrading: metrics.pendingGrading || 0,
          upcomingEvents: metrics.upcomingEvents || 0,
          atRiskStudents: atRiskStudents.length,
          averageEngagement: metrics.averageEngagement || 0
        });

        // Generate notifications
        setNotifications([
          {
            id: 1,
            message: `You have ${myClasses.length} active classes with ${totalStudents} students`,
            type: 'info',
            timestamp: new Date().toISOString()
          },
          {
            id: 2,
            message: `${metrics.pendingGrading || 0} assignments need grading`,
            type: 'warning',
            timestamp: new Date().toISOString()
          },
          {
            id: 3,
            message: `${atRiskStudents.length} students need attention`,
            type: atRiskStudents.length > 0 ? 'warning' : 'success',
            timestamp: new Date().toISOString()
          }
        ]);

        // Recent activity
        setRecentActivity([
          { id: 1, action: 'New assignment created', class: 'Math 101', time: '1 hour ago', type: 'assignment' },
          { id: 2, action: 'Student submitted quiz', class: 'Science 201', time: '3 hours ago', type: 'submission' },
          { id: 3, action: 'Class attendance updated', class: 'English 301', time: '5 hours ago', type: 'attendance' }
        ]);

      } catch (error) {
        console.error('Error fetching teacher data:', error);
        setStats({
          myClasses: 3,
          totalStudents: 45,
          pendingGrading: 8,
          upcomingEvents: 5,
          atRiskStudents: 2,
          averageEngagement: 78
        });
      } finally {
        setLoading(false);
      }
    };

    fetchTeacherData();
  }, [user, classRefreshTrigger]);

  const handleClassCreated = (newClass) => {
    setClassRefreshTrigger(prev => prev + 1);
    setStats(prev => ({
      ...prev,
      myClasses: prev.myClasses + 1
    }));
  };

  const teacherQuickActions = [
    {
      title: 'Create Class',
      description: 'Create a new class and set up curriculum',
      icon: <Plus className="w-6 h-6" />,
      action: () => setShowCreateClassModal(true),
      color: 'bg-blue-500'
    },
    {
      title: 'Learning Paths',
      description: 'Create personalized learning journeys',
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
      title: 'Create Assessment',
      description: 'Create quizzes and exams',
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
      description: 'Create practice sessions',
      icon: <Brain className="w-6 h-6" />,
      link: '/review-sessions',
      color: 'bg-pink-500'
    },
    {
      title: 'Grading Center',
      description: 'Grade student submissions',
      icon: <Star className="w-6 h-6" />,
      link: '/grading',
      color: 'bg-amber-500'
    },
    {
      title: 'Content Management',
      description: 'Upload and organize materials',
      icon: <FileText className="w-6 h-6" />,
      link: '/content',
      color: 'bg-teal-500'
    },
    {
      title: 'Instructor Dashboard',
      description: 'View detailed metrics',
      icon: <PieChart className="w-6 h-6" />,
      link: '/instructor-dashboard',
      color: 'bg-violet-500'
    },
    {
      title: 'Custom Reports',
      description: 'Generate class reports',
      icon: <FileBarChart className="w-6 h-6" />,
      link: '/custom-reports',
      color: 'bg-rose-500'
    },
    {
      title: 'Discussion Forums',
      description: 'Moderate class discussions',
      icon: <MessageSquare className="w-6 h-6" />,
      link: '/forums',
      color: 'bg-blue-500'
    },
    {
      title: 'Calendar',
      description: 'Manage class schedule',
      icon: <Calendar className="w-6 h-6" />,
      link: '/calendar',
      color: 'bg-green-500'
    }
  ];

  const statCards = [
    {
      title: 'My Classes',
      value: stats.myClasses,
      icon: <BookOpen className="w-8 h-8" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: <Users className="w-8 h-8" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Pending Grading',
      value: stats.pendingGrading,
      icon: <ClipboardList className="w-8 h-8" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Upcoming Events',
      value: stats.upcomingEvents,
      icon: <Clock className="w-8 h-8" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'At-Risk Students',
      value: stats.atRiskStudents,
      icon: <AlertCircle className="w-8 h-8" />,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Avg Engagement',
      value: `${stats.averageEngagement}%`,
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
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
                Teacher Dashboard - {user?.username}
              </h1>
              <p className="text-gray-600 mt-2">
                Manage your classes, students, and teaching materials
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
                to="/grading"
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
              >
                <ClipboardList className="w-5 h-5" />
                Grade Assignments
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
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Teacher Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {teacherQuickActions.map((action, index) => (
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
                        <GraduationCap className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{activity.action}</h3>
                        <p className="text-sm text-gray-600">
                          {activity.class} • {activity.time}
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
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Stats</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Classes This Week</span>
                  <span className="text-sm font-medium text-gray-900">{stats.myClasses}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Students Engaged</span>
                  <span className="text-sm font-medium text-gray-900">{stats.totalStudents}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Assignments Due</span>
                  <span className="text-sm font-medium text-gray-900">{stats.upcomingEvents}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Need Attention</span>
                  <span className="text-sm font-medium text-red-600">{stats.atRiskStudents}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* My Classes Section */}
        <div className="mb-8">
          <ClassList refreshTrigger={classRefreshTrigger} showOnlyMyClasses={true} />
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

export default TeacherDashboard;
