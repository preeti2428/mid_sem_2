# Student Grievance Management System

A full-stack MERN application for managing student grievances and complaints in colleges.

## Features

### Authentication
- Student registration with email validation
- User login with JWT authentication
- Password hashing with bcrypt
- Protected routes for authenticated users only

### Grievance Management
- Submit new grievances with title, description, and category
- View all submitted grievances
- Search grievances by title
- Update grievance status (Pending/Resolved)
- Edit grievance details
- Delete grievances
- Track grievance submission date and last update

### Categories
- Academic
- Hostel
- Transport
- Other

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-Origin Resource Sharing

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Project Structure

```
fullstack_EndSem/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── grievanceController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── student.js
│   │   └── grievance.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── grievanceRoutes.js
│   │   └── studentRoutes.js
│   ├── .env
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Register.js
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── GrievanceForm.js
│   │   │   └── GrievanceList.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.css
│   │   │   ├── GrievanceForm.css
│   │   │   └── GrievanceList.css
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```
MONGO_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/grievance_db
JWT_SECRET=your_secret_key_here
PORT=5000
```

4. Start the server:
```bash
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register a new student
- `POST /login` - Login student

### Grievance Routes (`/api/grievances`)
- `POST /` - Create a new grievance (authenticated)
- `GET /` - Get all grievances for logged-in student (authenticated)
- `GET /search?title=xyz` - Search grievances by title (authenticated)
- `GET /:id` - Get grievance by ID (authenticated)
- `PUT /:id` - Update grievance (authenticated)
- `DELETE /:id` - Delete grievance (authenticated)

## Request/Response Examples

### Register
**Request:**
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Student registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "student": {
    "id": "60d5ec49f1b2c72e8c8e4a1a",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Submit Grievance
**Request:**
```json
POST /api/grievances
Authorization: Bearer <token>
{
  "title": "Classroom ventilation issue",
  "description": "The classroom is too hot and lacks proper ventilation",
  "category": "Academic"
}
```

**Response:**
```json
{
  "message": "Grievance submitted successfully",
  "grievance": {
    "_id": "60d5ec49f1b2c72e8c8e4a1b",
    "studentId": "60d5ec49f1b2c72e8c8e4a1a",
    "title": "Classroom ventilation issue",
    "description": "The classroom is too hot and lacks proper ventilation",
    "category": "Academic",
    "status": "Pending",
    "date": "2024-04-23T10:30:00.000Z"
  }
}
```

## Error Handling

The application handles the following errors:

- **Invalid login** - Returns 401 Unauthorized
- **Duplicate email** - Returns 400 Bad Request
- **Unauthorized access** - Returns 403 Forbidden (accessing other user's grievances)
- **Grievance not found** - Returns 404 Not Found
- **Missing required fields** - Returns 400 Bad Request

## Security Features

- Passwords are hashed using bcrypt before storage
- JWT tokens are used for authentication
- Protected routes require valid JWT tokens
- CORS is configured for cross-origin requests
- Users can only access their own grievances

## Future Enhancements

- Admin dashboard to view all grievances
- Email notifications for status updates
- File upload support for grievance attachments
- Grievance resolution history
- Rating and feedback system
- Multiple language support

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running or check your MongoDB Atlas connection string
- Verify that your IP is whitelisted in MongoDB Atlas

### Token Expired
- Re-login to get a new token
- Default token expiration is 7 days

### CORS Errors
- Ensure backend is running on port 5000
- Check that frontend API base URL matches the backend server

## License

ISC

## Support

For issues or questions, please contact support or create an issue in the repository.
