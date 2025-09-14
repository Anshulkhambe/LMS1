// Utility functions for Learning & Learner Experience modules

// Format difficulty level for display
export const formatDifficulty = (difficulty) => {
  const difficultyMap = {
    BEGINNER: { label: 'Beginner', color: 'bg-green-100 text-green-800' },
    INTERMEDIATE: { label: 'Intermediate', color: 'bg-yellow-100 text-yellow-800' },
    ADVANCED: { label: 'Advanced', color: 'bg-red-100 text-red-800' }
  };
  return difficultyMap[difficulty] || { label: difficulty, color: 'bg-gray-100 text-gray-800' };
};

// Format progress status for display
export const formatProgressStatus = (status) => {
  const statusMap = {
    NOT_STARTED: { label: 'Not Started', color: 'bg-gray-100 text-gray-800' },
    IN_PROGRESS: { label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
    COMPLETED: { label: 'Completed', color: 'bg-green-100 text-green-800' },
    PAUSED: { label: 'Paused', color: 'bg-yellow-100 text-yellow-800' }
  };
  return statusMap[status] || { label: status, color: 'bg-gray-100 text-gray-800' };
};

// Format badge type for display
export const formatBadgeType = (type) => {
  const typeMap = {
    ACHIEVEMENT: { label: 'Achievement', color: 'bg-purple-100 text-purple-800' },
    MILESTONE: { label: 'Milestone', color: 'bg-blue-100 text-blue-800' },
    PARTICIPATION: { label: 'Participation', color: 'bg-green-100 text-green-800' },
    SPECIAL: { label: 'Special', color: 'bg-yellow-100 text-yellow-800' }
  };
  return typeMap[type] || { label: type, color: 'bg-gray-100 text-gray-800' };
};

// Format review session type for display
export const formatSessionType = (type) => {
  const typeMap = {
    FLASHCARD: { label: 'Flashcard', color: 'bg-blue-100 text-blue-800' },
    QUIZ: { label: 'Quiz', color: 'bg-green-100 text-green-800' },
    MIXED: { label: 'Mixed', color: 'bg-purple-100 text-purple-800' }
  };
  return typeMap[type] || { label: type, color: 'bg-gray-100 text-gray-800' };
};

// Calculate progress percentage
export const calculateProgress = (completed, total) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

// Format duration in minutes to human readable
export const formatDuration = (minutes) => {
  if (minutes < 60) {
    return `${minutes} min`;
  } else if (minutes < 1440) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  } else {
    const days = Math.floor(minutes / 1440);
    const remainingHours = Math.floor((minutes % 1440) / 60);
    return remainingHours > 0 ? `${days}d ${remainingHours}h` : `${days}d`;
  }
};

// Format points with commas
export const formatPoints = (points) => {
  return points.toLocaleString();
};

// Get relative time string
export const getRelativeTime = (date) => {
  const now = new Date();
  const diffInSeconds = Math.floor((now - new Date(date)) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  
  return new Date(date).toLocaleDateString();
};

// Validate learning path data
export const validateLearningPath = (pathData) => {
  const errors = [];
  
  if (!pathData.title || pathData.title.trim().length < 3) {
    errors.push('Title must be at least 3 characters long');
  }
  
  if (!pathData.description || pathData.description.trim().length < 10) {
    errors.push('Description must be at least 10 characters long');
  }
  
  if (!pathData.difficulty) {
    errors.push('Difficulty level is required');
  }
  
  if (!pathData.estimatedDurationMinutes || pathData.estimatedDurationMinutes < 1) {
    errors.push('Estimated duration must be at least 1 minute');
  }
  
  return errors;
};

// Validate forum data
export const validateForum = (forumData) => {
  const errors = [];
  
  if (!forumData.title || forumData.title.trim().length < 3) {
    errors.push('Title must be at least 3 characters long');
  }
  
  if (!forumData.description || forumData.description.trim().length < 10) {
    errors.push('Description must be at least 10 characters long');
  }
  
  return errors;
};

// Validate forum post data
export const validatePost = (postData) => {
  const errors = [];
  
  if (!postData.content || postData.content.trim().length < 5) {
    errors.push('Post content must be at least 5 characters long');
  }
  
  return errors;
};

// Generate achievement message
export const generateAchievementMessage = (badge) => {
  const messages = [
    `🎉 Congratulations! You've earned the "${badge.name}" badge!`,
    `🏆 Amazing! You've unlocked the "${badge.name}" achievement!`,
    `⭐ Great job! You've been awarded the "${badge.name}" badge!`,
    `🎯 Fantastic! You've achieved the "${badge.name}" milestone!`
  ];
  return messages[Math.floor(Math.random() * messages.length)];
};

// Sort leaderboard data
export const sortLeaderboard = (users, sortBy = 'totalPoints') => {
  return [...users].sort((a, b) => {
    switch (sortBy) {
      case 'totalPoints':
        return b.totalPoints - a.totalPoints;
      case 'weeklyPoints':
        return b.weeklyPoints - a.weeklyPoints;
      case 'monthlyPoints':
        return b.monthlyPoints - a.monthlyPoints;
      case 'streak':
        return b.currentStreak - a.currentStreak;
      default:
        return b.totalPoints - a.totalPoints;
    }
  });
};

// Get badge icon based on type
export const getBadgeIcon = (badgeType) => {
  const iconMap = {
    ACHIEVEMENT: '🏆',
    MILESTONE: '🎯',
    PARTICIPATION: '🤝',
    SPECIAL: '⭐'
  };
  return iconMap[badgeType] || '🏅';
};

// Calculate learning path completion percentage
export const calculatePathCompletion = (progress) => {
  if (!progress || !progress.learningPath) return 0;
  
  const totalSteps = progress.learningPath.steps?.length || 0;
  const completedSteps = progress.completedSteps?.length || 0;
  
  return totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
};

// Get next step in learning path
export const getNextStep = (progress) => {
  if (!progress || !progress.learningPath || !progress.learningPath.steps) return null;
  
  const completedStepIds = progress.completedSteps?.map(step => step.id) || [];
  const nextStep = progress.learningPath.steps.find(step => !completedStepIds.includes(step.id));
  
  return nextStep || null;
};

// Format review session score
export const formatScore = (score) => {
  if (score === null || score === undefined) return 'N/A';
  return `${Math.round(score)}%`;
};

// Get difficulty color class
export const getDifficultyColor = (difficulty) => {
  const colorMap = {
    BEGINNER: 'text-green-600',
    INTERMEDIATE: 'text-yellow-600',
    ADVANCED: 'text-red-600'
  };
  return colorMap[difficulty] || 'text-gray-600';
};

// Truncate text with ellipsis
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};
