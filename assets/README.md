# Assets Directory

This directory should contain app assets:

## Required Files

### Icons
- `icon.png` - App icon (1024x1024)
- `adaptive-icon.png` - Android adaptive icon (1024x1024)
- `favicon.png` - Web favicon (48x48 or higher)

### Splash Screen
- `splash.png` - Splash screen image (1284x2778 for best results)

## Creating Placeholder Assets

For development, you can create placeholder images or use Expo's defaults.

### Quick Setup with Placeholder

If you don't have assets ready, Expo will use default placeholders. You can create simple colored squares as placeholders:

1. **icon.png**: 1024x1024, any color
2. **adaptive-icon.png**: 1024x1024, foreground should be centered 432x432
3. **splash.png**: 1284x2778, matching your app's color scheme
4. **favicon.png**: 48x48 or higher

## Asset Sources

- Design assets from Figma
- Icon generators: https://www.appicon.co/
- Splash screen generators: https://www.appicon.co/#splash-screen

## Note

The app will work without custom assets - Expo provides defaults. You can update these later without affecting functionality.
