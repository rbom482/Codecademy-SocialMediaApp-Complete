// Authentication management and UI updates

let currentUser = null;

// Check authentication status on page load
async function checkAuth() {
  try {
    const response = await authAPI.getCurrentUser();
    currentUser = response.data;
    updateNavbar(true);
    updateHomePage(true);
    return true;
  } catch (error) {
    currentUser = null;
    updateNavbar(false);
    updateHomePage(false);
    return false;
  }
}

// Update navbar based on auth status
function updateNavbar(isAuthenticated) {
  const authNav = document.getElementById('auth-nav');
  if (!authNav) return;

  if (isAuthenticated && currentUser) {
    authNav.innerHTML = `
      <li class="nav-item">
        <span class="nav-link">Welcome, ${currentUser.username}</span>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#" onclick="handleLogout(); return false;">Logout</a>
      </li>
    `;
  } else {
    authNav.innerHTML = `
      <li class="nav-item">
        <a class="nav-link" href="login.html">Login</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="register.html">Register</a>
      </li>
    `;
  }
}

// Update home page based on auth status
function updateHomePage(isAuthenticated) {
  const homeActions = document.getElementById('home-actions');
  if (!homeActions) return;

  if (isAuthenticated) {
    homeActions.innerHTML = `
      <a href="posts.html" class="btn btn-primary btn-lg me-2">View Posts</a>
      <a href="profile.html" class="btn btn-secondary btn-lg">My Profile</a>
    `;
  } else {
    homeActions.innerHTML = `
      <a href="login.html" class="btn btn-primary btn-lg me-2">Login</a>
      <a href="register.html" class="btn btn-secondary btn-lg">Get Started</a>
    `;
  }
}

// Handle logout
async function handleLogout() {
  try {
    await authAPI.logout();
    currentUser = null;
    alert('Logged out successfully!');
    window.location.href = 'index.html';
  } catch (error) {
    console.error('Logout error:', error);
    alert('Error logging out. Please try again.');
  }
}

// Show error message
function showError(elementId, message) {
  const element = document.getElementById(elementId);
  if (element) {
    element.innerHTML = `
      <div class="alert alert-danger alert-dismissible fade show" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
  }
}

// Show success message
function showSuccess(elementId, message) {
  const element = document.getElementById(elementId);
  if (element) {
    element.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
  }
}

// Initialize auth check on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', checkAuth);
} else {
  checkAuth();
}
