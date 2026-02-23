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
