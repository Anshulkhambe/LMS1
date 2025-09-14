import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { gamificationAPI } from '../services/api';
import { 
  Trophy, 
  Star, 
  Award, 
  TrendingUp, 
  Users, 
  Target,
  Flame,
  Medal,
  Crown,
  Zap,
  Calendar,
  BarChart3
} from 'lucide-react';

const Gamification = () => {
  const { user } = useAuth();
  const [userPoints, setUserPoints] = useState({
    totalPoints: 0,
    weeklyPoints: 0,
    monthlyPoints: 0,
    streakDays: 0
  });
  const [userBadges, setUserBadges] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [weeklyLeaderboard, setWeeklyLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchGamificationData();
  }, []);

  const fetchGamificationData = async () => {
    try {
      setLoading(true);
      const tenantId = user?.tenant?.id || 1;
      const userId = user?.id || 1;

      const [pointsRes, badgesRes, leaderboardRes, weeklyBoardRes] = await Promise.all([
        gamificationAPI.getUserPoints(userId),
        gamificationAPI.getAllBadges(tenantId),
        gamificationAPI.getLeaderboard(tenantId),
        gamificationAPI.getWeeklyLeaderboard()
      ]);

      setUserPoints(pointsRes.data || { totalPoints: 0, weeklyPoints: 0, monthlyPoints: 0, streakDays: 0 });
      setUserBadges(badgesRes.data || []);
      setLeaderboard(leaderboardRes.data || []);
      setWeeklyLeaderboard(weeklyBoardRes.data || []);
    } catch (error) {
      console.error('Error fetching gamification data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2: return <Medal className="w-5 h-5 text-gray-400" />;
      case 3: return <Award className="w-5 h-5 text-amber-600" />;
      default: return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-gray-500">#{rank}</span>;
    }
  };

  const getStreakColor = (days) => {
    if (days >= 30) return 'text-purple-600';
    if (days >= 14) return 'text-orange-600';
    if (days >= 7) return 'text-red-600';
    if (days >= 3) return 'text-yellow-600';
    return 'text-gray-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gamification Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Track your progress, earn badges, and compete with peers
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Points</p>
                <p className="text-3xl font-bold text-indigo-600">{userPoints.totalPoints}</p>
              </div>
              <div className="bg-indigo-100 p-3 rounded-lg">
                <Star className="w-8 h-8 text-indigo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Weekly Points</p>
                <p className="text-3xl font-bold text-green-600">{userPoints.weeklyPoints}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Calendar className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Learning Streak</p>
                <p className={`text-3xl font-bold ${getStreakColor(userPoints.streakDays)}`}>
                  {userPoints.streakDays} days
                </p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <Flame className={`w-8 h-8 ${getStreakColor(userPoints.streakDays)}`} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Badges Earned</p>
                <p className="text-3xl font-bold text-purple-600">{userBadges.length}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Trophy className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview', icon: BarChart3 },
                { id: 'badges', label: 'Badges', icon: Trophy },
                { id: 'leaderboard', label: 'Leaderboard', icon: Users }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === tab.id
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Recent Achievements */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userBadges.slice(0, 4).map(badge => (
                      <div key={badge.id} className="flex items-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl mr-3">{badge.iconUrl}</div>
                        <div>
                          <h4 className="font-medium text-gray-900">{badge.name}</h4>
                          <p className="text-sm text-gray-600">{badge.description}</p>
                          <p className="text-xs text-gray-500">Earned {new Date(badge.earnedAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress Chart Placeholder */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Points Progress</h3>
                  <div className="bg-gray-50 rounded-lg p-8 text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Points progress chart would be displayed here</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'badges' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Badges</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {userBadges.map(badge => (
                    <div key={badge.id} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-6 text-center">
                      <div className="text-4xl mb-3">{badge.iconUrl}</div>
                      <h4 className="font-semibold text-gray-900 mb-2">{badge.name}</h4>
                      <p className="text-sm text-gray-600 mb-3">{badge.description}</p>
                      <p className="text-xs text-gray-500">
                        Earned {new Date(badge.earnedAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'leaderboard' && (
              <div className="space-y-6">
                {/* Toggle between All-time and Weekly */}
                <div className="flex space-x-4">
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded-md">
                    All-time
                  </button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
                    This Week
                  </button>
                </div>

                {/* Leaderboard */}
                <div className="space-y-3">
                  {leaderboard.map((entry, index) => (
                    <div 
                      key={entry.username} 
                      className={`flex items-center justify-between p-4 rounded-lg ${
                        entry.username === user?.username ? 'bg-indigo-50 border-2 border-indigo-200' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className="flex items-center justify-center w-8 h-8 mr-4">
                          {getRankIcon(entry.rank)}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {entry.username}
                            {entry.username === user?.username && (
                              <span className="ml-2 text-sm text-indigo-600">(You)</span>
                            )}
                          </h4>
                          <p className="text-sm text-gray-600">
                            Weekly: {entry.weeklyPoints} pts
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{entry.totalPoints}</p>
                        <p className="text-sm text-gray-500">total points</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Achievement Goals */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Goals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Target className="w-5 h-5 text-indigo-600 mr-2" />
                <h4 className="font-medium text-gray-900">Point Milestone</h4>
              </div>
              <p className="text-sm text-gray-600 mb-2">Reach 1500 total points</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{ width: `${(userPoints.totalPoints / 1500) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {1500 - userPoints.totalPoints} points to go
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Flame className="w-5 h-5 text-orange-600 mr-2" />
                <h4 className="font-medium text-gray-900">Streak Goal</h4>
              </div>
              <p className="text-sm text-gray-600 mb-2">Maintain 14-day streak</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-600 h-2 rounded-full"
                  style={{ width: `${(userPoints.streakDays / 14) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {14 - userPoints.streakDays} days to go
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Trophy className="w-5 h-5 text-purple-600 mr-2" />
                <h4 className="font-medium text-gray-900">Badge Collection</h4>
              </div>
              <p className="text-sm text-gray-600 mb-2">Collect 10 badges</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-600 h-2 rounded-full"
                  style={{ width: `${(userBadges.length / 10) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {10 - userBadges.length} badges to go
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gamification;
