import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { learningPathAPI, gamificationAPI, reviewSessionAPI } from '../services/api';
import { formatPoints, formatDuration, calculateProgress, getRelativeTime } from '../utils/learningUtils';
import { handleApiError } from '../utils/errorHandler';
import Navbar from './Navbar';
import {
  TrendingUp,
  Clock,
  Target,
  Award,
  BookOpen,
  Brain,
  Users,
  Calendar,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';

const LearningAnalytics = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState({
    learningPaths: {
      total: 0,
      completed: 0,
      inProgress: 0,
      averageCompletion: 0
    },
    gamification: {
      totalPoints: 0,
      badgesEarned: 0,
      currentStreak: 0,
      rank: 0
    },
    reviewSessions: {
      totalSessions: 0,
      averageScore: 0,
      timeSpent: 0,
      lastSession: null
    },
    weeklyActivity: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      fetchAnalytics();
    }
  }, [user]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch data from all modules
      const [userPoints, userSessions] = await Promise.all([
        gamificationAPI.getUserPoints(user.id).catch(() => ({ data: { totalPoints: 0, badgesEarned: 0, currentStreak: 0 } })),
        reviewSessionAPI.getSessionsByUser(user.id).catch(() => ({ data: [] }))
      ]);

      // Process analytics data
      const sessions = userSessions.data || [];
      const completedSessions = sessions.filter(s => s.status === 'COMPLETED');
      const averageScore = completedSessions.length > 0 
        ? completedSessions.reduce((sum, s) => sum + (s.scorePercentage || 0), 0) / completedSessions.length 
        : 0;
      const totalTimeSpent = completedSessions.reduce((sum, s) => sum + (s.timeSpentMinutes || 0), 0);

      setAnalytics({
        learningPaths: {
          total: 12, // Mock data - replace with actual API call
          completed: 8,
          inProgress: 3,
          averageCompletion: 67
        },
        gamification: {
          totalPoints: userPoints.data?.totalPoints || 0,
          badgesEarned: userPoints.data?.badgesEarned || 0,
          currentStreak: userPoints.data?.currentStreak || 0,
          rank: 15 // Mock data
        },
        reviewSessions: {
          totalSessions: sessions.length,
          averageScore: Math.round(averageScore),
          timeSpent: totalTimeSpent,
          lastSession: sessions.length > 0 ? sessions[0].createdAt : null
        },
        weeklyActivity: generateMockWeeklyActivity()
      });
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setLoading(false);
    }
  };

  const generateMockWeeklyActivity = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      day,
      learningPaths: Math.floor(Math.random() * 5),
      reviewSessions: Math.floor(Math.random() * 8),
      forumPosts: Math.floor(Math.random() * 3)
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Learning Paths Completed',
      value: `${analytics.learningPaths.completed}/${analytics.learningPaths.total}`,
      icon: <MapPin className="w-8 h-8" />,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      change: '+12%'
    },
    {
      title: 'Total Points',
      value: formatPoints(analytics.gamification.totalPoints),
      icon: <Trophy className="w-8 h-8" />,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      change: `Rank #${analytics.gamification.rank}`
    },
    {
      title: 'Review Sessions',
      value: analytics.reviewSessions.totalSessions,
      icon: <Brain className="w-8 h-8" />,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      change: `${analytics.reviewSessions.averageScore}% avg`
    },
    {
      title: 'Current Streak',
      value: `${analytics.gamification.currentStreak} days`,
      icon: <Target className="w-8 h-8" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      change: 'Keep it up!'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Learning Analytics</h1>
          <p className="text-gray-600 mt-2">
            Track your learning progress and achievements
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <div className={stat.color}>{stat.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Learning Progress Chart */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Progress</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Overall Completion</span>
                  <span className="text-sm text-gray-900">{analytics.learningPaths.averageCompletion}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${analytics.learningPaths.averageCompletion}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-indigo-600">{analytics.learningPaths.completed}</div>
                  <div className="text-sm text-gray-600">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">{analytics.learningPaths.inProgress}</div>
                  <div className="text-sm text-gray-600">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-600">{analytics.learningPaths.total - analytics.learningPaths.completed - analytics.learningPaths.inProgress}</div>
                  <div className="text-sm text-gray-600">Not Started</div>
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Activity */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Activity</h3>
            <div className="space-y-3">
              {analytics.weeklyActivity.map((day, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600 w-12">{day.day}</span>
                  <div className="flex-1 mx-4">
                    <div className="flex space-x-1">
                      {/* Learning Paths */}
                      {Array.from({ length: day.learningPaths }).map((_, i) => (
                        <div key={`lp-${i}`} className="w-2 h-6 bg-indigo-400 rounded-sm"></div>
                      ))}
                      {/* Review Sessions */}
                      {Array.from({ length: day.reviewSessions }).map((_, i) => (
                        <div key={`rs-${i}`} className="w-2 h-6 bg-pink-400 rounded-sm"></div>
                      ))}
                      {/* Forum Posts */}
                      {Array.from({ length: day.forumPosts }).map((_, i) => (
                        <div key={`fp-${i}`} className="w-2 h-6 bg-blue-400 rounded-sm"></div>
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">
                    {day.learningPaths + day.reviewSessions + day.forumPosts} activities
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-indigo-400 rounded-sm mr-1"></div>
                Learning Paths
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-pink-400 rounded-sm mr-1"></div>
                Review Sessions
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-400 rounded-sm mr-1"></div>
                Forum Posts
              </div>
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
            <div className="space-y-3">
              <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
                <Award className="w-8 h-8 text-yellow-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">First Steps Badge</p>
                  <p className="text-sm text-gray-600">Completed your first learning path</p>
                  <p className="text-xs text-gray-500">2 days ago</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-green-50 rounded-lg">
                <Target className="w-8 h-8 text-green-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">Study Streak</p>
                  <p className="text-sm text-gray-600">7-day learning streak achieved</p>
                  <p className="text-xs text-gray-500">1 week ago</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                <Brain className="w-8 h-8 text-blue-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">Quiz Master</p>
                  <p className="text-sm text-gray-600">Scored 90%+ on 5 review sessions</p>
                  <p className="text-xs text-gray-500">2 weeks ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Study Time Distribution */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Study Time Distribution</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Learning Paths</span>
                  <span className="text-sm text-gray-900">{formatDuration(180)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Review Sessions</span>
                  <span className="text-sm text-gray-900">{formatDuration(analytics.reviewSessions.timeSpent)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-pink-600 h-2 rounded-full" style={{ width: '30%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Forum Discussions</span>
                  <span className="text-sm text-gray-900">{formatDuration(90)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Total Study Time</span>
                <span className="text-lg font-bold text-gray-900">{formatDuration(270)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Goals */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Goals</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 border rounded-lg">
              <Target className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900">Weekly Goal</h4>
              <p className="text-sm text-gray-600 mb-2">Complete 3 learning paths</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '67%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">2 of 3 completed</p>
            </div>
            
            <div className="text-center p-4 border rounded-lg">
              <Clock className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900">Study Time</h4>
              <p className="text-sm text-gray-600 mb-2">5 hours this week</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">4.5 of 5 hours</p>
            </div>
            
            <div className="text-center p-4 border rounded-lg">
              <Award className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900">Badge Collection</h4>
              <p className="text-sm text-gray-600 mb-2">Earn 5 new badges</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">3 of 5 badges earned</p>
            </div>
          </div>
        </div>

        {/* Quick Insights */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Insights</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Improved Performance</p>
                  <p className="text-sm text-gray-600">Your review session scores have improved by 15% this month</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Consistent Learning</p>
                  <p className="text-sm text-gray-600">You've maintained a {analytics.gamification.currentStreak}-day study streak</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Users className="w-5 h-5 text-purple-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Community Engagement</p>
                  <p className="text-sm text-gray-600">You're active in 3 discussion forums</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
            <div className="space-y-4">
              <div className="p-4 bg-indigo-50 rounded-lg">
                <h4 className="font-medium text-indigo-900">Continue Learning Path</h4>
                <p className="text-sm text-indigo-700 mt-1">
                  You're 80% through "Advanced React Concepts" - finish it today!
                </p>
              </div>
              <div className="p-4 bg-pink-50 rounded-lg">
                <h4 className="font-medium text-pink-900">Review Session Due</h4>
                <p className="text-sm text-pink-700 mt-1">
                  Practice JavaScript fundamentals - it's been 3 days since your last review
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900">Join Discussion</h4>
                <p className="text-sm text-blue-700 mt-1">
                  New posts in "Web Development" forum - join the conversation!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningAnalytics;
