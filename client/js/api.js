// API configuration and helper functions

const API_BASE_URL = 'http://localhost:4000';

// Generic API call function
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    ...options,
    credentials: 'include', // Include cookies in requests
    headers: {
      ...options.headers,
    }
  };

  // Only add Content-Type for non-FormData requests
  if (!(options.body instanceof FormData)) {
    config.headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
}

// Auth API calls
const authAPI = {
  register: async (formData) => {
    return apiCall('/users/register', {
      method: 'POST',
      body: formData // FormData for file upload
    });
  },

  login: async (email, password) => {
    return apiCall('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },

  logout: async () => {
    return apiCall('/users/logout', {
      method: 'POST'
    });
  },

  getCurrentUser: async () => {
    return apiCall('/users/me', {
      method: 'GET'
    });
  }
};

// Posts API calls
const postsAPI = {
  getAll: async () => {
    return apiCall('/posts', {
      method: 'GET'
    });
  },

  getById: async (id) => {
    return apiCall(`/posts/${id}`, {
      method: 'GET'
    });
  },

  create: async (title, content, image) => {
    return apiCall('/posts', {
      method: 'POST',
      body: JSON.stringify({ title, content, image })
    });
  },

  update: async (id, title, content, image) => {
    return apiCall(`/posts/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ title, content, image })
    });
  },

  delete: async (id) => {
    return apiCall(`/posts/${id}`, {
      method: 'DELETE'
    });
  },

  like: async (id) => {
    return apiCall(`/posts/${id}/like`, {
      method: 'POST'
    });
  }
};

// Comments API calls
const commentsAPI = {
  create: async (postId, content) => {
    return apiCall('/comments', {
      method: 'POST',
      body: JSON.stringify({ post: postId, content })
    });
  },

  update: async (id, content) => {
    return apiCall(`/comments/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ content })
    });
  },

  delete: async (id) => {
    return apiCall(`/comments/${id}`, {
      method: 'DELETE'
    });
  }
};

// Users API calls
const usersAPI = {
  getAll: async () => {
    return apiCall('/users', {
      method: 'GET'
    });
  },

  getById: async (id) => {
    return apiCall(`/users/${id}`, {
      method: 'GET'
    });
  },

  update: async (id, userData) => {
    return apiCall(`/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(userData)
    });
  },

  delete: async (id) => {
    return apiCall(`/users/${id}`, {
      method: 'DELETE'
    });
  }
};
