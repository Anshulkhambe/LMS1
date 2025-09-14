import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  BookOpen, 
  Play, 
  CheckCircle, 
  Clock, 
  Target, 
  TrendingUp,
  Plus,
  Search,
  Filter,
  Star,
  Users
} from 'lucide-react';

const LearningPaths = () => {
  const { user, isAdmin, isTeacher } = useAuth();
  const [learningPaths, setLearningPaths] = useState([]);
  const [userProgress, setUserProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('ALL');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const difficultyLevels = [
    { value: 'ALL', label: 'All Levels' },
    { value: 'BEGINNER', label: 'Beginner' },
    { value: 'INTERMEDIATE', label: 'Intermediate' },
    { value: 'ADVANCED', label: 'Advanced' },
    { value: 'EXPERT', label: 'Expert' }
  ];

  useEffect(() => {
    fetchLearningPaths();
  }, []);

  const fetchLearningPaths = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API calls
      const mockPaths = [
        {
          id: 1,
          title: 'Mathematics Fundamentals',
          description: 'Master the basics of algebra, geometry, and calculus',
          goal: 'Build strong mathematical foundation for advanced topics',
          difficultyLevel: 'BEGINNER',
          estimatedDurationHours: 40,
          steps: [
            { id: 1, title: 'Introduction to Algebra', completed: true },
            { id: 2, title: 'Basic Geometry', completed: true },
            { id: 3, title: 'Introduction to Calculus', completed: false },
            { id: 4, title: 'Practice Problems', completed: false }
          ],
          progress: { percentage: 50, currentStep: 3, status: 'IN_PROGRESS' },
          createdBy: 'Dr. Smith',
          enrolledCount: 45
        },
        {
          id: 2,
          title: 'Science Lab Mastery',
          description: 'Complete laboratory procedures and safety protocols',
          goal: 'Become proficient in laboratory techniques',
          difficultyLevel: 'INTERMEDIATE',
          estimatedDurationHours: 25,
          steps: [
            { id: 1, title: 'Lab Safety Basics', completed: false },
            { id: 2, title: 'Equipment Usage', completed: false },
            { id: 3, title: 'Experiment Design', completed: false }
          ],
          progress: { percentage: 0, currentStep: 1, status: 'NOT_STARTED' },
          createdBy: 'Prof. Johnson',
          enrolledCount: 28
        },
        {
          id: 3,
          title: 'Advanced Programming',
          description: 'Deep dive into algorithms and data structures',
          goal: 'Master advanced programming concepts',
          difficultyLevel: 'ADVANCED',
          estimatedDurationHours: 60,
          steps: [
            { id: 1, title: 'Algorithm Analysis', completed: true },
            { id: 2, title: 'Data Structures', completed: true },
            { id: 3, title: 'Dynamic Programming', completed: true },
            { id: 4, title: 'Graph Algorithms', completed: false },
            { id: 5, title: 'Final Project', completed: false }
          ],
          progress: { percentage: 60, currentStep: 4, status: 'IN_PROGRESS' },
          createdBy: 'Dr. Wilson',
          enrolledCount: 15
        }
      ];
      setLearningPaths(mockPaths);
    } catch (error) {
      console.error('Error fetching learning paths:', error);
    } finally {
      setLoading(false);
    }
  };

  const startLearningPath = async (pathId) => {
    try {
      // Mock implementation - replace with actual API call
      setLearningPaths(paths => 
        paths.map(path => 
          path.id === pathId 
            ? { ...path, progress: { ...path.progress, status: 'IN_PROGRESS' } }
            : path
        )
      );
    } catch (error) {
      console.error('Error starting learning path:', error);
    }
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'BEGINNER': return 'bg-green-100 text-green-800';
      case 'INTERMEDIATE': return 'bg-yellow-100 text-yellow-800';
      case 'ADVANCED': return 'bg-orange-100 text-orange-800';
      case 'EXPERT': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
      case 'NOT_STARTED': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPaths = learningPaths.filter(path => {
    const matchesSearch = path.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         path.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = selectedDifficulty === 'ALL' || path.difficultyLevel === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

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
          <h1 className="text-3xl font-bold text-gray-900">Learning Paths</h1>
          <p className="text-gray-600 mt-2">
            Structured learning journeys to help you achieve your educational goals
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search learning paths..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Filter */}
            <div className="flex items-center gap-4">
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              >
                {difficultyLevels.map(level => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>

              {(isAdmin() || isTeacher()) && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Path
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Learning Paths Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredPaths.map(path => (
            <div key={path.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-indigo-100 rounded-lg mr-3">
                      <BookOpen className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {path.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        by {path.createdBy}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4">
                  {path.description}
                </p>

                {/* Goal */}
                <div className="flex items-start mb-4">
                  <Target className="w-4 h-4 text-indigo-500 mt-0.5 mr-2 flex-shrink-0" />
                  <p className="text-sm text-gray-700">{path.goal}</p>
                </div>

                {/* Meta Info */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {path.estimatedDurationHours}h
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {path.enrolledCount}
                  </div>
                </div>

                {/* Badges */}
                <div className="flex gap-2 mb-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(path.difficultyLevel)}`}>
                    {path.difficultyLevel}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(path.progress.status)}`}>
                    {path.progress.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm text-gray-500">{path.progress.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${path.progress.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Step {path.progress.currentStep} of {path.steps.length}
                  </p>
                </div>

                {/* Steps Preview */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Steps</h4>
                  <div className="space-y-1">
                    {path.steps.slice(0, 3).map((step, index) => (
                      <div key={step.id} className="flex items-center text-sm">
                        {step.completed ? (
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        ) : (
                          <div className="w-4 h-4 border-2 border-gray-300 rounded-full mr-2"></div>
                        )}
                        <span className={step.completed ? 'text-gray-500 line-through' : 'text-gray-700'}>
                          {step.title}
                        </span>
                      </div>
                    ))}
                    {path.steps.length > 3 && (
                      <p className="text-xs text-gray-500 ml-6">
                        +{path.steps.length - 3} more steps
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex gap-2">
                  {path.progress.status === 'NOT_STARTED' ? (
                    <button
                      onClick={() => startLearningPath(path.id)}
                      className="flex-1 flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start Path
                    </button>
                  ) : path.progress.status === 'IN_PROGRESS' ? (
                    <button className="flex-1 flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Continue
                    </button>
                  ) : (
                    <button className="flex-1 flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-md">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Completed
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPaths.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No learning paths found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || selectedDifficulty !== 'ALL' 
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by creating your first learning path.'}
            </p>
          </div>
        )}

        {/* Create Learning Path Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Create Learning Path</h3>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Enter learning path title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Describe what learners will achieve"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Learning Goal
                  </label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="What specific goal will this path help achieve?"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Difficulty Level
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500">
                      <option value="BEGINNER">Beginner</option>
                      <option value="INTERMEDIATE">Intermediate</option>
                      <option value="ADVANCED">Advanced</option>
                      <option value="EXPERT">Expert</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estimated Duration (hours)
                    </label>
                    <input
                      type="number"
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="40"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Create Path
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningPaths;
