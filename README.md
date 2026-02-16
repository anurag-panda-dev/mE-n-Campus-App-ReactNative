# mE-n-Campus Mobile App

A production-ready React Native mobile application built with Expo for the mE-n-Campus platform.

## 🏗️ Architecture

This project follows **Clean Architecture** principles with a feature-based modular structure:

```
frontend/
├── src/
│   ├── api/                    # API layer (data)
│   │   ├── client.ts           # Axios instance with interceptors
│   │   └── endpoints/          # API endpoint definitions
│   │       ├── auth.ts         # Authentication endpoints
│   │       └── user.ts         # User endpoints
│   ├── components/             # Shared UI components
│   │   ├── common/             # Reusable components (Button, Input, Card, etc.)
│   │   └── layout/             # Layout components (Header, etc.)
│   ├── config/                 # Configuration
│   │   └── env.ts              # Environment variables
│   ├── context/                # State management (domain)
│   │   └── AuthContext.tsx    # Authentication context
│   ├── features/               # Feature-based modules (presentation)
│   │   ├── auth/               # Authentication feature
│   │   ├── dashboard/          # Dashboard feature
│   │   └── classroom/          # Classroom feature
│   ├── navigation/             # Navigation configuration
│   │   ├── AppNavigator.tsx   # Root navigator
│   │   ├── AuthNavigator.tsx  # Auth stack
│   │   └── MainNavigator.tsx  # Main app stack
│   ├── services/               # Services layer
│   │   └── storage.ts          # Secure storage (JWT)
│   ├── types/                  # TypeScript types
│   ├── utils/                  # Helper utilities
│   └── theme/                  # Design tokens (colors, typography, spacing)
├── App.tsx                     # Entry point
├── app.json                    # Expo configuration
├── package.json                # Dependencies
└── tsconfig.json               # TypeScript configuration
```

## 🎯 Architectural Decisions

### 1. **Feature-Based Structure**
- Each feature (auth, dashboard, classroom) is self-contained
- Easy to scale and maintain
- Clear separation of concerns

### 2. **Clean Architecture Layers**
- **Presentation Layer**: React components and screens
- **Domain Layer**: Business logic in Context API
- **Data Layer**: API clients and secure storage

### 3. **Centralized Configuration**
- Environment variables managed centrally
- Theme tokens for consistent UI
- API client with automatic token injection

### 4. **Type Safety**
- TypeScript throughout for better DX
- Strongly typed navigation
- API response types

### 5. **Reusable Components**
- Common UI components follow atomic design
- Consistent styling via theme
- Easy to extend and customize

## 📦 Tech Stack

- **Framework**: React Native (Expo SDK 51)
- **Language**: TypeScript
- **Navigation**: React Navigation 6
- **HTTP Client**: Axios
- **State Management**: Context API
- **Secure Storage**: Expo SecureStore
- **Icons**: Expo Vector Icons (Ionicons)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   
   Create a `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
   
   Update the API URL in `.env`:
   ```
   API_URL=http://your-backend-api-url/api
   ```
   
   For development with a local backend:
   - Android emulator: `http://10.0.2.2:8000/api`
   - iOS simulator: `http://localhost:8000/api`
   - Physical device: `http://YOUR_COMPUTER_IP:8000/api`

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on a platform**
   - Press `a` for Android
   - Press `i` for iOS
   - Scan QR code with Expo Go app for physical device

## 📱 Features

### ✅ Implemented

- **Authentication**
  - Login with username/password
  - User registration
  - Secure JWT token storage
  - Auto-login on app restart
  - Logout functionality
  - Protected routes

- **Dashboard**
  - User profile display
  - Quick action cards
  - Recent activity view
  - Announcements section

- **Classroom**
  - Classroom overview
  - Assignments with status badges
  - Resource downloads
  - People listing (teachers/students)
  - Tab-based navigation

### 🔜 Ready to Extend

The architecture supports easy addition of:
- Attendance tracking
- Real-time chat
- Push notifications
- File uploads
- Calendar integration

## 🎨 UI/UX

The app follows the provided Figma design with:
- Consistent color palette
- Typography system
- 8px grid-based spacing
- Material Design elevation (shadows)
- Android-first responsive design

## 🔐 Security

- JWT tokens stored in Expo SecureStore (encrypted)
- Automatic token injection via Axios interceptors
- Secure logout (clears all local data)
- Protected routes via authentication context

## 📡 API Integration

### Backend Endpoints Used

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `GET /users/me` - Get current user profile

### Error Handling

- Global error interceptor in Axios client
- User-friendly error messages
- Network error detection
- Automatic retry logic (configurable)

## 🧪 Testing

To run tests (when implemented):
```bash
npm test
```

## 📦 Building for Production

### Android (APK)
```bash
expo build:android
```

### iOS (IPA)
```bash
expo build:ios
```

### Using EAS Build (Recommended)
```bash
eas build -p android
eas build -p ios
```

## 🐛 Troubleshooting

### Cannot connect to backend
- Check your `.env` file has the correct API URL
- Ensure backend is running
- For physical devices, use computer's IP address

### SecureStore errors
- SecureStore doesn't work in web version
- Use Expo Go or build for iOS/Android

### Navigation errors
- Clear Metro bundler cache: `expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## 📄 Project Structure Details

### Components
- **common/**: Reusable UI components (Button, Input, Card, LoadingSpinner, ErrorMessage)
- **layout/**: Layout components (Header with back button and actions)

### Navigation
- **AppNavigator**: Root navigator that switches between Auth and Main stacks
- **AuthNavigator**: Login and Register screens
- **MainNavigator**: Dashboard and other authenticated screens

### State Management
- **AuthContext**: Manages authentication state globally
  - `user`: Current user object
  - `isLoading`: Loading state
  - `isAuthenticated`: Boolean authentication status
  - `login()`: Login method
  - `register()`: Registration method
  - `logout()`: Logout method
  - `refreshUser()`: Refresh user data

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Follow the existing code style
4. Submit a pull request

## 📝 License

This project is part of the mE-n-Campus platform.

## 🔗 Related Repositories

- Backend: https://github.com/anurag-panda-dev/mE-n-Campus--Backend
- Figma Design: https://www.figma.com/make/FgYPGXrurQb9fnCAsoj096/mE-n-Campus

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using React Native and Expo**
