# S Raithara Bandu

A comprehensive agriculture support app for Kannada-speaking farmers, inspired by Rythu Vaaradhi.

## Features

### Core Features
- **User Authentication**: Email/Phone OTP login for farmers and service providers
- **Multilingual Support**: Kannada and English languages
- **Marketplace**: Buy/sell crops, livestock, tools, and equipment
- **Nearby Services**: Find veterinarians, mechanics, agriculture experts
- **Farmer Tools**: Expense tracker, calculators, weather info
- **User Profiles**: Different profiles for farmers and service providers
- **Real-time Chat**: In-app messaging between users

### Tech Stack
- **Frontend**: React Native with TypeScript
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **Navigation**: React Navigation
- **Localization**: i18n-js with react-native-localize
- **Maps**: Google Maps API for location services
- **Icons**: React Native Vector Icons

## Project Structure

```
src/
├── components/          # Reusable UI components
├── contexts/           # React Context providers
├── localization/        # Language files and i18n setup
├── navigation/         # Navigation configuration
├── screens/           # Main app screens
└── utils/            # Helper functions and utilities
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- React Native development environment

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. For iOS:
   ```bash
   cd ios && pod install
   ```

4. Run the app:
   ```bash
   # For Android
   npm run android
   
   # For iOS
   npm run ios
   ```

### Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication, Firestore, and Storage
3. Download `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)
4. Place them in the respective platform folders

### Environment Variables

Create a `.env` file in the root directory:

```
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

## App Features

### 1. Language Selection
- Welcome screen with English/Kannada language selection
- Persistent language preference

### 2. Authentication
- Email/password login
- Phone OTP authentication
- User type selection (Farmer/Service Provider)

### 3. Marketplace
- Post listings for crops, livestock, tools
- Category-based filtering
- Search functionality
- Location-based results

### 4. Services
- Directory of service providers
- GPS-based distance calculation
- Rating system
- Direct contact options

### 5. Tools
- Expense tracking with categories
- Profit/loss calculators
- Weather information
- Market price updates

### 6. Profile Management
- User profile editing
- Listing management
- Settings and preferences

## Development Guidelines

### Code Style
- TypeScript for type safety
- Functional components with hooks
- Consistent naming conventions
- Component-based architecture

### State Management
- React Context for global state
- Local state for component-specific data
- Firebase for persistent data

### UI/UX Principles
- Clean, farmer-friendly interface
- Large touch targets for ease of use
- High contrast for visibility
- Kannada language support throughout

## Deployment

### Android
1. Generate signed APK/AAB
2. Upload to Google Play Store
3. Follow Google's deployment guidelines

### iOS
1. Build IPA file
2. Upload to App Store Connect
3. Follow Apple's review guidelines

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and queries:
- Email: support@sraitharabandu.com
- Phone: +91-XXXXXXXXXX

---

**Built with ❤️ for Karnataka's farming community**
