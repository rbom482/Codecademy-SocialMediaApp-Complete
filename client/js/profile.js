// Profile page functionality

let currentUserData = null;

// Initialize profile page
async function initProfilePage() {
  const loadingSpinner = document.getElementById('loading-spinner');
  const profileCard = document.getElementById('profile-card');
  
  try {
    loadingSpinner.style.display = 'block';
    
    // Get current user data
    const response = await authAPI.getCurrentUser();
    currentUser = response.data;
    currentUserData = currentUser;
    
    updateNavbar(true);
    
    // Get user's posts count
    const postsResponse = await postsAPI.getAll();
    const userPosts = postsResponse.data.filter(post => 
      post.author?._id === currentUser._id || post.author === currentUser._id
    );
    
    // Display profile
    displayProfile(currentUser, userPosts.length);
    
    loadingSpinner.style.display = 'none';
    profileCard.style.display = 'block';
  } catch (error) {
    loadingSpinner.style.display = 'none';
    showError('profile-message', 'Failed to load profile. Please login first.');
    console.error('Load profile error:', error);
    
    // Redirect to login after delay
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);
  }
}

// Display profile information
function displayProfile(user, postsCount) {
  // Profile picture
  const profilePic = document.getElementById('profile-pic');
  if (user.profilePic) {
    profilePic.src = `http://localhost:4000/${user.profilePic}`;
  } else {
    profilePic.src = 'https://via.placeholder.com/120?text=No+Image';
  }
  
  // User information
  document.getElementById('profile-username').textContent = user.username || 'Unknown';
  document.getElementById('profile-fullname').textContent = user.fullName || 'No name provided';
  document.getElementById('profile-email').textContent = user.email || '';
  document.getElementById('profile-bio').textContent = user.bio || 'No bio yet';
  document.getElementById('posts-count').textContent = postsCount || 0;
}

// Edit profile button
document.getElementById('edit-profile-btn')?.addEventListener('click', () => {
  const profileCard = document.getElementById('profile-card');
  const editForm = document.getElementById('edit-profile-form');
  
  // Pre-fill form with current data
  document.getElementById('edit-fullname').value = currentUserData.fullName || '';
  document.getElementById('edit-bio').value = currentUserData.bio || '';
  
  profileCard.style.display = 'none';
  editForm.style.display = 'block';
});

// Cancel edit button
document.getElementById('cancel-edit-btn')?.addEventListener('click', () => {
  const profileCard = document.getElementById('profile-card');
  const editForm = document.getElementById('edit-profile-form');
  
  profileCard.style.display = 'block';
  editForm.style.display = 'none';
});

// Update profile form
document.getElementById('update-profile-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const fullName = document.getElementById('edit-fullname').value;
  const bio = document.getElementById('edit-bio').value;
  
  const saveBtn = document.getElementById('save-profile-btn');
  saveBtn.disabled = true;
  saveBtn.textContent = 'Saving...';
  
  try {
    const response = await usersAPI.update(currentUserData._id, { fullName, bio });
    
    showSuccess('profile-message', 'Profile updated successfully!');
    
    // Update current user data
    currentUserData.fullName = fullName;
    currentUserData.bio = bio;
    
    // Refresh display
    const postsResponse = await postsAPI.getAll();
    const userPosts = postsResponse.data.filter(post => 
      post.author?._id === currentUserData._id || post.author === currentUserData._id
    );
    displayProfile(currentUserData, userPosts.length);
    
    // Hide edit form, show profile card
    document.getElementById('edit-profile-form').style.display = 'none';
    document.getElementById('profile-card').style.display = 'block';
  } catch (error) {
    showError('profile-message', error.message || 'Failed to update profile.');
    console.error('Update profile error:', error);
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = 'Save Changes';
  }
});

// Initialize page
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProfilePage);
} else {
  initProfilePage();
}
