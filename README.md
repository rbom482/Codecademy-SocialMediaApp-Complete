# Social Media App

Full-stack social media application with user authentication, posts, comments, and likes. Built with Express.js, MongoDB, and vanilla JavaScript.

## Tech Stack

### Backend
- **Express.js 5.2.1** - Web framework
- **MongoDB + Mongoose 9.2.3** - Database
- **JWT (jsonwebtoken 9.0.3)** - Authentication
- **bcryptjs 3.0.3** - Password hashing
- **Multer 2.0.2** - File uploads
- **CORS 2.8.6** - Cross-origin requests

### Frontend
- **HTML5, CSS3, JavaScript (ES6+)** - Core web technologies
- **Bootstrap 5.3.8** - UI framework
- **Fetch API** - Backend communication

## Features

- 🔐 User authentication (register, login, logout)
- 👤 User profiles with profile pictures
- 📝 Create, read, update, delete posts
- 💬 Comments on posts
- 👍 Like system
- 🔒 Ownership-based authorization
- 📱 Responsive design

## Project Structure

```
SocialMediaAppFinal/
├── client/                  # Frontend application
│   ├── index.html          # Landing page
│   ├── login.html          # Login page
│   ├── register.html       # Registration page
│   ├── posts.html          # Posts feed
│   ├── profile.html        # User profile
│   ├── styles.css          # Styles
│   └── js/
│       ├── api.js          # API layer
│       ├── auth.js         # Auth utilities
│       ├── posts.js        # Posts functionality
│       └── profile.js      # Profile functionality
├── src/
│   ├── controllers/        # Route handlers
│   ├── middlewares/        # Auth, upload middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # Route definitions
│   └── utils/              # Helper functions
├── uploads/                # User uploaded files
├── .env                    # Environment variables
├── .env.example            # Environment template
├── index.js                # Server entry point
└── package.json            # Dependencies
```

## Requirements

- Node.js 18+
- MongoDB (local or Atlas)
- Modern web browser

## Setup

### 1. Install Backend Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update values:

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/socialmedia
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:8000
```

### 3. Start MongoDB

Make sure MongoDB is running locally:

```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### 4. Start Backend Server

```bash
npm run dev
```

Server will run on `http://localhost:4000`

### 5. Start Frontend

Open a new terminal and serve the client directory:

```bash
# Using Python
cd client
python -m http.server 8000

# Using Node.js http-server
npx http-server client -p 8000

# Using VS Code Live Server
Right-click client/index.html -> Open with Live Server
```

Frontend will be available at `http://localhost:8000`

## API Endpoints

### Authentication
- `POST /users/register` - Register new user (with optional profile picture upload)
- `POST /users/login` - Login user (returns HTTP-only cookie)
- `POST /users/logout` - Logout user (clears cookie)
- `GET /users/me` - Get current authenticated user

### Posts
- `GET /posts` - Get all posts (public)
- `GET /posts/:id` - Get single post (public)
- `POST /posts` - Create post (auth required)
- `PATCH /posts/:id` - Update post (auth required, owner only)
- `DELETE /posts/:id` - Delete post (auth required, owner only)

### Comments
- `POST /comments` - Create comment (auth required)
- `PATCH /comments/:id` - Update comment (auth required, owner only)
- `DELETE /comments/:id` - Delete comment (auth required, owner only)

## Authentication Flow

1. User registers via frontend form
2. Backend hashes password with bcrypt
3. User logs in with email/password
4. Backend verifies credentials and sets JWT in HTTP-only cookie
5. Frontend automatically sends cookie with subsequent requests
6. Protected routes verify JWT and attach user to `req.user`
7. Ownership checks compare `req.user._id` with resource owner

## Usage

### Register a New User

1. Navigate to `http://localhost:8000`
2. Click "Register" or go to `register.html`
3. Fill in username, email, password, full name
4. Optionally upload a profile picture
5. Submit form

### Create a Post

1. Login first
2. Navigate to "Posts" page
3. Fill in title and content
4. Optionally add an image URL
5. Click "Post"

### Add a Comment

1. On the Posts page, click "💬 Comments" on any post
2. Type your comment in the input field
3. Click "Post"

### Edit Profile

1. Navigate to "Profile" page
2. Click "Edit Profile"
3. Update full name and/or bio
4. Click "Save Changes"

## Testing with Postman

See [Postman Testing Guide](./POSTMAN_TESTING.md) for detailed testing instructions with example requests.

Quick start:
1. Import collection from `/postman` folder (if available)
2. Set environment variable `baseUrl` to `http://localhost:4000`
3. Test registration endpoint first
4. Test login to get authentication cookie
5. Test protected endpoints (posts, comments, profile)

## Development Notes

### Response Format

All API responses follow a consistent format:

**Success:**
```json
{
  "message": "Success message",
  "data": { ... }
}
```

**Error:**
```json
{
  "message": "Error message"
}
```

### Security Features

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens stored in HTTP-only cookies (not accessible via JavaScript)
- CORS configured to only accept requests from frontend origin
- Ownership checks prevent unauthorized modifications
- Email addresses automatically converted to lowercase

### File Uploads

- Profile pictures uploaded via multer
- Stored in `/uploads` directory
- Accessible via static file serving (`/uploads/:filename`)

## Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify `.env` file exists with correct values
- Ensure port 4000 is not in use

### CORS errors
- Verify `CLIENT_URL` in `.env` matches frontend URL
- Check CORS middleware is configured in `index.js`

### Authentication not working
- Clear browser cookies
- Check JWT_SECRET is set in `.env`
- Verify browser allows cookies

### Posts not loading
- Check MongoDB connection
- Verify backend server is running
- Check browser console for errors

## Future Enhancements

- [ ] Real-time updates with WebSockets
- [ ] Image uploads for posts
- [ ] Friend/follow system
- [ ] Direct messaging
- [ ] Notifications system
- [ ] Search functionality
- [ ] Pagination
- [ ] Post categories/tags

## License

Created for educational purposes.

---

*Built with 💻 for learning full-stack development*
