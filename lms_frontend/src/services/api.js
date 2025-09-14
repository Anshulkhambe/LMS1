import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => axios.post(`${API_BASE_URL}/auth/signin`, credentials),
  register: (userData) => api.post('/auth/signup', userData),
  logout: () => api.post('/auth/logout'),
};

// User API
export const userAPI = {
  getProfile: (id) => api.get(`/users/${id}`),
  updateProfile: (id, data) => api.put(`/users/${id}`, data),
  getAllUsers: () => api.get('/users'),
  createUser: (data) => api.post('/users', data),
  deleteUser: (id) => api.delete(`/users/${id}`),
  getUsersByTenant: (tenantId) => api.get(`/users/tenant/${tenantId}`),
  getUsersByRole: (tenantId, roleName) => api.get(`/users/tenant/${tenantId}/role/${roleName}`),
  searchUsers: (tenantId, searchTerm) => api.get(`/users/search/${tenantId}?term=${searchTerm}`),
  assignRole: (userId, roleId) => api.post(`/users/${userId}/roles/${roleId}`),
  removeRole: (userId, roleId) => api.delete(`/users/${userId}/roles/${roleId}`),
  linkParentChild: (parentId, childId) => api.post('/users/link-parent-child', { parentId, childId }),
  approveParentChildLink: (linkId) => api.put(`/users/approve-link/${linkId}`),
  removeParentChildLink: (linkId) => api.delete(`/users/remove-link/${linkId}`),
  getParentChildren: (parentId) => api.get(`/users/parent/${parentId}/children`)
};

// Tenant API
export const tenantAPI = {
  getAllTenants: () => api.get('/tenants'),
  getTenantById: (id) => api.get(`/tenants/${id}`),
  createTenant: (data) => api.post('/tenants', data),
  updateTenant: (id, data) => api.put(`/tenants/${id}`, data),
  deleteTenant: (id) => api.delete(`/tenants/${id}`),
  getTenantBySubdomain: (subdomain) => api.get(`/tenants/subdomain/${subdomain}`),
  getTenantsByType: (type) => api.get(`/tenants/type/${type}`),
  getTenantStats: () => api.get('/tenants/stats')
};

// Class API
export const classAPI = {
  getAllClasses: () => api.get('/classes'),
  getClassById: (id) => api.get(`/classes/${id}`),
  createClass: (classData) => api.post('/classes', classData),
  updateClass: (id, classData) => api.put(`/classes/${id}`, classData),
  deleteClass: (id) => api.delete(`/classes/${id}`),
  getClassesByTenant: (tenantId) => api.get(`/classes/tenant/${tenantId}`),
  getClassesByInstructor: (instructorId) => api.get(`/classes/instructor/${instructorId}`),
  getClassesByStudent: (studentId) => api.get(`/classes/student/${studentId}`),
  getAvailableClassesForStudent: (studentId, tenantId) => api.get(`/classes/available/${studentId}/${tenantId}`),
  enrollStudent: (classId, studentId) => api.post(`/classes/${classId}/enroll/${studentId}`),
  unenrollStudent: (classId, studentId) => api.delete(`/classes/${classId}/unenroll/${studentId}`),
  getClassStats: (id) => api.get(`/classes/${id}/stats`)
};

// Calendar API
export const calendarAPI = {
  getAllEvents: () => api.get('/calendar'),
  getEventById: (id) => api.get(`/calendar/${id}`),
  createEvent: (data) => api.post('/calendar', data),
  updateEvent: (id, data) => api.put(`/calendar/${id}`, data),
  deleteEvent: (id) => api.delete(`/calendar/${id}`),
  getEventsByClass: (classId) => api.get(`/calendar/class/${classId}`),
  getEventsByDateRange: (startDate, endDate) => api.get(`/calendar/range?start=${startDate}&end=${endDate}`),
  getEventsByUser: (userId) => api.get(`/calendar/user/${userId}`),
  getEventsByType: (eventType) => api.get(`/calendar/type/${eventType}`)
};

