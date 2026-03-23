export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  POST_AUTH_REGISTER: () => API_BASE_URL + "/api/auth/register",
  POST_AUTH_LOGIN: () => API_BASE_URL + "/api/auth/login",
  GET_USERS_ME: () => API_BASE_URL + "/api/users/me",
  GET_USERS: () => API_BASE_URL + "/api/users",
  POST_SOFTWARE: () => API_BASE_URL + "/api/software",
  GET_SOFTWARE: () => API_BASE_URL + "/api/software",
  GET_SOFTWARE_ID: (id) => API_BASE_URL + "/api/software/" + id + "",
  GET_CHAT_MESSAGES: () => API_BASE_URL + "/api/chat/messages",
  POST_CHAT_MESSAGES: () => API_BASE_URL + "/api/chat/messages",
  POST_PAYMENTS: () => API_BASE_URL + "/api/payments",
  GET_PAYMENTS: () => API_BASE_URL + "/api/payments",
  GET_NEWS: () => API_BASE_URL + "/api/news",
  POST_NEWS: () => API_BASE_URL + "/api/news",
  GET_NOTIFICATIONS_ADMIN: () => API_BASE_URL + "/api/notifications/admin"
};
