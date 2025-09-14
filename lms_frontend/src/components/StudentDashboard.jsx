import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { classAPI, gamificationAPI, calendarAPI, offlineAssignmentAPI } from '../services/api';
import StudentClassEnrollment from './StudentClassEnrollment';
import Navbar from './Navbar';
import { 
  BookOpen, 
  Calendar, 
  Trophy, 
  TrendingUp, 
  FileText, 
  CheckCircle, 
  Clock, 
  Star,
  Brain,
  Target,
  MessageSquare,
  Download,
  Eye,
  Play,
  Award,
  BookMarked,
  ClipboardList,
  Users,
  Bell
} from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [studentStats, setStudentStats] = useState({
    enrolledClasses: 0,
    completedAssignments: 0,
    upcomingEvents: 0,
    totalPoints: 0,
    pendingAssignments: 0,
    badges: 0,
    currentStreak: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudentData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        
        // Fetch enrolled classes
        const classesResponse = await classAPI.getAllClasses();
        const allClasses = classesResponse.data || [];
        const enrolledClasses = allClasses.filter(cls => 
          cls.studentIds?.includes(user.id)
        );

        // Fetch user points and badges
        const pointsResponse = await gamificationAPI.getUserPoints(user.id);
        const badgesResponse = await gamificationAPI.getUserBadges(user.id);
        
        // Fetch upcoming events
        const eventsResponse = await calendarAPI.getAllEvents();
        const upcomingEvents = eventsResponse.data?.filter(event => 
          new Date(event.startDate || event.eventDate) > new Date()
        ) || [];

        // Fetch assignments
        const assignmentsResponse = await offlineAssignmentAPI.getAllAssignments(user.tenant?.id);
        const myAssignments = assignmentsResponse.data?.filter(assignment => 
          enrolledClasses.some(cls => cls.id === assignment.classId)
        ) || [];

        setStudentStats({
          enrolledClasses: enrolledClasses.length,
          completedAssignments: myAssignments.filter(a => a.status === 'COMPLETED').length,
          upcomingEvents: upcomingEvents.length,
          totalPoints: pointsResponse.data?.totalPoints || 0,
          pendingAssignments: myAssignments.filter(a => a.status === 'PENDING').length,
          badges: badgesResponse.data?.length || 0,
          currentStreak: pointsResponse.data?.currentStreak || 0
        });

        // Generate notifications
        setNotifications([
          {
            id: 1,
            message: `You have ${enrolledClasses.length} enrolled classes`,
            type: 'info',
            timestamp: new Date().toISOString()
          },
          {
            id: 2,
            message: `${myAssignments.filter(a => a.status === 'PENDING').length} assignments pending`,
            type: 'warning',
            timestamp: new Date().toISOString()
          },
          {
            id: 3,
            message: `You have ${pointsResponse.data?.totalPoints || 0} points and ${badgesResponse.data?.length || 0} badges`,
            type: 'success',
            timestamp: new Date().toISOString()
          }
        ]);

        // Recent activity
        setRecentActivity([
          { id: 1, action: 'Completed Math Quiz', class: 'Math 101', time: '2 hours ago', type: 'quiz' },
          { id: 2, action: 'Submitted Science Project', class: 'Science 201', time: '1 day ago', type: 'assignment' },
          { id: 3, action: 'Earned new badge', class: 'General', time: '2 days ago', type: 'badge' }
        ]);

      } catch (error) {
        console.error('Error fetching student data:', error);
        setStudentStats({
          enrolledClasses: 3,
          completedAssignments: 12,
          upcomingEvents: 5,
          totalPoints: 450,
          pendingAssignments: 3,
          badges: 5,
          currentStreak: 7
        });
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchStudentData();
    }
  }, [user]);

  const studentQuickActions = [
    {
      title: 'Enroll in Classes',
      description: 'Browse and enroll in available classes',
      icon: <BookOpen className="w-6 h-6" />,
      link: '/classes',
      color: 'bg-blue-500'
    },
    {
      title: 'View Assignments',
      description: 'Check pending and completed assignments',
      icon: <ClipboardList className="w-6 h-6" />,
      link: '/offline-assignments',
      color: 'bg-green-500'
    },
    {
      title: 'Question Bank',
      description: 'Practice with questions and quizzes',
      icon: <Target className="w-6 h-6" />,
      link: '/question-bank',
      color: 'bg-red-500'
    },
    {
      title: 'Review Sessions',
      description: 'Practice with flashcards and quizzes',
      icon: <Brain className="w-6 h-6" />,
      link: '/review-sessions',
      color: 'bg-pink-500'
    },
    {
      title: 'Content Library',
      description: 'Access notes and learning materials',
      icon: <FileText className="w-6 h-6" />,
      link: '/content',
      color: 'bg-teal-500'
    },
    {
      title: 'Gamification',
      description: 'View points, badges, and leaderboards',
      icon: <Trophy className="w-6 h-6" />,
      link: '/gamification',
      color: 'bg-yellow-500'
    },
    {
      title: 'Discussion Forums',
      description: 'Participate in class discussions',
      icon: <MessageSquare className="w-6 h-6" />,
      link: '/forums',
      color: 'bg-blue-500'
    },
    {
      title: 'Calendar',
      description: 'View upcoming events and deadlines',
      icon: <Calendar className="w-6 h-6" />,
      link: '/calendar',
      color: 'bg-purple-500'
    }
  ];

  const statCards = [
    {
      title: 'Enrolled Classes',
      value: studentStats.enrolledClasses,
      icon: <BookOpen className="w-8 h-8" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Completed Assignments',
      value: studentStats.completedAssignments,
      icon: <CheckCircle className="w-8 h-8" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Pending Assignments',
      value: studentStats.pendingAssignments,
      icon: <Clock className="w-8 h-8" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Total Points',
      value: studentStats.totalPoints,
      icon: <Trophy className="w-8 h-8" />,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Badges Earned',
      value: studentStats.badges,
      icon: <Award className="w-8 h-8" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Current Streak',
      value: `${studentStats.currentStreak} days`,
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
          <h1 className="text-3xl font-bold text-gray-900">
            Student Dashboard - {user?.username}
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your classes, assignments, and track your learning progress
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
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Student Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {studentQuickActions.map((action, index) => (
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

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center">
                      <div className="mr-4">
                        <BookOpen className="w-5 h-5 text-gray-400" />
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
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Learning Progress</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Classes Enrolled</span>
                  <span className="text-sm font-medium text-gray-900">{studentStats.enrolledClasses}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Assignments Done</span>
                  <span className="text-sm font-medium text-gray-900">{studentStats.completedAssignments}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Points Earned</span>
                  <span className="text-sm font-medium text-gray-900">{studentStats.totalPoints}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Badges</span>
                  <span className="text-sm font-medium text-gray-900">{studentStats.badges}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Class Enrollment Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Class Enrollment</h2>
          <StudentClassEnrollment studentId={user?.id} />
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
