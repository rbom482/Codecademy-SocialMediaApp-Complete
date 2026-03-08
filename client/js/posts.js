// Posts page functionality

let isAuthenticated = false;

// Check auth and load posts on page load
async function initPostsPage() {
  try {
    const response = await authAPI.getCurrentUser();
    currentUser = response.data;
    isAuthenticated = true;
    document.getElementById('post-composer').style.display = 'block';
    updateNavbar(true);
  } catch (error) {
    isAuthenticated = false;
    updateNavbar(false);
  }
  
  await loadPosts();
}

// Load all posts
async function loadPosts() {
  const postsContainer = document.getElementById('posts-container');
  const loadingSpinner = document.getElementById('loading-spinner');
  
  try {
    loadingSpinner.style.display = 'block';
    const response = await postsAPI.getAll();
    const posts = response.data;
    
    loadingSpinner.style.display = 'none';
    
    if (!posts || posts.length === 0) {
      postsContainer.innerHTML = '<p class="text-center text-muted">No posts yet. Be the first to post!</p>';
      return;
    }
    
    postsContainer.innerHTML = posts.map(post => renderPost(post)).join('');
    
    // Attach event listeners
    attachPostEventListeners();
  } catch (error) {
    loadingSpinner.style.display = 'none';
    showError('post-message', 'Failed to load posts. Please try again.');
    console.error('Load posts error:', error);
  }
}

// Render a single post
function renderPost(post) {
  const author = post.author || {};
  const authorName = author.username || 'Unknown User';
  const createdAt = new Date(post.createdAt).toLocaleString();
  const isOwner = currentUser && currentUser._id === (author._id || post.author);
  const likesCount = post.likes?.length || 0;
  const commentsCount = post.comments?.length || 0;
  
  return `
    <div class="card mb-3 p-3 post-card shadow-sm" data-post-id="${post._id}">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <div>
          <h5 class="fw-bold text-dark mb-1">${escapeHtml(post.title || 'Untitled')}</h5>
          <h6 class="text-muted mb-1">by ${escapeHtml(authorName)}</h6>
          <p class="text-secondary mb-0 small">${createdAt}</p>
        </div>
        ${isOwner ? `
          <div class="dropdown">
            <button class="btn btn-sm btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
              Options
            </button>
            <ul class="dropdown-menu">
              <li><a class="dropdown-item edit-post" href="#" data-post-id="${post._id}">Edit</a></li>
              <li><a class="dropdown-item text-danger delete-post" href="#" data-post-id="${post._id}">Delete</a></li>
            </ul>
          </div>
        ` : ''}
      </div>
      
      <p class="text-dark">${escapeHtml(post.content || '')}</p>
      
      ${post.image ? `<img src="${escapeHtml(post.image)}" alt="Post image" class="img-fluid rounded post-image mt-2">` : ''}
      
      <div class="mt-3">
        <button class="btn btn-sm btn-outline-primary like-btn" data-post-id="${post._id}">
          👍 Like (${likesCount})
        </button>
        <button class="btn btn-sm btn-outline-secondary comment-toggle-btn" data-post-id="${post._id}">
          💬 Comments (${commentsCount})
        </button>
      </div>
      
      <!-- Comments Section (hidden by default) -->
      <div class="comments-section mt-3" id="comments-${post._id}" style="display: none;">
        <div class="comments-list mb-3">
          ${renderComments(post.comments || [])}
        </div>
        ${isAuthenticated ? `
          <div class="add-comment">
            <form class="comment-form" data-post-id="${post._id}">
              <div class="input-group">
                <input type="text" class="form-control" placeholder="Write a comment..." required>
                <button type="submit" class="btn btn-primary">Post</button>
              </div>
            </form>
          </div>
        ` : '<p class="text-muted small">Login to comment</p>'}
      </div>
    </div>
  `;
}

