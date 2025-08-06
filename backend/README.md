# Syrian Tourism Backend API

Express.js backend server for the Syrian Tourism platform, providing RESTful API endpoints for user authentication, trip management, bookings, and reviews.

## 🚀 Features

- **User Authentication**: JWT-based authentication with bcrypt password hashing
- **Trip Management**: CRUD operations for tourism experiences
- **Booking System**: Handle trip reservations and status updates
- **Review System**: User reviews and ratings for trips
- **File Upload**: Image upload functionality using Multer
- **Database Integration**: MongoDB with Mongoose ODM
- **Security**: CORS enabled, input validation, and secure middleware

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   ├── authController.js   # Authentication logic
│   ├── bookingController.js # Booking management
│   ├── reviewController.js  # Review handling
│   └── tripController.js   # Trip CRUD operations
├── middleware/
│   ├── authMiddleware.js   # JWT authentication middleware
│   └── uploadMiddleware.js # File upload middleware
├── models/
│   ├── Booking.js         # Booking schema
│   ├── reviewModel.js     # Review schema
│   ├── Trip.js           # Trip schema
│   └── User.js           # User schema
├── routes/
│   ├── authRoutes.js      # Authentication routes
│   ├── bookingRoutes.js   # Booking routes
│   ├── reviewRoutes.js    # Review routes
│   └── tripRoutes.js      # Trip routes
├── uploads/               # File upload directory
├── utils/
│   └── generateToken.js   # JWT token generation
├── server.js              # Main server file
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**

   Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/syrian-tourism
   JWT_SECRET=your_super_secret_jwt_key_here
   PORT=5000
   NODE_ENV=development
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

   The API will be available at: http://localhost:5000

## 📚 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register new user | No |
| POST | `/login` | User login | No |

### Trip Routes (`/api/trips`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Get all trips | No |
| POST | `/` | Create new trip | Yes (Admin) |
| GET | `/:id` | Get trip by ID | No |
| PUT | `/:id` | Update trip | Yes (Admin) |
| DELETE | `/:id` | Delete trip | Yes (Admin) |

### Booking Routes (`/api/bookings`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/` | Create booking | Yes |
| GET | `/` | Get user bookings | Yes |
| PUT | `/:id` | Update booking status | Yes |

### Review Routes (`/api/reviews`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/` | Create review | Yes |
| GET | `/:tripId` | Get reviews for trip | No |

## 🔧 Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests (placeholder)

## 🗄️ Database Models

### User Model
- `name` - User's full name
- `email` - Unique email address
- `password` - Hashed password
- `role` - User role (user/admin/office)
- `createdAt` - Account creation timestamp

### Trip Model
- `title` - Trip title
- `description` - Trip description
- `destination` - Trip destination
- `duration` - Trip duration in days
- `price` - Trip price
- `image` - Trip image URL
- `createdBy` - Admin who created the trip
- `createdAt` - Trip creation timestamp

### Booking Model
- `tripId` - Reference to trip
- `userId` - Reference to user
- `status` - Booking status (pending/confirmed/cancelled)
- `bookingDate` - Date of booking
- `createdAt` - Booking creation timestamp

### Review Model
- `tripId` - Reference to trip
- `userId` - Reference to user
- `rating` - Rating (1-5 stars)
- `comment` - Review comment
- `createdAt` - Review creation timestamp

## 🔒 Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Authentication**: Stateless authentication with JSON Web Tokens
- **Input Validation**: Request validation middleware
- **CORS**: Cross-origin resource sharing configuration
- **File Upload Security**: Multer configuration with file type validation

## 🚀 Deployment

### Environment Variables for Production

```env
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_production_jwt_secret
PORT=5000
NODE_ENV=production
```

### Build and Deploy

1. **Install dependencies**
   ```bash
   npm install --production
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License. 