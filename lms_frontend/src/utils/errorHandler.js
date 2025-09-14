// Error handling utilities for Learning & Learner Experience modules

// Standard error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied. Insufficient permissions.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  TIMEOUT: 'Request timed out. Please try again.',
  UNKNOWN: 'An unexpected error occurred. Please try again.'
};

// Handle API errors
export const handleApiError = (error) => {
  console.error('API Error:', error);
  
  if (!error.response) {
    return ERROR_MESSAGES.NETWORK_ERROR;
  }
  
  const { status, data } = error.response;
  
  switch (status) {
    case 400:
      return data?.message || ERROR_MESSAGES.VALIDATION_ERROR;
    case 401:
      return ERROR_MESSAGES.UNAUTHORIZED;
    case 403:
      return ERROR_MESSAGES.FORBIDDEN;
    case 404:
      return ERROR_MESSAGES.NOT_FOUND;
    case 408:
      return ERROR_MESSAGES.TIMEOUT;
    case 500:
    case 502:
    case 503:
    case 504:
      return ERROR_MESSAGES.SERVER_ERROR;
    default:
      return data?.message || ERROR_MESSAGES.UNKNOWN;
  }
};

// Show toast notification (you can integrate with a toast library)
export const showToast = (message, type = 'info') => {
  // For now, using console.log - you can replace with actual toast implementation
  console.log(`[${type.toUpperCase()}] ${message}`);
  
  // You can integrate with libraries like react-hot-toast, react-toastify, etc.
  // toast[type](message);
};

// Success messages for different actions
export const SUCCESS_MESSAGES = {
  LEARNING_PATH_CREATED: 'Learning path created successfully!',
  LEARNING_PATH_UPDATED: 'Learning path updated successfully!',
  LEARNING_PATH_DELETED: 'Learning path deleted successfully!',
  LEARNING_PATH_STARTED: 'Learning path started! Good luck on your journey!',
  PROGRESS_UPDATED: 'Progress updated successfully!',
  
  POINTS_AWARDED: 'Points awarded successfully!',
  BADGE_EARNED: 'Congratulations! You earned a new badge!',
  BADGE_CREATED: 'Badge created successfully!',
  
  FORUM_CREATED: 'Forum created successfully!',
  FORUM_UPDATED: 'Forum updated successfully!',
  FORUM_DELETED: 'Forum deleted successfully!',
  POST_CREATED: 'Post created successfully!',
  POST_LIKED: 'Post liked!',
  
  REVIEW_SESSION_CREATED: 'Review session created successfully!',
  REVIEW_SESSION_COMPLETED: 'Review session completed! Great job!',
  CARD_ANSWERED: 'Answer submitted successfully!'
};

// Async wrapper with error handling
export const withErrorHandling = async (asyncFunction, onError = null) => {
  try {
    return await asyncFunction();
  } catch (error) {
    const errorMessage = handleApiError(error);
    
    if (onError) {
      onError(errorMessage);
    } else {
      showToast(errorMessage, 'error');
    }
    
    throw error;
  }
};

// Retry mechanism for failed requests
export const retryRequest = async (requestFunction, maxRetries = 3, delay = 1000) => {
  let lastError;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await requestFunction();
    } catch (error) {
      lastError = error;
      
      if (attempt === maxRetries) {
        throw error;
      }
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay * attempt));
    }
  }
  
  throw lastError;
};

// Validate required fields
export const validateRequired = (data, requiredFields) => {
  const errors = [];
  
  requiredFields.forEach(field => {
    if (!data[field] || (typeof data[field] === 'string' && data[field].trim() === '')) {
      errors.push(`${field} is required`);
    }
  });
  
  return errors;
};

// Debounce function for search inputs
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Loading states manager
export class LoadingManager {
  constructor() {
    this.loadingStates = new Map();
  }
  
  setLoading(key, isLoading) {
    this.loadingStates.set(key, isLoading);
  }
  
  isLoading(key) {
    return this.loadingStates.get(key) || false;
  }
  
  clearAll() {
    this.loadingStates.clear();
  }
}

// Create a singleton instance
export const loadingManager = new LoadingManager();
