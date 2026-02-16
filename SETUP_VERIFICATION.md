# Setup Verification Guide

## Expected Errors (Before Installation)

The following errors are **NORMAL** before running `npm install` and will be automatically resolved:

### 1. Missing Dependencies
```
Cannot find module 'react' or its corresponding type declarations
Cannot find module 'expo-constants' or its corresponding type declarations
Cannot find module 'axios' or its corresponding type declarations
Cannot find module 'react-native' or its corresponding type declarations
Cannot find module 'expo-secure-store' or its corresponding type declarations
```

**Solution**: Run `npm install` to install all dependencies.

### 2. TypeScript Configuration
```
File 'expo/tsconfig.base' not found
```

**Solution**: This will be available after `npm install` installs Expo.

### 3. Missing Assets
```
File not found: ./assets/icon.png
File not found: ./assets/splash.png
File not found: ./assets/adaptive-icon.png
File not found: ./assets/favicon.png
```

**Solution**: Expo will use default placeholder assets automatically. You can add custom assets later.

---

## Installation Steps

### 1. Install Dependencies

```bash
cd frontend
npm install
```

**Expected output**: All packages will be installed, including:
- expo (~51.0.0)
- react (18.2.0)
- react-native (0.74.0)
- axios
- @react-navigation packages
- expo-secure-store
- TypeScript and type definitions

### 2. Verify Installation

After `npm install`, verify by checking:

```bash
# Check if node_modules exists
ls node_modules

# Verify Expo installation
npx expo --version
```

### 3. Update Backend URL

Edit `.env` file with your backend API URL:

```env
API_URL=http://localhost:8000/api
```

**Platform-specific URLs**:
- **Android Emulator**: `http://10.0.2.2:8000/api`
- **iOS Simulator**: `http://localhost:8000/api`  
- **Physical Device**: `http://YOUR_COMPUTER_IP:8000/api`

**To find your computer's IP**:
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

### 4. Start the Development Server

```bash
npm start
```

**Expected output**:
```
Starting Metro Bundler
Metro waiting on exp://...
› Press a │ open Android
› Press i │ open iOS simulator
```

### 5. Run on Platform

**Option A: Android**
```bash
# Press 'a' in the terminal
# OR
npm run android
```

**Option B: iOS** (Mac only)
```bash
# Press 'i' in the terminal
# OR
npm run ios
```

**Option C: Physical Device**
1. Install Expo Go app from App Store/Play Store
2. Scan the QR code shown in terminal

---

## Troubleshooting Common Issues

### Issue: `npm install` fails

**Solution 1**: Clear cache and reinstall
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Solution 2**: Use different Node version
```bash
# Make sure you're using Node 18+
node --version
```

### Issue: "Cannot connect to Metro bundler"

**Solution**: Clear cache and restart
```bash
expo start -c
```

### Issue: "Cannot connect to backend API"

**Checklist**:
- [ ] Backend server is running
- [ ] API_URL in `.env` is correct
- [ ] For physical device, using computer's IP address
- [ ] Firewall allows connections

**Test backend connection**:
```bash
# Test if backend is accessible
curl http://localhost:8000/api
```

### Issue: TypeScript errors persist after installation

**Solution**: Restart VS Code or your editor
```bash
# In VS Code, press Ctrl+Shift+P (Cmd+Shift+P on Mac)
# Type: "Reload Window"
# Press Enter
```

### Issue: "SecureStore not available"

**Note**: SecureStore doesn't work in web browser. Use:
- iOS Simulator
- Android Emulator
- Physical device with Expo Go

### Issue: Build errors on first run

**Solution**: Clean and rebuild
```bash
expo start -c
# Delete app from device/simulator
# Run again
```

---

## Verification Checklist

After successful installation and startup, verify:

- [ ] No errors in terminal
- [ ] Metro bundler running
- [ ] App opens on device/simulator
- [ ] Shows login screen
- [ ] No console errors in app
- [ ] Can type in input fields
- [ ] Buttons are clickable

---

## Testing the App

### 1. Test Registration

1. Open app → See Login screen
2. Click "Register" link
3. Fill in registration form:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
4. Click "Register" button
5. Should redirect to Dashboard

### 2. Test Login

1. If logged in, logout
2. Enter credentials on Login screen
3. Click "Login" button
4. Should redirect to Dashboard

### 3. Test Auto-Login

1. Close app completely
2. Reopen app
3. Should automatically login and show Dashboard

### 4. Test Navigation

1. From Dashboard, click "Classroom" card
2. Should navigate to Classroom screen
3. Try switching tabs (Assignments, Resources, People)
4. Click back button
5. Should return to Dashboard

### 5. Test Logout

1. From Dashboard, click logout icon (top right)
2. Should redirect to Login screen
3. Reopen app - should show Login screen (not auto-login)

---

## Development Workflow

### Working on Features

1. **Start development server**
   ```bash
   npm start
   ```

2. **Make code changes**
   - App will hot-reload automatically
   - Check for errors in terminal

3. **Test on both platforms**
   - iOS and Android may behave differently
   - Test critical flows on both

4. **Commit changes**
   ```bash
   git add .
   git commit -m "Description of changes"
   ```

### Adding New Features

1. Create feature folder in `src/features/`
2. Add screens and components
3. Create API endpoints if needed
4. Update navigation
5. Test thoroughly

---

## Performance Tips

### Speed up development

1. **Use physical device** - Generally faster than emulators
2. **Enable Fast Refresh** - Automatic in Expo
3. **Use debugging tools** - React Native Debugger

### Optimize build

1. **Enable Hermes** (already configured in Expo)
2. **Optimize images** before adding to assets
3. **Lazy load screens** for better initial load time

---

## Getting Help

### Error Messages

Always read error messages carefully:
- Red screen errors: Code syntax or runtime errors
- Yellow warnings: Deprecations or suggestions
- Build errors: Check terminal output

### Resources

- **Expo Documentation**: https://docs.expo.dev/
- **React Native Docs**: https://reactnative.dev/
- **React Navigation**: https://reactnavigation.org/
- **Stack Overflow**: Search for specific errors

### Debugging

1. **Console Logs**
   ```typescript
   console.log('Debug:', variable);
   ```

2. **React DevTools**
   - Install React Native Debugger
   - Inspect component hierarchy

3. **Network Debugging**
   - Check API requests in network tab
   - Verify request/response data

---

## Success Indicators

✅ **Installation Successful** if:
- No errors after `npm install`
- `expo start` runs without errors
- App builds and opens on device
- No red error screens

✅ **App Working Correctly** if:
- Can navigate between screens
- Forms accept input
- Buttons trigger actions
- API calls work (need backend running)

---

## Next Steps After Successful Setup

1. **Customize Theme**
   - Update colors in `src/theme/colors.ts`
   - Match your Figma design

2. **Add More Features**
   - Attendance tracking
   - Chat functionality
   - Notifications

3. **Improve UI**
   - Add animations
   - Enhance loading states
   - Add skeleton screens

4. **Deploy**
   - Build for Android/iOS
   - Submit to Play Store/App Store

---

**Need More Help?**

Check:
- `README.md` - Full documentation
- `QUICKSTART.md` - Quick start guide
- `ARCHITECTURE.md` - Architecture details
- `IMPLEMENTATION_SUMMARY.md` - Complete feature list

---

*Everything is ready to go! Just run `npm install` and `npm start` to begin development.* 🚀
