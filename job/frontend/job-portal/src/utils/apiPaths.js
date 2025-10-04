export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
  AUTH: {
    REGISTER: "/api/auth/register", // Signup
    LOGIN: "/api/auth/login", // Authenticate user & return JWT token
    GET_PROFILE: "/api/auth/profile", // Get logged-in user details
    UPDATE_PROFILE: "/api/user/profile", // Update profile details
    DELETE_RESUME: "/api/user/resume", // Delete Resume details
  },

  DASHBOARD: {
    OVERVIEW: "/api/analytics/overview",
  },

  JOBS: {
    GET_ALL_JOBS: "/api/jobs",
    GET_JOB_BY_ID: (id) => `/api/jobs/${id}`,
    POST_JOB: "/api/jobs",
    GET_JOBS_EMPLOYER: "/api/jobs/get-jobs-employer",
    UPDATE_JOB: (id) => `/api/jobs/${id}`,
    TOGGLE_CLOSE: (id) => `/api/jobs/${id}/toggle-close`,
    DELETE_JOB: (id) => `/api/jobs/${id}`,
  },

 SAVED_JOBS: {
    SAVE_JOB: (id) => `/api/save-jobs/${id}`,
   UNSAVE_JOB: (id) => `/api/save-jobs/${id}`,
    GET_SAVED_JOBS: "/api/save-jobs/my",
},

  APPLICATIONS: {
    APPLY_TO_JOB: (id) => `/api/applications/${id}`,
    GET_ALL_APPLICATIONS: (id) => `/api/applications/job/${id}`,
    UPDATE_STATUS: (id) => `/api/applications/${id}/status`,
  },

  IMAGE: {
    UPLOAD_IMAGE: "/api/auth/upload-image", // Upload profile picture
  },

  AI:{
    GENERATE_QUESTIONS: "/api/ai/generate-questions", // Generate interview questions
    GENERATE_EXPLANATION: "/api/ai/generate-explanation", // Generate concept explanation
  },

  SESSION:{
    CREATE: "/api/sessions/create", // Create a new session
    GET_ALL: "/api/sessions/my-sessions", // Get all sessions for the authenticated user
    GET_ONE: (id) => `/api/sessions/${id}`, // Get session by ID
    UPDATE: (id) => `/api/sessions/${id}`, // Update a session by ID
    DELETE: (id) => `/api/sessions/${id}`, // Delete a session by ID
  },

  QUESTION: {
    ADD_TO_SESSION: "/api/questions/add", // Add question to session
    PIN: (id) => `/api/questions/${id}/pin`, // Pin a question in session
    UPDATE_NOTE: (id) => `/api/questions/${id}/note`, // Update question note
  },

  AI: {
    GENERATE_QUESTIONS: "/api/ai/generate-questions", // Generate interview questions
    GENERATE_EXPLANATION: "/api/ai/generate-explanation", // Generate concept explanation
  }


};
