const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: ['http://localhost:3000', 'https://yourappdomain.com'], // Add your mobile app domain
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
});
app.use('/api', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// MongoDB connection - using mock data for now
const mockUsers = [
  { _id: '1', uid: 'user1', email: 'farmer1@example.com', displayName: 'Ramesh Kumar', userType: 'farmer', isApproved: true, createdAt: new Date('2024-01-15') },
  { _id: '2', uid: 'user2', email: 'farmer2@example.com', displayName: 'Gopal Reddy', userType: 'farmer', isApproved: false, createdAt: new Date('2024-01-20') },
  { _id: '3', uid: 'user3', email: 'service1@example.com', displayName: 'Dr. Kumar', userType: 'service_provider', isApproved: true, createdAt: new Date('2024-01-10') },
];

const mockListings = [
  { _id: '1', userId: 'user1', title: 'Tomato Seeds', description: 'Premium tomato seeds', category: 'seeds', price: '₹2,500/quintal', isApproved: true, createdAt: new Date('2024-02-01') },
  { _id: '2', userId: 'user2', title: 'Milking Cow', description: 'Healthy Holstein cow', category: 'livestock', price: '₹45,000', isApproved: false, createdAt: new Date('2024-02-05') },
];

// User Schema
const UserSchema = new mongoose.Schema({
  uid: String,
  email: String,
  displayName: String,
  userType: String, // 'farmer' or 'service_provider'
  phone: String,
  location: String,
  isApproved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  lastLogin: Date,
});

// Listing Schema
const ListingSchema = new mongoose.Schema({
  userId: String,
  title: String,
  description: String,
  category: String,
  price: String,
  location: String,
  images: [String],
  isApproved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  status: { type: String, default: 'active' }, // active, sold, removed
});

const User = mongoose.model('User', UserSchema);
const Listing = mongoose.model('Listing', ListingSchema);

// JWT middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

// Routes
app.post('/api/admin/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Simple admin credentials (in production, use proper auth)
  if (email === 'admin@sraitharabandu.com' && password === 'admin123') {
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { email, role: 'admin' } });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Get all users
app.get('/api/admin/users', authenticateToken, async (req, res) => {
  try {
    const users = mockUsers; // Using mock data
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: error.message });
  }
});

// Approve user
app.put('/api/admin/users/:id/approve', authenticateToken, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isApproved: true });
    res.json({ message: 'User approved successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Ban user
app.put('/api/admin/users/:id/ban', authenticateToken, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isApproved: false });
    res.json({ message: 'User banned successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all listings
app.get('/api/admin/listings', authenticateToken, async (req, res) => {
  try {
    const listings = mockListings; // Using mock data
    res.json(listings);
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({ message: error.message });
  }
});

// Approve listing
app.put('/api/admin/listings/:id/approve', authenticateToken, async (req, res) => {
  try {
    const listing = await Listing.findByIdAndUpdate(req.params.id, { isApproved: true });
    res.json({ message: 'Listing approved successfully', listing });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete listing
app.delete('/api/admin/listings/:id', authenticateToken, async (req, res) => {
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.json({ message: 'Listing deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Analytics endpoints
app.get('/api/admin/analytics/users', authenticateToken, async (req, res) => {
  try {
    const totalUsers = mockUsers.length;
    const approvedUsers = mockUsers.filter(u => u.isApproved).length;
    const newUsersThisMonth = 1; // Mock data
    
    res.json({
      totalUsers,
      approvedUsers,
      pendingUsers: totalUsers - approvedUsers,
      newUsersThisMonth,
    });
  } catch (error) {
    console.error('Error fetching user analytics:', error);
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/admin/analytics/listings', authenticateToken, async (req, res) => {
  try {
    const totalListingsCount = mockListings.length;
    const approvedListingsCount = mockListings.filter(l => l.isApproved).length;
    const newListingsThisMonth = 1; // Mock data
    
    res.json({
      totalListings: totalListingsCount,
      approvedListings: approvedListingsCount,
      pendingListings: totalListingsCount - approvedListingsCount,
      newListingsThisMonth,
    });
  } catch (error) {
    console.error('Error fetching listing analytics:', error);
    res.status(500).json({ message: error.message });
  }
});

// Serve static files
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.listen(PORT, () => {
  console.log(`Admin dashboard running on port ${PORT}`);
  console.log(`Access at http://localhost:${PORT}`);
});
