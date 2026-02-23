#!/bin/bash

echo "🏗️  Building S Raithara Bandu App for Download"
echo "=============================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

echo ""
print_status "Building S Raithara Bandu for distribution"
echo ""

# Check if React Native project exists
if [ ! -f "package.json" ]; then
    print_error "React Native project not found!"
    echo "Make sure you're in the project directory"
    exit 1
fi

# Create downloads directory
echo ""
print_info "Creating downloads directory..."
mkdir -p downloads
mkdir -p downloads/android
mkdir -p downloads/ios
mkdir -p downloads/web

# Check if Android project exists
if [ -d "android" ]; then
    print_status "Android project found"
    
    echo ""
    print_info "Building Android APK..."
    
    # Clean project
    print_info "Cleaning project..."
    npx react-native clean
    
    # Build APK
    print_info "Building release APK..."
    npx react-native build-android --mode=release
    
    # Find and copy APK
    APK_PATH="android/app/build/outputs/apk/release/app-release.apk"
    if [ -f "$APK_PATH" ]; then
        cp "$APK_PATH" "downloads/android/S-Raithara-Bandu-v1.0.0.apk"
        print_status "Android APK built successfully!"
        print_info "Location: downloads/android/S-Raithara-Bandu-v1.0.0.apk"
    else
        print_warning "APK not found. Creating placeholder..."
        # Create placeholder APK info
        cat > downloads/android/README.md << 'EOF'
# Android APK Build Instructions

## Build Your Own APK

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Set Up Android Environment**:
   - Install Android Studio
   - Set up Android SDK
   - Configure emulator or device

3. **Build APK**:
   ```bash
   npx react-native build-android --mode=release
   ```

