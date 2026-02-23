#!/bin/bash

echo "🚀 S Raithara Bandu - Quick Netlify Deployment"
echo "============================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if directories exist
if [ ! -d "web-preview" ]; then
    print_error "web-preview directory not found!"
    exit 1
fi

if [ ! -d "admin-panel" ]; then
    print_error "admin-panel directory not found!"
    exit 1
fi

echo ""
print_status "Found project directories"
echo ""

# Create deployment folders
echo "📁 Creating deployment folders..."
mkdir -p deploy/web-preview
mkdir -p deploy/admin-panel

# Copy files for deployment
echo "📋 Copying files for deployment..."
cp -r web-preview/* deploy/web-preview/
cp -r admin-panel/* deploy/admin-panel/

# Create zip files
echo "📦 Creating deployment packages..."
cd deploy
zip -r web-preview.zip web-preview/
zip -r admin-panel.zip admin-panel/

print_status "Deployment packages created successfully!"
echo ""

# Instructions
echo "🌐 DEPLOYMENT INSTRUCTIONS:"
echo "============================="
echo ""
echo "1. 📱 DEPLOY DOWNLOAD PAGE:"
echo "   - Go to: https://app.netlify.com/drop"
echo "   - Upload: deploy/web-preview.zip"
echo "   - Your site will be live at: https://s-raithara-bandu.netlify.app"
echo ""
echo "2. 🎛️ DEPLOY ADMIN DASHBOARD:"
echo "   - Go to: https://app.netlify.com/drop"
echo "   - Upload: deploy/admin-panel.zip"
echo "   - Your admin will be at: https://s-raithara-bandu-admin.netlify.app"
echo ""
echo "3. 🔧 ENVIRONMENT VARIABLES (for admin):"
echo "   - In Netlify dashboard, set:"
echo "   - MONGODB_URI: your MongoDB connection string"
echo "   - JWT_SECRET: your JWT secret"
echo "   - NODE_ENV: production"
echo ""
echo "4. 📱 MOBILE APP DEPLOYMENT:"
echo "   - Build APK: npx react-native build-android --mode=release"
echo "   - Upload to Google Play Console"
echo "   - Build IPA: npx react-native build-ios --mode=release"
echo "   - Upload to App Store Connect"
echo ""
print_status "Deployment packages ready!"
echo ""
echo "📂 Files created:"
echo "   - deploy/web-preview.zip (for download page)"
echo "   - deploy/admin-panel.zip (for admin dashboard)"
echo ""
echo "🎯 Next Steps:"
echo "   1. Upload both zip files to Netlify"
echo "   2. Configure environment variables"
echo "   3. Test both deployments"
echo "   4. Deploy mobile app to app stores"
echo ""
print_warning "Remember to update Firebase configuration for production!"
echo ""
echo "🌾🇮🇳 S Raithara Bandu - Ready for Launch! 🌾🇮🇳"
