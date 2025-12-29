# Maintenance System

A full-stack maintenance management system for companies with separate interfaces for complainers and maintainers.

## Features

### Complainer Side
- Sign up / Login with unique Complainer ID (COMP0001, COMP0002, etc.)
- Submit machine maintenance complaints
- View status of all previously logged complaints

### Maintainer Side
- Sign up / Login with unique Maintainer ID (MAINT0001, MAINT0002, etc.)
- View all complaints from all complainers
- Update complaint status (pending, in progress, completed)
- Assign/unassign complaints to themselves
- Add comments to complaints with timestamps
- View complaint details in modal

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: React.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)

## Installation

1. Install backend dependencies:
```bash
npm install
```

2. Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

3. Create a `.env` file in the root directory:
```
MONGODB_URI=mongodb://localhost:27017/maintenance-system
JWT_SECRET=your-secret-key-change-this-in-production
PORT=5000
```

4. Make sure MongoDB is running on your system

## Running the Application

### Development Mode

Run both backend and frontend concurrently:
```bash
npm run dev:all
```

Or run them separately:

Backend only:
```bash
npm run dev
```

Frontend only:
```bash
npm run client
```

### Production Mode

1. Build the React app:
```bash
cd client
npm run build
cd ..
```

2. Start the server:
```bash
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
airtech/
├── server.js              # Express server entry point
├── models/                # MongoDB models
│   ├── User.js           # User model (complainer/maintainer)
│   └── Complaint.js      # Complaint model with comments
├── routes/                # API routes
│   ├── auth.js           # Authentication routes
│   ├── complaints.js     # Complaint CRUD routes
│   └── comments.js       # Comment routes
├── middleware/            # Express middleware
│   └── auth.js           # JWT authentication middleware
└── client/                # React frontend
    ├── src/
    │   ├── components/   # Reusable components
    │   ├── context/      # React context (Auth)
    │   ├── pages/        # Page components
    │   ├── services/     # API service functions
    │   └── App.js        # Main App component
    └── public/
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Sign up (complainer or maintainer)
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user (protected)

### Complaints
- `POST /api/complaints` - Create complaint (complainer only)
- `GET /api/complaints/my-complaints` - Get user's complaints (complainer only)
- `GET /api/complaints/all` - Get all complaints (maintainer only)
- `PUT /api/complaints/:id/status` - Update complaint status (maintainer only)
- `PUT /api/complaints/:id/assign` - Assign complaint to maintainer
- `PUT /api/complaints/:id/unassign` - Unassign complaint

### Comments
- `POST /api/comments/:complaintId` - Add comment (maintainer only)
- `GET /api/comments/:complaintId` - Get comments for a complaint

## User Flow

1. **Sign Up**: Users choose their role (complainer or maintainer) and receive a unique ID
2. **Login**: Users authenticate with email, password, and user type
3. **Complainer Dashboard**: 
   - Submit new complaints
   - View all their complaints with status
4. **Maintainer Dashboard**:
   - View all complaints
   - Update status
   - Assign/unassign complaints
   - Add comments
   - View detailed complaint information

## Notes

- User IDs are auto-generated: COMP0001, COMP0002 for complainers and MAINT0001, MAINT0002 for maintainers
- Passwords are hashed using bcrypt
- JWT tokens expire after 7 days
- All API routes except signup/login require authentication

