# S Raithara Bandu - Admin Panel

A web-based admin dashboard for managing the S Raithara Bandu mobile app.

## Features

### User Management
- View all registered users (farmers & service providers)
- User approval workflow
- User statistics and analytics
- Export user data

### Listing Management
- Approve/reject marketplace listings
- Edit and remove inappropriate content
- Category management
- Featured listings management

### Service Provider Management
- Verify service provider credentials
- Manage service categories
- Provider rating management
- Location-based provider analytics

### Analytics & Reports
- User growth metrics
- Listing performance analytics
- Revenue tracking
- Geographic usage patterns
- Popular categories insights

### Content Moderation
- Flagged content review
- Automated content filtering
- User reporting system
- Ban/unban functionality

## Tech Stack

- **Frontend**: React.js with TypeScript
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: JWT tokens
- **UI Framework**: Material-UI or Ant Design
- **Charts**: Chart.js / Recharts
- **File Upload**: Multer for image handling

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB installed locally
- Firebase project for mobile app integration

### Installation

```bash
cd admin-panel
npm install
```

### Environment Setup

Create `.env` file:

```env
MONGODB_URI=mongodb://localhost:27017/sraitharabandu
JWT_SECRET=your_jwt_secret_key
FIREBASE_PROJECT_ID=your_firebase_project_id
```

### Running the App

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## Admin Dashboard Structure

```
src/
├── components/          # Reusable admin components
├── pages/              # Admin pages
├── hooks/              # Custom React hooks
├── services/           # API services
├── utils/              # Helper functions
└── styles/             # Global styles
```

## API Endpoints

### Authentication
- `POST /api/admin/login` - Admin login
- `POST /api/admin/refresh` - Refresh JWT token
- `POST /api/admin/logout` - Admin logout

### Users
- `GET /api/admin/users` - List all users
- `PUT /api/admin/users/:id/approve` - Approve user
- `PUT /api/admin/users/:id/ban` - Ban user
- `DELETE /api/admin/users/:id` - Delete user

### Listings
- `GET /api/admin/listings` - All listings
- `PUT /api/admin/listings/:id/approve` - Approve listing
- `DELETE /api/admin/listings/:id` - Remove listing

### Analytics
- `GET /api/admin/analytics/users` - User analytics
- `GET /api/admin/analytics/listings` - Listing analytics
- `GET /api/admin/analytics/revenue` - Revenue data

## Security Features

- Role-based access control
- JWT authentication
- API rate limiting
- Input validation and sanitization
- CORS configuration
- Activity logging

## Deployment

### Development
```bash
npm run dev
# Runs on http://localhost:3000
```

### Production
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Docker Deployment
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## Contributing

1. Follow the existing code style
2. Write tests for new features
3. Update documentation
4. Submit pull requests with clear descriptions

## Support

For admin panel issues:
- Email: admin@sraitharabandu.com
- Documentation: Available in this repository

---

**Built for efficient farm marketplace management**
