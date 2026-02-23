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
