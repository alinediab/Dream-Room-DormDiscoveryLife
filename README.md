
# LAU Life - Dorm Discovery Platform

A full-stack MERN application to help LAU Byblos students find and connect with dorm options near campus.

## Project Structure

This project is organized into two main directories:
- `frontend/`: React application (client-side)
- `backend/`: Express and Node.js application with MongoDB (server-side)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Setting Up the Backend
1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/lau-life
   JWT_KEY=your_secret_jwt_key_here
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

4. Seed the database with sample data (optional):
   ```
   node sampleData.js
   ```

5. Start the server:
   ```
   npm run dev
   ```

### Setting Up the Frontend
1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

The application should now be running with:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Features

- User authentication with unique ID generation
- Dorm listings with detailed information
- Filter dorms by amenities and price range
- Email-based booking system with roommate selection
- University information page
- About Us page

## Technology Stack

- **Frontend**: React, React Router, Axios
- **Backend**: Node.js, Express, MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Email Service**: Nodemailer

## License

This project is licensed under the MIT License.
