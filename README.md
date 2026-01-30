# Full-Stack Portfolio Application

A professional full-stack web application built with React, Node.js, Express, and MongoDB. This application showcases a complete portfolio system with an admin panel for managing projects, clients, contact submissions, and newsletter subscribers.

## 🎯 Features Implemented

### Public Landing Page
- ✅ **Hero Section** - Eye-catching welcome banner
- ✅ **Projects Section** - Dynamic display of projects fetched from backend
- ✅ **Happy Clients Section** - Display of client testimonials with images
- ✅ **Contact Form** - Full name, email, mobile number, and city inputs
- ✅ **Newsletter Subscription** - Email subscription functionality
- ✅ **Responsive Design** - Fully responsive across all devices

### Admin Panel
- ✅ **Project Management** - Add, view, edit, and delete projects
- ✅ **Client Management** - Add, view, edit, and delete client testimonials
- ✅ **Contact Form Submissions** - View and manage contact form entries
- ✅ **Newsletter Subscribers** - View and manage newsletter subscriptions
- ✅ **Pagination** - Implemented for all data lists (5-10 items per page)
- ✅ **Image Upload** - Secure image upload with multer
- ✅ **Form Validation** - Server-side and client-side validation

### Backend APIs
- ✅ **RESTful Architecture** - Clean and organized API endpoints
- ✅ **Input Validation** - Express-validator for all inputs
- ✅ **Error Handling** - Comprehensive error handling and messages
- ✅ **CORS Support** - Configured for cross-origin requests
- ✅ **Environment Variables** - Secure configuration management
- ✅ **Static File Serving** - Serve uploaded images

## 📊 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Bootstrap 5** - CSS framework
- **CSS3** - Custom styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Multer** - File upload handling
- **Express Validator** - Input validation
- **CORS** - Cross-origin support

## 📁 Project Structure

```
flipr/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Clients.jsx
│   │   │   ├── ContactForm.jsx
│   │   │   ├── Newsletter.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── AdminProjects.jsx
│   │   │   ├── AdminClients.jsx
│   │   │   ├── AdminContacts.jsx
│   │   │   └── AdminNewsletters.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── Admin.jsx
│   │   ├── services/
│   │   │   ├── apiClient.js
│   │   │   └── index.js
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── Navbar.css
│   │   │   ├── Hero.css
│   │   │   ├── Projects.css
│   │   │   ├── Clients.css
│   │   │   ├── Contact.css
│   │   │   ├── Newsletter.css
│   │   │   ├── Footer.css
│   │   │   └── Admin.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── Project.js
│   │   │   ├── Client.js
│   │   │   ├── ContactForm.js
│   │   │   └── Newsletter.js
│   │   ├── controllers/
│   │   │   ├── projectController.js
│   │   │   ├── clientController.js
│   │   │   ├── contactController.js
│   │   │   └── newsletterController.js
│   │   ├── routes/
│   │   │   ├── projectRoutes.js
│   │   │   ├── clientRoutes.js
│   │   │   ├── contactRoutes.js
│   │   │   └── newsletterRoutes.js
│   │   ├── middleware/
│   │   │   └── upload.js
│   │   └── server.js
│   ├── uploads/
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB Atlas account (free tier)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Update .env with your values**
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
   NODE_ENV=development
   ```

5. **Start the backend server**
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`

## 📝 API Documentation

### Project Endpoints
```
POST   /api/projects           - Create a new project
GET    /api/projects           - Get all projects (with pagination)
GET    /api/projects/:id       - Get a specific project
PUT    /api/projects/:id       - Update a project
DELETE /api/projects/:id       - Delete a project
```

### Client Endpoints
```
POST   /api/clients            - Create a new client
GET    /api/clients            - Get all clients (with pagination)
GET    /api/clients/:id        - Get a specific client
PUT    /api/clients/:id        - Update a client
DELETE /api/clients/:id        - Delete a client
```

### Contact Form Endpoints
```
POST   /api/contact            - Submit contact form
GET    /api/contact            - Get all contact submissions (with pagination)
DELETE /api/contact/:id        - Delete a contact submission
```

### Newsletter Endpoints
```
POST   /api/subscribe          - Subscribe to newsletter
GET    /api/subscribers        - Get all subscribers (with pagination)
DELETE /api/subscribers/:id    - Remove a subscriber
```

## 🗄️ Database Schema

### Project
```javascript
{
  name: String (required),
  description: String (required),
  image: String (required),
  imagePublicId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Client
```javascript
{
  name: String (required),
  description: String (required),
  designation: String (required),
  image: String (required),
  imagePublicId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### ContactForm
```javascript
{
  fullName: String (required),
  email: String (required),
  mobileNumber: String (required),
  city: String (required),
  createdAt: Date,
  updatedAt: Date
}
```

### Newsletter
```javascript
{
  email: String (required, unique),
  subscribedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 UI Features

- **Responsive Design** - Mobile-first approach using Bootstrap 5
- **Smooth Animations** - Hover effects and transitions
- **Professional Layout** - Clean and modern interface
- **Color Scheme** - Purple gradient theme (#667eea to #764ba2)
- **Loading States** - Spinners and disabled buttons during operations
- **Alert Messages** - Success and error notifications
- **Pagination** - Easy navigation through multiple pages

## 🔒 Security Features

- Input validation on both client and server side
- MongoDB injection prevention through Mongoose
- CORS configuration
- File type validation for uploads
- File size limits (5MB max)
- Unique email constraint for newsletter

## 📦 Build & Deployment

### Frontend Build
```bash
cd frontend
npm run build
```
This creates a `dist` folder with optimized production files.

### Backend Deployment Considerations
- Use environment variables for sensitive data
- Enable HTTPS in production
- Implement rate limiting
- Add authentication for admin endpoints (optional enhancement)
- Use CDN for image optimization

## 🌐 Deployment Options

### Frontend
- **Vercel** - Zero-config deployment
- **Netlify** - Git-based deployment
- **GitHub Pages** - Free hosting
- **AWS S3 + CloudFront** - Scalable solution

### Backend
- **Heroku** - Easy Node.js deployment
- **Railway** - Simple deployment platform
- **Render** - Modern cloud platform
- **AWS EC2** - Full control and scalability

### Database
- **MongoDB Atlas** - Free tier available (512MB storage)

### Image Storage
- **Multer** - Local file storage (current setup)
- **Cloudinary** - Cloud-based image hosting (optional)

## 📋 Pagination Implementation

All admin panel lists implement pagination with:
- **Configurable page size** (5 items for projects/clients, 10 for others)
- **Previous/Next buttons**
- **Page number buttons**
- **Total count calculation**
- **Empty state handling**

## 🎓 Learning Outcomes

This project covers:
- Full-stack JavaScript development
- RESTful API design
- MongoDB schema design
- React component architecture
- Form handling and validation
- File upload processing
- Pagination implementation
- Responsive web design
- Environment variable management
- Error handling best practices

## 📞 Contact & Support

For issues or improvements, please refer to the troubleshooting section or check the console for error messages.

## 📄 License

This project is open source and available under the MIT License.

---

**Last Updated:** January 2026
**Version:** 1.0.0
