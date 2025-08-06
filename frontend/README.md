# Syrian Tourism Frontend

Modern React application for the Syrian Tourism platform, providing an intuitive user interface for exploring and booking tourism experiences in Syria.

## 🚀 Features

- **Responsive Design**: Modern UI built with React and Tailwind CSS
- **User Authentication**: Secure login and registration system
- **Trip Discovery**: Browse and search tourism experiences
- **Interactive Maps**: Location-based trip discovery using React Leaflet
- **Admin Dashboard**: Comprehensive admin panel for managing trips and users
- **Office Dashboard**: Specialized dashboard for tour operators
- **Review System**: User reviews and ratings for trips
- **Booking Management**: Easy trip booking and reservation tracking
- **Smooth Animations**: Enhanced UX with Framer Motion

## 🛠️ Tech Stack

- **React 19** - Latest React with modern features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests
- **Framer Motion** - Animation library
- **React Leaflet** - Interactive maps integration
- **React Icons** - Icon library
- **ESLint** - Code linting and formatting

## 📁 Project Structure

```
frontend/
├── public/              # Public assets
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchResultCard.jsx
│   │   └── TripDetails.jsx
│   ├── pages/           # Page components
│   │   └── OfficeDashboard/
│   ├── assets/          # Static assets (images, icons)
│   ├── App.jsx          # Main App component
│   ├── App.css          # App styles
│   ├── index.css        # Global styles
│   ├── main.jsx         # Application entry point
│   ├── HomePage.jsx     # Home page
│   ├── AboutUs.jsx      # About page
│   ├── Contact.jsx      # Contact page
│   ├── Login.jsx        # Login page
│   ├── Register.jsx     # Registration page
│   ├── LoginRegister.jsx # Combined auth page
│   ├── AdminDashboard.jsx # Admin dashboard
│   ├── OfficeDashboard.jsx # Office dashboard
│   ├── SearchResults.jsx # Search results page
│   └── Navbar.jsx       # Navigation component
├── package.json
├── vite.config.js       # Vite configuration
└── eslint.config.js     # ESLint configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager
- Backend API server running

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**

   Create a `.env` file in the frontend directory (optional):
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_APP_NAME=Syrian Tourism
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

   The application will be available at: http://localhost:5173

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 UI Components

### Core Components

- **Navbar** - Main navigation with authentication status
- **Footer** - Site footer with links and information
- **SearchResultCard** - Display trip information in search results
- **TripDetails** - Detailed trip information and booking

### Pages

- **HomePage** - Landing page with featured trips
- **AboutUs** - Information about the platform
- **Contact** - Contact form and information
- **Login/Register** - Authentication pages
- **AdminDashboard** - Admin management interface
- **OfficeDashboard** - Tour operator interface
- **SearchResults** - Trip search results

## 🗺️ Features Overview

### User Authentication
- Secure login and registration
- JWT token management
- Role-based access control (User/Admin/Office)

### Trip Management
- Browse available trips
- Search and filter functionality
- Detailed trip information
- Interactive maps integration

### Booking System
- Easy trip booking process
- Booking confirmation
- Booking history tracking

### Admin Features
- Trip creation and management
- User management
- Booking oversight
- Analytics dashboard

### Office Features
- Trip management for tour operators
- Booking management
- Customer communication

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimization
- Touch-friendly interface

### Performance
- Fast loading with Vite
- Optimized bundle size
- Lazy loading for components

### User Experience
- Smooth animations with Framer Motion
- Intuitive navigation
- Clear call-to-action buttons
- Loading states and error handling

## 🔧 Configuration

### Vite Configuration
The project uses Vite for fast development and building. Configuration is in `vite.config.js`.

### Tailwind CSS
Tailwind CSS is configured for utility-first styling with custom theme extensions.

### ESLint
ESLint is configured for code quality and consistency.

## 🚀 Deployment

### Build for Production

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

### Environment Variables for Production

```env
VITE_API_URL=https://your-api-domain.com/api
VITE_APP_NAME=Syrian Tourism
```

### Deployment Options

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `dist` folder
- **Firebase Hosting**: Use Firebase CLI
- **Traditional hosting**: Upload `dist` folder to your server

## 🧪 Development

### Code Style
- Follow ESLint configuration
- Use functional components with hooks
- Implement proper error boundaries
- Write meaningful component names

### Best Practices
- Keep components small and focused
- Use proper prop types
- Implement loading states
- Handle errors gracefully
- Optimize for performance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License. 