import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  BookOpen, 
  Users, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  FileText,
  Target,
  Star,
  Calendar,
  BarChart3,
  Plus,
  Eye
} from 'lucide-react';
import Navbar from './Navbar';

const AssessmentDashboard = () => {
  const { user, isAdmin, isTeacher } = useAuth();
  const [stats, setStats] = useState({
    totalQuestions: 0,
    totalAssessments: 0,
    pendingGrading: 0,
    avgScore: 0,
    activeAssessments: 0,
    completedAttempts: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with actual API calls
    const mockStats = {
      totalQuestions: 245,
      totalAssessments: 18,
      pendingGrading: 12,
      avgScore: 78,
      activeAssessments: 5,
      completedAttempts: 156
    };

    const mockActivity = [
      {
        id: 1,
        type: 'assessment_created',
        title: 'JavaScript Fundamentals Quiz created',
        time: '2 hours ago',
        user: 'Prof. Wilson'
      },
      {
        id: 2,
        type: 'submission_graded',
        title: 'React Project graded for John Doe',
        time: '3 hours ago',
        user: 'Prof. Smith'
      },
      {
        id: 3,
        type: 'question_added',
        title: '5 new questions added to Database Design',
        time: '5 hours ago',
        user: 'Prof. Johnson'
      },
      {
        id: 4,
        type: 'attempt_completed',
        title: 'Jane Smith completed Python Basics Quiz',
        time: '6 hours ago',
        user: 'Jane Smith'
      }
    ];

    setTimeout(() => {
      setStats(mockStats);
      setRecentActivity(mockActivity);
      setLoading(false);
    }, 1000);
  }, []);

  const quickActions = [
    {
      title: 'Question Bank',
      description: 'Manage assessment questions',
      icon: <Target className="w-6 h-6" />,
      link: '/question-bank',
      color: 'bg-red-500'
    },
    {
      title: 'Create Assessment',
      description: 'Create new quiz or exam',
      icon: <Plus className="w-6 h-6" />,
      link: '/assessments',
      color: 'bg-blue-500'
    },
    {
      title: 'Grading Center',
      description: 'Grade student submissions',
      icon: <Star className="w-6 h-6" />,
      link: '/grading',
      color: 'bg-amber-500'
    },
    {
      title: 'Auto-Grading Results',
      description: 'View automated grading results',
      icon: <CheckCircle className="w-6 h-6" />,
      link: '/auto-grading',
      color: 'bg-green-500'
    },
    {
      title: 'Offline Assignments',
      description: 'Manage manual assignments',
      icon: <FileText className="w-6 h-6" />,
      link: '/offline-assignments',
      color: 'bg-purple-500'
    },
    {
      title: 'Assessment Analytics',
      description: 'View performance insights',
      icon: <BarChart3 className="w-6 h-6" />,
      link: '/learning-analytics',
      color: 'bg-teal-500'
    }
  ];

  const statCards = [
    {
      title: 'Total Questions',
      value: stats.totalQuestions,
      icon: <Target className="w-8 h-8" />,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Total Assessments',
      value: stats.totalAssessments,
      icon: <BookOpen className="w-8 h-8" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Pending Grading',
      value: stats.pendingGrading,
      icon: <Clock className="w-8 h-8" />,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Average Score',
      value: `${stats.avgScore}%`,
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Active Assessments',
      value: stats.activeAssessments,
      icon: <CheckCircle className="w-8 h-8" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Completed Attempts',
      value: stats.completedAttempts,
      icon: <Users className="w-8 h-8" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const getActivityIcon = (type) => {
    switch (type) {
      case 'assessment_created': return <Plus className="w-4 h-4 text-blue-600" />;
      case 'submission_graded': return <Star className="w-4 h-4 text-green-600" />;
      case 'question_added': return <Target className="w-4 h-4 text-red-600" />;
      case 'attempt_completed': return <CheckCircle className="w-4 h-4 text-purple-600" />;
      default: return <FileText className="w-4 h-4 text-gray-600" />;
    }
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
          <h1 className="text-3xl font-bold text-gray-900">Assessment & Evaluation</h1>
          <p className="text-gray-600 mt-2">Comprehensive assessment management dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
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
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Assessment Tools</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    to={action.link}
                    className="flex items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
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

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center p-4 border rounded-lg">
                    <div className="mr-4">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{activity.title}</h3>
                      <p className="text-sm text-gray-600">by {activity.user} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Assessment Overview */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Assessment Overview</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-blue-900">Active Quizzes</p>
                    <p className="text-sm text-blue-700">3 quizzes available</p>
                  </div>
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-green-900">Upcoming Exams</p>
                    <p className="text-sm text-green-700">2 exams scheduled</p>
                  </div>
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                
                <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <p className="font-medium text-yellow-900">Pending Grading</p>
                    <p className="text-sm text-yellow-700">{stats.pendingGrading} submissions</p>
                  </div>
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
              
              <Link
                to="/assessments"
                className="block w-full mt-6 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Manage All Assessments
              </Link>
            </div>

            {/* Performance Insights */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance Insights</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Pass Rate</span>
                  <span className="text-sm font-medium text-green-600">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Completion Rate</span>
                  <span className="text-sm font-medium text-blue-600">92%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Time</span>
                  <span className="text-sm font-medium text-purple-600">28 min</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{width: '70%'}}></div>
                </div>
              </div>
              
              <Link
                to="/learning-analytics"
                className="block w-full mt-6 bg-purple-600 text-white text-center py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                View Detailed Analytics
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentDashboard;
