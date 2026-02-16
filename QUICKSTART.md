# Quick Start Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Backend URL

Edit `.env` file and set your backend API URL:

```
API_URL=http://localhost:8000/api
```

**Note**: 
- For Android Emulator use: `http://10.0.2.2:8000/api`
- For iOS Simulator use: `http://localhost:8000/api`
- For Physical Device use: `http://YOUR_COMPUTER_IP:8000/api`

## Step 3: Start the App

```bash
npm start
```

Then press:
- `a` for Android
- `i` for iOS
- Scan QR with Expo Go on your phone

## Step 4: Test Login

Use credentials from your backend or register a new account.

## Common Commands

- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web (limited functionality)

## Troubleshooting

### Can't connect to backend?
1. Check backend is running
2. Verify API_URL in `.env`
3. Try your computer's IP address for physical devices

### App crashes on startup?
1. Clear cache: `expo start -c`
2. Reinstall: `rm -rf node_modules && npm install`

### Build errors?
- Make sure you're using Node.js v18 or higher
- Check all dependencies are installed
- Try `expo doctor` to diagnose issues

## Project Structure Overview

```
src/
├── api/           # Backend communication
├── components/    # Reusable UI components
├── config/        # App configuration
├── context/       # Global state (Auth)
├── features/      # Feature modules
├── navigation/    # Navigation setup
├── services/      # Platform services
├── theme/         # Design system
├── types/         # TypeScript types
└── utils/         # Helper functions
```

## Key Features

✅ Login/Register with JWT
✅ Secure token storage
✅ Auto-login on restart
✅ Protected routes
✅ Dashboard with user info
✅ Classroom view with tabs
✅ Role-based navigation ready

## Next Steps

1. Customize theme in `src/theme/`
2. Add more features in `src/features/`
3. Update UI to match Figma design
4. Add attendance, chat, notices modules
5. Configure push notifications

Happy coding! 🚀