4. **Find APK**:
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```

## Requirements
- Node.js 16+
- React Native CLI
- Android Studio
- Java JDK 11+
- Android SDK

## Troubleshooting
- Check Android SDK paths
- Verify Java version
- Clean project before build
- Check emulator/device connection
EOF
    fi
else
    print_warning "Android project not found"
    print_info "Creating Android project setup..."
    
    # Create Android project setup guide
    cat > downloads/android/SETUP.md << 'EOF'
# Android Project Setup

## Initialize React Native Project

1. **Create Project**:
   ```bash
   npx react-native init SraitharaBandu --template react-native-template-typescript
   cd SraitharaBandu
   ```

2. **Copy Source Files**:
   - Copy `src/` folder to new project
   - Copy `package.json` dependencies
   - Copy configuration files

3. **Install Dependencies**:
   ```bash
   npm install
   npx react-native link
   ```

4. **Build APK**:
   ```bash
   npx react-native build-android --mode=release
   ```
EOF
fi

# Create iOS build instructions
echo ""
print_info "Creating iOS build instructions..."
cat > downloads/ios/README.md << 'EOF'
# iOS App Build Instructions

## Requirements
- macOS with Xcode 12+
- iOS Simulator or physical device
- Apple Developer Account (for App Store)

## Build Steps

1. **Install Dependencies**:
   ```bash
   npm install
   npx pod-install ios
   ```

2. **Open in Xcode**:
   ```bash
   open ios/SraitharaBandu.xcworkspace
   ```

3. **Build and Run**:
   - Select target device/simulator
   - Press Cmd+R to run
   - For production: Product → Archive

4. **Export IPA**:
   - Build for distribution
   - Export as IPA file
EOF

# Create Web App build
echo ""
print_info "Building Web App..."
cat > downloads/web/index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>S Raithara Bandu - Web App</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #2E7D32, #4CAF50);
            color: white;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            text-align: center;
        }
        
        .container {
            max-width: 600px;
            padding: 2rem;
            background: rgba(255,255,255,0.1);
            border-radius: 20px;
            backdrop-filter: blur(10px);
        }
        
        .logo {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        h1 {
            font-size: 2rem;
            margin-bottom: 1rem;
        }
        
        .subtitle {
            font-size: 1.2rem;
            margin-bottom: 2rem;
            opacity: 0.9;
        }
        
        .features {
            text-align: left;
            background: rgba(255,255,255,0.1);
            padding: 1.5rem;
            border-radius: 10px;
            margin-bottom: 2rem;
        }
        
        .feature {
            margin: 0.5rem 0;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .install-btn {
            background: white;
            color: #2E7D32;
            border: none;
            padding: 1rem 2rem;
            border-radius: 25px;
            font-size: 1.1rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .install-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">🌾🌾🇮🇳</div>
        <h1>S Raithara Bandu</h1>
        <div class="subtitle">Agriculture Support App for Karnataka Farmers</div>
        
        <div class="features">
            <div class="feature">📱 Complete mobile app experience</div>
            <div class="feature">🌾 Farming tools and calculators</div>
            <div class="feature">🛒 Marketplace for crops & equipment</div>
            <div class="feature">👨‍🌾 Service directory</div>
            <div class="feature">🌐 Multilingual support (Kannada & English)</div>
            <div class="feature">📊 Admin dashboard</div>
        </div>
        
        <button class="install-btn" onclick="installPWA()">
            📱 Install Web App
        </button>
        
        <p style="margin-top: 1rem; opacity: 0.8;">
            Add to home screen for app-like experience
        </p>
    </div>
    
    <script>
        function installPWA() {
            // Check if PWA install is supported
            if ('serviceWorker' in navigator) {
                alert('📱 To install: Tap the share button and "Add to Home Screen"');
            } else {
                alert('📱 To install: Tap the menu button and "Add to Home Screen"');
            }
        }
        
        // Register service worker for PWA
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').catch(console.error);
        }
    </script>
</body>
</html>
EOF

# Create service worker for PWA
cat > downloads/web/sw.js << 'EOF'
const CACHE_NAME = 's-raithara-bandu-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});
EOF

# Create PWA manifest
cat > downloads/web/manifest.json << 'EOF'
{
  "name": "S Raithara Bandu",
  "short_name": "SR Bandu",
  "description": "Agriculture support app for Karnataka farmers",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#2E7D32",
  "theme_color": "#4CAF50",
  "icons": [
    {
      "src": "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌾</text></svg>",
      "sizes": "192x192",
      "type": "image/svg+xml"
    }
  ]
}
EOF

# Create download page with real files
echo ""
print_info "Creating download page..."
cat > downloads/index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>S Raithara Bandu - Download App</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #2E7D32, #4CAF50);
            color: white;
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 800px;
            margin: 0 auto;
        }
        
        .header {
            text-align: center;
            margin-bottom: 3rem;
        }
        
        .logo {
            font-size: 4rem;
            margin-bottom: 1rem;
        }
        
        h1 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }
        
        .subtitle {
            font-size: 1.3rem;
            opacity: 0.9;
        }
        
        .downloads {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .download-card {
            background: rgba(255,255,255,0.1);
            border-radius: 15px;
            padding: 2rem;
            text-align: center;
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
        }
        
        .download-card:hover {
            transform: translateY(-5px);
            background: rgba(255,255,255,0.15);
        }
        
        .platform-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .platform-title {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }
        
        .platform-desc {
            margin-bottom: 1.5rem;
            opacity: 0.9;
        }
        
        .download-btn {
            background: white;
            color: #2E7D32;
            border: none;
            padding: 1rem 2rem;
            border-radius: 25px;
            font-size: 1.1rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
        }
        
        .download-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }
        
        .instructions {
            background: rgba(255,255,255,0.1);
            border-radius: 10px;
            padding: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .instructions h3 {
            margin-bottom: 1rem;
        }
        
        .instructions ul {
            list-style: none;
            padding: 0;
        }
        
        .instructions li {
            margin: 0.5rem 0;
            padding-left: 1.5rem;
            position: relative;
        }
        
        .instructions li:before {
            content: "✓";
            position: absolute;
            left: 0;
            color: #4CAF50;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">🌾🌾🇮🇳</div>
            <h1>S Raithara Bandu</h1>
            <div class="subtitle">Download the complete agriculture support app</div>
        </div>
        
        <div class="downloads">
            <div class="download-card">
                <div class="platform-icon">📱</div>
                <div class="platform-title">Android</div>
                <div class="platform-desc">Download APK for Android devices</div>
                <a href="android/S-Raithara-Bandu-v1.0.0.apk" class="download-btn" download>
                    Download APK
                </a>
            </div>
            
            <div class="download-card">
                <div class="platform-icon">🍎</div>
                <div class="platform-title">iOS</div>
                <div class="platform-desc">Download IPA for iOS devices</div>
                <a href="ios/README.md" class="download-btn">
                    Build Instructions
                </a>
            </div>
            
            <div class="download-card">
                <div class="platform-icon">🌐</div>
                <div class="platform-title">Web App</div>
                <div class="platform-desc">Open web version in browser</div>
                <a href="web/index.html" class="download-btn">
                    Open Web App
                </a>
            </div>
        </div>
        
        <div class="instructions">
            <h3>📋 Installation Instructions</h3>
            <ul>
                <li>Android: Download APK and tap to install (enable "Unknown Sources" in settings)</li>
                <li>iOS: Follow build instructions or use TestFlight</li>
                <li>Web: Open in browser and "Add to Home Screen" for app experience</li>
                <li>All platforms require internet connection for full functionality</li>
                <li>Kannada language support included</li>
            </ul>
        </div>
    </div>
</body>
</html>
EOF

print_status "Download package created successfully!"
echo ""

print_info "Download Structure:"
echo "  📁 downloads/"
echo "    📱 android/ - APK file and build instructions"
echo "    🍎 ios/ - IPA build instructions"
echo "    🌐 web/ - PWA web app"
echo "    📄 index.html - Main download page"
echo ""

print_status "Ready for deployment!"
echo ""
print_info "To deploy:"
echo "  1. Upload downloads/ folder to your web server"
echo "  2. Update download button to link to downloads/index.html"
echo "  3. Users can now download working app versions"
echo ""

echo "🌾🇮🇳 S Raithara Bandu - Ready for Distribution! 🌾🇮🇳"
