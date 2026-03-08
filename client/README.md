# Social Media App - Frontend

A responsive frontend for the Social Media App backend, built with vanilla JavaScript, HTML5, and Bootstrap 5.

## Features

- 🔐 **User Authentication**: Register, login, and logout functionality
- 📝 **Posts Management**: Create, view, edit, and delete posts
- 💬 **Comments**: Add and delete comments on posts
- 👤 **User Profiles**: View and edit your profile information
- 👍 **Like System**: Like posts
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom styling with CSS variables
- **JavaScript (ES6+)**: Vanilla JavaScript for all functionality
- **Bootstrap 5.3.8**: UI framework
- **Fetch API**: For backend communication

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- The backend server running on `http://localhost:4000`

### Installation

1. **Ensure the backend is running**:
   ```bash
   # From the project root directory
   npm run dev
   ```
   The server should be running on `http://localhost:4000`

2. **Open the frontend**:
   - Navigate to the `client` directory
   - Open `index.html` in your browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx http-server
     
     # Using VS Code Live Server extension
     Right-click on index.html -> Open with Live Server
     ```

3. **Access the application**:
   - Direct file: Open `client/index.html` in browser
   - Local server: Navigate to `http://localhost:8000`

## File Structure

```
client/
├── index.html              # Home/landing page
├── login.html              # Login page
├── register.html           # Registration page
├── posts.html              # Posts feed
├── profile.html            # User profile page
├── styles.css              # Main stylesheet
└── js/
    ├── api.js              # API communication layer
    ├── auth.js             # Authentication utilities
    ├── posts.js            # Posts page functionality
    └── profile.js          # Profile page functionality
```

## Pages Overview

| Page | Purpose | Authentication Required |
|------|---------|------------------------|
| **index.html** | Landing page | No |
| **login.html** | User login | No |
| **register.html** | New user registration | No |
| **posts.html** | View and create posts | Partial (view public, create requires auth) |
| **profile.html** | View/edit user profile | Yes |

## API Integration

The frontend communicates with the backend API at `http://localhost:4000`:

### Authentication Endpoints
- `POST /users/register` - Register new user
- `POST /users/login` - Login user
- `POST /users/logout` - Logout user
- `GET /users/me` - Get current user

### Posts Endpoints
- `GET /posts` - Get all posts
- `GET /posts/:id` - Get single post
- `POST /posts` - Create post (auth required)
- `PATCH /posts/:id` - Update post (auth required)
- `DELETE /posts/:id` - Delete post (auth required)

### Comments Endpoints
- `POST /comments` - Create comment (auth required)
- `PATCH /comments/:id` - Update comment (auth required)
- `DELETE /comments/:id` - Delete comment (auth required)

## Authentication Flow

1. User registers via `register.html` with username, email, password, and optional profile picture
2. User logs in via `login.html` with email and password
3. Backend sets HTTP-only cookie with JWT token
4. Frontend includes cookie in all API requests via `credentials: 'include'`
5. Protected routes check for valid JWT cookie
6. User can logout to clear the cookie

## Development Notes

### CORS Configuration

The backend must be configured to accept requests from the frontend origin. The backend `.env` file should have:

```env
CLIENT_URL=http://localhost:8000
```

Or if using direct file access:
```env
CLIENT_URL=*
```

### Cookie Authentication

- JWT tokens are stored in HTTP-only cookies for security
- Cookies are automatically sent with each request using `credentials: 'include'`
- Frontend does not need to manually handle tokens

### Error Handling

All API calls include error handling:
- Network errors are caught and displayed to users
- Backend error messages are shown in alerts
- Form submission buttons are disabled during API calls

## Customization

### Colors

Edit the CSS variables in `styles.css`:

```css
:root {
  --bg-light: #F4E7E1;
  --primary-color: #FF9B45;
  --secondary-color: #D5451B;
  --dark-color: #521C0D;
}
```

### API Base URL

Edit the `API_BASE_URL` in `js/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:4000';
```

## Testing

### Manual Testing Checklist

- [ ] Register a new user with profile picture
- [ ] Login with registered credentials
- [ ] View posts feed
- [ ] Create a new post
- [ ] Edit your own post
- [ ] Delete your own post
- [ ] Like a post
- [ ] Add a comment to a post
- [ ] Delete your own comment
- [ ] View profile
- [ ] Edit profile information
- [ ] Logout
- [ ] Verify protected routes redirect to login

## Troubleshooting

### CORS Errors

If you see CORS errors in the browser console:
1. Verify backend is running on `http://localhost:4000`
2. Check `.env` file has correct `CLIENT_URL`
3. Ensure CORS middleware is configured in backend `index.js`

### Authentication Issues

If authentication doesn't work:
1. Check browser allows third-party cookies
2. Verify JWT_SECRET is set in backend `.env`
3. Clear browser cookies and try again
4. Check browser DevTools -> Application -> Cookies

### Posts Not Loading

If posts don't appear:
1. Check browser console for errors
2. Verify backend MongoDB connection is active
3. Ensure backend server is running
4. Check Network tab in DevTools for failed requests

## Future Enhancements

- [ ] Real-time updates with WebSockets
- [ ] Image upload for posts (currently URL only)
- [ ] Friend/follow system
- [ ] Private messaging
- [ ] Notifications
- [ ] Post search and filtering
- [ ] Infinite scroll pagination
- [ ] Dark mode toggle

## Contributing

This is a student project. Suggestions and feedback are welcome!

## License

Created for educational purposes.

---

*Built with 💻 for learning full-stack development*
