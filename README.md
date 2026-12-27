# 📝 Notes Management System

My first full-stack MERN project, developed as the beginning of my journey as a **Backend Developer**.

This application allows users to securely register, log in, and manage their personal notes. It supports creating, viewing, updating, and deleting notes with JWT-based authentication.

## 🚀 About the Project

The Notes Management System is a full-stack web application built using the MERN stack.

I developed this project to strengthen my understanding of backend development, REST APIs, database design, authentication, and frontend-backend integration.

## ✨ Features

### Authentication
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected routes.
- User-specific data access.
- Forgot password and email-based password reset functionality.

### Notes Management
- Create new notes.
- View all personal notes.
- View individual note details.
- Update existing notes.
- Delete notes.
- Search notes by title or description.
- Filter notes based on descriptions.
- Sort notes by creation date.

### Security
- Password hashing.
- JWT authentication middleware.
- Protected API endpoints.
- Users can only access their own notes.
- Password reset tokens are securely hashed and expire after 15 minutes.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Nodemailer
- CORS

## 📂 Project Structure

```text
Notes-App/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_google_app_password
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password/:token` | Reset password |

### Notes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Get all personal notes |
| GET | `/api/notes/:id` | Get a single note |
| PATCH | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

Protected endpoints require a JWT access token in the Authorization header.

```text
Authorization: Bearer YOUR_TOKEN
```

## 📚 What I Learned

While building this project, I gained practical experience in:

- Understanding the MERN stack architecture.
- Designing MongoDB schemas using Mongoose.
- Building RESTful APIs using Express.js.
- Implementing CRUD operations.
- Understanding HTTP methods and status codes.
- Implementing JWT authentication and authorization.
- Hashing passwords using bcryptjs.
- Creating authentication middleware.
- Handling errors and validating user input.
- Connecting React frontend with Express backend using Axios.
- Managing application state using React Context API.
- Implementing protected routes.
- Understanding user-specific database queries.
- Integrating email-based password recovery.

## 🎯 Future Improvements

- Add automated backend testing.
- Improve input validation.
- Add pagination for notes.
- Add note categories and tags.
- Deploy the application.
- Improve UI and user experience.

## 👨‍💻 Developer

**This is my first full-stack MERN project and the first step in my journey as a Backend Developer.**

I built this project to learn by doing, understand real-world backend concepts, and improve my problem-solving and development skills.

This is just the beginning of my development journey!

---

⭐ If you find this project useful, feel free to explore the repository.
