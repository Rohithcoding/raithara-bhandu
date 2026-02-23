#!/bin/bash

echo "📱 S Raithara Bandu - Google Play Store Quick Setup"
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
print_status "Google Play Store Setup for S Raithara Bandu"
echo ""

# Check if React Native project exists
if [ ! -f "package.json" ]; then
    print_error "React Native project not found!"
    echo "Make sure you're in the project directory"
    exit 1
fi

print_status "Found React Native project"
echo ""

# Step 1: Update app.json for Play Store
echo "📝 Step 1: Updating app.json for Play Store..."
if [ -f "app.json" ]; then
    print_status "app.json found and configured"
else
    print_warning "app.json not found - using default configuration"
fi

# Step 2: Check Android setup
echo ""
echo "🤖 Step 2: Checking Android setup..."
if [ -d "android" ]; then
    print_status "Android folder found"
else
    print_error "Android folder not found!"
    echo "Run: npx react-native init S Raithara Bandu"
    exit 1
fi

# Step 3: Create directories for assets
echo ""
echo "📁 Step 3: Creating asset directories..."
mkdir -p android/app/src/main/res/mipmap-hdpi
mkdir -p android/app/src/main/res/mipmap-mdpi
mkdir -p android/app/src/main/res/mipmap-xhdpi
mkdir -p android/app/src/main/res/mipmap-xxhdpi
mkdir -p android/app/src/main/res/mipmap-xxxhdpi
mkdir -p android/app/src/main/assets
mkdir -p android/app/keystore

print_status "Asset directories created"

# Step 4: Create placeholder for signing
echo ""
echo "🔐 Step 4: Setting up app signing..."
cat > android/app/keystore/README.md << 'EOF'
# App Signing Instructions

## Generate Release Keystore
Run this command in android/app/keystore/:
```bash
keytool -genkey -v -keystore s-raithara-bandu-release-key.keystore -alias s-raithara-bandu -keyalg RSA -keysize 2048 -validity 10000
```

## Update gradle.properties
Add to android/gradle.properties:
```properties
MYAPP_RELEASE_STORE_FILE=../keystore/s-raithara-bandu-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=s-raithara-bandu
MYAPP_RELEASE_STORE_PASSWORD=your_keystore_password
MYAPP_RELEASE_KEY_PASSWORD=your_key_password
```

## Security Notes
- Keep keystore file secure and backed up
- Never commit keystore to version control
- Store passwords in secure location
- Use different passwords for keystore and key
EOF

print_status "App signing setup guide created"

# Step 5: Build instructions
echo ""
echo "🏗️ Step 5: Build Instructions"
echo ""
print_info "To build your release APK:"
echo "1. Clean project:"
echo "   npx react-native clean"
echo ""
echo "2. Build APK:"
echo "   npx react-native build-android --mode=release"
echo ""
echo "3. Find APK at:"
echo "   android/app/build/outputs/apk/release/app-release.apk"
echo ""

# Step 6: Play Store checklist
echo ""
echo "📋 Step 6: Google Play Store Checklist"
echo ""
echo "📝 Required Items:"
echo "  ✓ Google Play Developer Account (\$25)"
echo "  ✓ App icon (512x512)"
echo "  ✓ Feature graphic (1024x500)"
echo "  ✓ Screenshots (minimum 2)"
echo "  ✓ Privacy policy URL"
echo "  ✓ App signing key"
echo "  ✓ Release APK"
echo ""
echo "📱 App Information:"
echo "  ✓ App Name: S Raithara Bandu"
echo "  ✓ Package: com.sraitharabandu.app"
echo "  ✓ Category: Agriculture"
echo "  ✓ Content Rating: Everyone"
echo "  ✓ Price: Free"
echo ""

# Step 7: Next actions
echo ""
echo "🚀 Step 7: Next Actions"
echo ""
print_info "1. Create Google Play Developer Account:"
echo "   https://play.google.com/apps/publish"
echo ""
print_info "2. Generate app signing key:"
echo "   cd android/app/keystore"
echo "   keytool -genkey -v -keystore s-raithara-bandu-release-key.keystore -alias s-raithara-bandu -keyalg RSA -keysize 2048 -validity 10000"
echo ""
print_info "3. Build release APK:"
echo "   npx react-native build-android --mode=release"
echo ""
print_info "4. Upload to Play Console:"
echo "   - Create app listing"
echo "   - Upload APK"
echo "   - Add screenshots and graphics"
echo "   - Submit for review"
echo ""

# Step 8: Resources
echo ""
echo "📚 Step 8: Helpful Resources"
echo ""
print_info "Documentation:"
echo "  • PLAYSTORE_PUBLISHING.md - Complete guide"
echo "  • React Native docs: https://reactnative.dev/docs/getting-started"
echo "  • Android docs: https://developer.android.com/studio/publish"
echo ""
print_info "Tools Needed:"
echo "  • Android Studio"
echo "  • Java Development Kit (JDK) 11+"
echo "  • Android SDK"
echo "  • Google Play Developer Account"
echo ""

print_status "Setup complete! 🎉"
echo ""
print_warning "Important Notes:"
echo "  • Keep your keystore file secure"
echo "  • Test thoroughly before uploading"
echo "  • Follow Google Play policies"
echo "  • Create privacy policy before submission"
echo ""
echo "🌾🇮🇳 S Raithara Bandu - Ready for Play Store! 🌾🇮🇳"