// Content API
export const contentAPI = {
  getAllContent: () => api.get('/content'),
  getContentById: (id) => api.get(`/content/${id}`),
  getContentByType: (type) => api.get(`/content/type/${type}`),
  getContentByCreator: (creatorId) => api.get(`/content/creator/${creatorId}`),
  getContentByTenant: (tenantId) => api.get(`/content/tenant/${tenantId}`),
  getPublicContent: () => api.get('/content/public'),
  getReusableContent: () => api.get('/content/reusable'),
  searchContent: (term) => api.get(`/content/search?term=${term}`),
  getContentByTag: (tagName) => api.get(`/content/tag/${tagName}`),
  getContentByClass: (classId) => api.get(`/content/class/${classId}`),
  createContent: (data) => api.post('/content', data),
  uploadContent: (formData) => api.post('/content/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  createTextContent: (data) => api.post('/content/text', data),
  updateContent: (id, data) => api.put(`/content/${id}`, data),
  deleteContent: (id) => api.delete(`/content/${id}`),
  addTag: (id, tagName) => api.post(`/content/${id}/tags?tagName=${tagName}`),
  removeTag: (id, tagName) => api.delete(`/content/${id}/tags?tagName=${tagName}`),
  getContentByTenantAndType: (tenantId, type) => api.get(`/content/tenant/${tenantId}/type/${type}`)
};

// Plagiarism API
export const plagiarismAPI = {
  getAllChecks: () => api.get('/plagiarism'),
  getCheckById: (id) => api.get(`/plagiarism/${id}`),
  getChecksByUser: (userId) => api.get(`/plagiarism/user/${userId}`),
  getChecksByStatus: (status) => api.get(`/plagiarism/status/${status}`),
  getHighSimilarityChecks: (threshold = 70.0) => api.get(`/plagiarism/high-similarity?threshold=${threshold}`),
  createCheck: (text, userId) => api.post('/plagiarism/check', null, {
    params: { text, userId }
  }),
  processCheck: (id) => api.post(`/plagiarism/${id}/process`),
  deleteCheck: (id) => api.delete(`/plagiarism/${id}`),
  getChecksByContent: (contentId) => api.get(`/plagiarism/content/${contentId}`)
};

// Learning Paths API
export const learningPathAPI = {
  getAllPaths: () => api.get('/learning-paths'),
  getPathById: (id) => api.get(`/learning-paths/${id}`),
  getPathsByTenant: (tenantId) => api.get(`/learning-paths/tenant/${tenantId}`),
  searchPaths: (term) => api.get(`/learning-paths/search?term=${term}`),
  createPath: (data) => api.post('/learning-paths', data),
  updatePath: (id, data) => api.put(`/learning-paths/${id}`, data),
  deletePath: (id) => api.delete(`/learning-paths/${id}`),
  addStep: (pathId, contentId, sequenceOrder, instructions) => api.post(`/learning-paths/${pathId}/steps`, null, {
    params: { contentId, sequenceOrder, instructions }
  }),
  startPath: (pathId, userId) => api.post(`/learning-paths/${pathId}/start`, null, {
    params: { userId }
  }),
  updateProgress: (pathId, userId, completedStepId) => api.put(`/learning-paths/${pathId}/progress`, null, {
    params: { userId, completedStepId }
  })
};

// Gamification API
export const gamificationAPI = {
  getUserPoints: (userId) => api.get(`/gamification/points/${userId}`),
  addPoints: (userId, points, reason) => api.post(`/gamification/points/${userId}`, null, {
    params: { points, reason }
  }),
  getLeaderboard: (tenantId) => api.get('/gamification/leaderboard', {
    params: { tenantId }
  }),
  getWeeklyLeaderboard: () => api.get('/gamification/leaderboard/weekly'),
  getAllBadges: (tenantId) => api.get('/gamification/badges', {
    params: { tenantId }
  }),
  createBadge: (data) => api.post('/gamification/badges', data),
  resetWeeklyPoints: () => api.post('/gamification/reset/weekly'),
  resetMonthlyPoints: () => api.post('/gamification/reset/monthly')
};

// Discussion Forums API
export const forumAPI = {
  getAllForums: () => api.get('/forums'),
  getForumById: (id) => api.get(`/forums/${id}`),
  getForumsByClass: (classId) => api.get(`/forums/class/${classId}`),
  getForumsByTenant: (tenantId) => api.get(`/forums/tenant/${tenantId}`),
  searchForums: (term) => api.get(`/forums/search?term=${term}`),
  createForum: (data) => api.post('/forums', data),
  createForumForClass: (classId, title, description, creatorId) => api.post(`/forums/class/${classId}`, null, {
    params: { title, description, creatorId }
  }),
  updateForum: (id, data) => api.put(`/forums/${id}`, data),
  deleteForum: (id) => api.delete(`/forums/${id}`),
  createPost: (forumId, content, authorId, parentPostId) => api.post(`/forums/${forumId}/posts`, null, {
    params: { content, authorId, parentPostId }
  }),
  likePost: (postId) => api.post(`/forums/posts/${postId}/like`)
};

// Review Sessions API
export const reviewSessionAPI = {
  getAllSessions: () => api.get('/review-sessions'),
  getSessionById: (id) => api.get(`/review-sessions/${id}`),
  getSessionsByUser: (userId) => api.get(`/review-sessions/user/${userId}`),
  getActiveSessionsByUser: (userId) => api.get(`/review-sessions/user/${userId}/active`),
  createPersonalizedSession: (userId, sessionType) => api.post('/review-sessions/personalized', null, {
    params: { userId, sessionType }
  }),
  completeSession: (sessionId, scorePercentage, timeSpentMinutes) => api.put(`/review-sessions/${sessionId}/complete`, null, {
    params: { scorePercentage, timeSpentMinutes }
  }),
  answerCard: (cardId, userAnswer, timeSpentSeconds) => api.post(`/review-sessions/cards/${cardId}/answer`, null, {
    params: { userAnswer, timeSpentSeconds }
  })
};

// Question Bank API
export const questionBankAPI = {
  getAllQuestions: (tenantId) => api.get(`/question-bank?tenantId=${tenantId}`),
  getQuestionById: (id) => api.get(`/question-bank/${id}`),
  getQuestionsByTenant: (tenantId) => api.get(`/question-bank?tenantId=${tenantId}`),
  getQuestionsByType: (type, tenantId) => api.get(`/question-bank/type/${type}?tenantId=${tenantId}`),
  getQuestionsByDifficulty: (difficulty, tenantId) => api.get(`/question-bank/difficulty/${difficulty}?tenantId=${tenantId}`),
  getQuestionsByCreator: (creatorId) => api.get(`/question-bank/creator/${creatorId}`),
  getQuestionsByTag: (tagName, tenantId) => api.get(`/question-bank/tag/${tagName}?tenantId=${tenantId}`),
  getRandomQuestions: (questionType, difficultyLevel, tenantId, count) => api.get(`/question-bank/random?questionType=${questionType}&difficultyLevel=${difficultyLevel}&tenantId=${tenantId}&count=${count}`),
  searchQuestions: (term, tenantId, page = 0, size = 20) => api.get(`/question-bank/search?term=${term}&tenantId=${tenantId}&page=${page}&size=${size}`),
  getQuestionStats: (tenantId) => api.get(`/question-bank/stats?tenantId=${tenantId}`),
  createQuestion: (data) => api.post('/question-bank', data),
  createQuestions: (data) => api.post('/question-bank/bulk', data),
  updateQuestion: (id, data) => api.put(`/question-bank/${id}`, data),
  deleteQuestion: (id) => api.delete(`/question-bank/${id}`)
};

// Assessment API
export const assessmentAPI = {
  getAllAssessments: (tenantId) => api.get(`/assessments?tenantId=${tenantId}`),
  getAssessmentById: (id) => api.get(`/assessments/${id}`),
  getAssessmentsByTenant: (tenantId) => api.get(`/assessments?tenantId=${tenantId}`),
  getAssessmentsByClass: (classId) => api.get(`/assessments/class/${classId}`),
  getAssessmentsByType: (type, tenantId) => api.get(`/assessments/type/${type}?tenantId=${tenantId}`),
  getActiveAssessments: (tenantId) => api.get(`/assessments/active?tenantId=${tenantId}`),
  getExpiredAssessments: (tenantId) => api.get(`/assessments/expired?tenantId=${tenantId}`),
  searchAssessments: (term, tenantId, page = 0, size = 20) => api.get(`/assessments/search?term=${term}&tenantId=${tenantId}&page=${page}&size=${size}`),
  createAssessment: (data) => api.post('/assessments', data),
  updateAssessment: (id, data) => api.put(`/assessments/${id}`, data),
  deleteAssessment: (id) => api.delete(`/assessments/${id}`),
  startAttempt: (assessmentId, userId) => api.post(`/assessments/${assessmentId}/attempts?userId=${userId}`),
  submitAttempt: (attemptId, responses) => api.put(`/assessments/attempts/${attemptId}/submit`, responses),
  gradeAttempt: (attemptId) => api.post(`/assessments/attempts/${attemptId}/grade`),
  getAttemptsByAssessment: (assessmentId) => api.get(`/assessments/${assessmentId}/attempts`),
  getAttemptsByUser: (userId) => api.get(`/assessments/attempts/user/${userId}`)
};

// Offline Assignment API
export const offlineAssignmentAPI = {
  getAllAssignments: (tenantId) => api.get(`/offline-assignments`, { params: { tenantId } }),
  getAssignmentById: (id) => api.get(`/offline-assignments/${id}`),
  getAssignmentsByTenant: (tenantId) => api.get(`/offline-assignments/tenant/${tenantId}`),
  getAssignmentsByClass: (classId) => api.get(`/offline-assignments/class/${classId}`),
  getAssignmentsByType: (type) => api.get(`/offline-assignments/type/${type}`),
  getUpcomingAssignments: () => api.get('/offline-assignments/upcoming'),
  getOverdueAssignments: () => api.get('/offline-assignments/overdue'),
  searchAssignments: (term) => api.get(`/offline-assignments/search?term=${term}`),
  getPendingGradingCount: () => api.get('/offline-assignments/pending-grading/count'),
  createAssignment: (data) => api.post('/offline-assignments', data),
  updateAssignment: (id, data) => api.put(`/offline-assignments/${id}`, data),
  deleteAssignment: (id) => api.delete(`/offline-assignments/${id}`),
  submitAssignment: (assignmentId, data) => api.post(`/offline-assignments/${assignmentId}/submit`, data),
  gradeSubmission: (submissionId, scorePoints, feedback) => api.put(`/offline-assignments/submissions/${submissionId}/grade`, null, {
    params: { scorePoints, feedback }
  }),
  getSubmissionsByAssignment: (assignmentId) => api.get(`/offline-assignments/${assignmentId}/submissions`),
  getSubmissionsByStudent: (studentId) => api.get(`/offline-assignments/submissions/student/${studentId}`)
};

// Analytics API
export const analyticsAPI = {
  getCohortAnalytics: (classId) => api.get(`/analytics/cohort/${classId}`),
  getInstructorMetrics: (instructorId, classId) => api.get(`/analytics/instructor/${instructorId}/class/${classId}`),
  getAtRiskStudents: (tenantId) => api.get(`/analytics/at-risk/${tenantId}`),
  getCriticalRiskStudents: (tenantId) => api.get(`/analytics/critical-risk/${tenantId}`),
  getTopPerformers: (tenantId, limit = 10) => api.get(`/analytics/top-performers/${tenantId}?limit=${limit}`),
  getActivitySummary: (tenantId, days = 30) => api.get(`/analytics/activity-summary/${tenantId}?days=${days}`),
  getEngagementTrend: (tenantId, days = 30) => api.get(`/analytics/engagement-trend/${tenantId}?days=${days}`),
  getSystemAnalytics: () => api.get('/analytics/system'),
  recalculateCohortAnalytics: (classId) => api.post(`/analytics/recalculate/cohort/${classId}`),
  recalculateInstructorMetrics: (instructorId, classId) => api.post(`/analytics/recalculate/instructor/${instructorId}/class/${classId}`)
};

// Student Progress API
export const studentProgressAPI = {
  getStudentProgress: (studentId, classId) => api.get(`/student-progress/student/${studentId}/class/${classId}`),
  getClassProgress: (classId) => api.get(`/student-progress/class/${classId}`),
  getAtRiskStudents: (tenantId) => api.get(`/student-progress/at-risk/${tenantId}`),
  getCriticalRiskStudents: (tenantId) => api.get(`/student-progress/critical-risk/${tenantId}`),
  getTopPerformers: (tenantId, limit = 10) => api.get(`/student-progress/top-performers/${tenantId}?limit=${limit}`),
  updateGrade: (studentId, classId, grade) => api.post('/student-progress/update-grade', null, {
    params: { studentId, classId, grade }
  }),
  updateAttendance: (studentId, classId, attendancePercentage) => api.post('/student-progress/update-attendance', null, {
    params: { studentId, classId, attendancePercentage }
  }),
  logActivity: (studentId, classId, activityType, details, timeSpent) => api.post('/student-progress/log-activity', null, {
    params: { studentId, classId, activityType, details, timeSpent }
  }),
  updateEngagement: (studentId, classId) => api.post(`/student-progress/update-engagement/${studentId}/class/${classId}`),
  getActivityHistory: (studentId, days = 30) => api.get(`/student-progress/activity-history/${studentId}?days=${days}`)
};

// Parent Portal API
export const parentPortalAPI = {
  getParentAccess: (parentId) => api.get(`/parent-portal/access/${parentId}`),
  getChildProgress: (parentId, childId) => api.get(`/parent-portal/child-progress/${parentId}/${childId}`),
  getChildActivity: (parentId, childId, days = 30) => api.get(`/parent-portal/child-activity/${parentId}/${childId}?days=${days}`),
  createAccess: (parentId, childId, accessLevel) => api.post('/parent-portal/create-access', null, {
    params: { parentId, childId, accessLevel }
  }),
  updateAccess: (accessId, accessLevel, canViewGrades, canViewAttendance, canViewProgress) => api.put(`/parent-portal/update-access/${accessId}`, null, {
    params: { accessLevel, canViewGrades, canViewAttendance, canViewProgress }
  }),
  revokeAccess: (accessId) => api.delete(`/parent-portal/revoke-access/${accessId}`),
  logLogin: (parentId) => api.post(`/parent-portal/log-login/${parentId}`),
  getCommunicationAccess: (tenantId) => api.get(`/parent-portal/communication-access/${tenantId}`)
};

// Custom Reports API
export const customReportsAPI = {
  getUserReports: (userId, tenantId) => api.get(`/reports/user/${userId}/tenant/${tenantId}`),
  createReport: (reportName, description, userId, tenantId, reportType) => api.post('/reports/create', null, {
    params: { reportName, description, userId, tenantId, reportType }
  }),
  executeReport: (reportId, userId) => api.post(`/reports/execute/${reportId}/user/${userId}`),
  scheduleReport: (reportId, frequency, scheduleTime) => api.post(`/reports/schedule/${reportId}`, null, {
    params: { frequency, scheduleTime }
  }),
  getScheduledReports: () => api.get('/reports/scheduled'),
  getExecutionHistory: (reportId) => api.get(`/reports/executions/${reportId}`),
  deleteReport: (reportId) => api.delete(`/reports/${reportId}`)
};

export default api;
