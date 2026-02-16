# App Icon Generation Guide

## Quick Option: Use Icon Generator Websites

### 1. **EasyAppIcon** (Recommended)
- Visit: https://easyappicon.com/
- Upload a 1024x1024 PNG image
- Download all sizes
- Extract to `assets/` folder

### 2. **AppIcon.co**
- Visit: https://www.appicon.co/
- Upload your icon design
- Generates all required sizes
- Includes adaptive icons for Android

### 3. **MakeAppIcon**
- Visit: https://makeappicon.com/
- Upload 1024x1024 image
- Free download

## Manual Option: Create Simple Icons

### Using Any Design Tool (Figma, Canva, Photoshop):

1. **App Icon** - Create 1024x1024px image
   - Save as `icon.png` in `assets/` folder
   - Should be your app logo/brand

2. **Adaptive Icon (Android)** - Create 1024x1024px image
   - Center safe zone: 432x432px
   - Save as `adaptive-icon.png` in `assets/` folder

3. **Splash Screen** - Create 1284x2778px image
   - Center your logo
   - Use brand colors as background
   - Save as `splash.png` in `assets/` folder

4. **Favicon** - Create 48x48px (or larger) image
   - Save as `favicon.png` in `assets/` folder

## Use Placeholder Colored Squares

If you just want to test, create simple colored squares:
- 1024x1024 with your brand color
- Add text "mE-n-Campus" in center
- Use any image editor or online tool

## No Icons? No Problem!

Expo uses default icons automatically. You can:
- Continue development without custom icons
- Add them before production build
- Update icons in `app.json` when ready

## Recommended Workflow

1. **Now**: Use Expo defaults (already working)
2. **Design phase**: Create icons in Figma
3. **Before release**: Generate all sizes with online tool
4. **Place in**: `assets/` folder
5. **References**: Already configured in `app.json`

Your app will work perfectly with default icons until you're ready to add custom ones!