// Render comments
function renderComments(comments) {
  if (!comments || comments.length === 0) {
    return '<p class="text-muted small">No comments yet. Be the first to comment!</p>';
  }
  
  return comments.map(comment => {
    const author = comment.author || {};
    const authorName = author.username || 'Unknown User';
    const createdAt = new Date(comment.createdAt).toLocaleString();
    const isOwner = currentUser && currentUser._id === (author._id || comment.author);
    
    return `
      <div class="comment-card" data-comment-id="${comment._id}">
        <div class="d-flex justify-content-between">
          <div>
            <strong>${escapeHtml(authorName)}</strong>
            <small class="text-muted ms-2">${createdAt}</small>
          </div>
          ${isOwner ? `
            <button class="btn btn-sm btn-link text-danger delete-comment" data-comment-id="${comment._id}">Delete</button>
          ` : ''}
        </div>
        <p class="mb-0 mt-1">${escapeHtml(comment.content || '')}</p>
      </div>
    `;
  }).join('');
}

// Attach event listeners to posts
function attachPostEventListeners() {
  // Like buttons
  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', handleLike);
  });
  
  // Comment toggle buttons
  document.querySelectorAll('.comment-toggle-btn').forEach(btn => {
    btn.addEventListener('click', toggleComments);
  });
  
  // Comment forms
  document.querySelectorAll('.comment-form').forEach(form => {
    form.addEventListener('submit', handleAddComment);
  });
  
  // Delete post buttons
  document.querySelectorAll('.delete-post').forEach(btn => {
    btn.addEventListener('click', handleDeletePost);
  });
  
  // Delete comment buttons
  document.querySelectorAll('.delete-comment').forEach(btn => {
    btn.addEventListener('click', handleDeleteComment);
  });
}

// Handle create post
document.getElementById('post-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  if (!isAuthenticated) {
    showError('post-message', 'You must be logged in to create a post.');
    return;
  }
  
  const title = document.getElementById('post-title').value;
  const content = document.getElementById('post-content').value;
  const image = document.getElementById('post-image').value;
  
  const postBtn = document.getElementById('post-btn');
  postBtn.disabled = true;
  postBtn.textContent = 'Posting...';
  
  try {
    await postsAPI.create(title, content, image || undefined);
    showSuccess('post-message', 'Post created successfully!');
    
    // Clear form
    document.getElementById('post-form').reset();
    
    // Reload posts
    await loadPosts();
  } catch (error) {
    showError('post-message', error.message || 'Failed to create post.');
  } finally {
    postBtn.disabled = false;
    postBtn.textContent = 'Post';
  }
});

// Handle like
async function handleLike(e) {
  if (!isAuthenticated) {
    alert('You must be logged in to like posts.');
    return;
  }
  
  const postId = e.target.dataset.postId;
  try {
    await postsAPI.like(postId);
    await loadPosts();
  } catch (error) {
    console.error('Like error:', error);
    alert('Failed to like post.');
  }
}

// Toggle comments visibility
function toggleComments(e) {
  const postId = e.target.dataset.postId;
  const commentsSection = document.getElementById(`comments-${postId}`);
  
  if (commentsSection.style.display === 'none') {
    commentsSection.style.display = 'block';
  } else {
    commentsSection.style.display = 'none';
  }
}

// Handle add comment
async function handleAddComment(e) {
  e.preventDefault();
  
  const form = e.target;
  const postId = form.dataset.postId;
  const input = form.querySelector('input');
  const content = input.value;
  
  try {
    await commentsAPI.create(postId, content);
    input.value = '';
    await loadPosts();
  } catch (error) {
    console.error('Add comment error:', error);
    alert('Failed to add comment.');
  }
}

// Handle delete post
async function handleDeletePost(e) {
  e.preventDefault();
  
  const postId = e.target.dataset.postId;
  
  if (!confirm('Are you sure you want to delete this post?')) {
    return;
  }
  
  try {
    await postsAPI.delete(postId);
    showSuccess('post-message', 'Post deleted successfully!');
    await loadPosts();
  } catch (error) {
    console.error('Delete post error:', error);
    alert('Failed to delete post.');
  }
}

// Handle delete comment
async function handleDeleteComment(e) {
  const commentId = e.target.dataset.commentId;
  
  if (!confirm('Are you sure you want to delete this comment?')) {
    return;
  }
  
  try {
    await commentsAPI.delete(commentId);
    await loadPosts();
  } catch (error) {
    console.error('Delete comment error:', error);
    alert('Failed to delete comment.');
  }
}

// Utility: Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initialize page
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPostsPage);
} else {
  initPostsPage();
}
