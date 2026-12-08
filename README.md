# City Discovery — Premium React Native V1

Android-first Expo/React Native frontend written only in `.jsx` and `.js`.

## Included
- Premium onboarding
- Discover/Home
- Category discovery
- Explore filters
- Search
- Saved/Favorites with AsyncStorage
- Premium Place Details
- Google Maps directions handoff
- Profile
- Bottom navigation
- Reusable design system/components
- Sample Raipur discovery data

## Run

Requires Node.js and Android Studio/Android emulator or an Android phone with Expo Go.

```bash
npm install
npx expo start
```

Then press `a` for Android, or scan the QR using Expo Go.

Direct Android command:

```bash
npm run android
```

## Important
This is the V1 frontend foundation. Live GPS, production place APIs, authentication, reviews, admin, push notifications and backend services are intentionally not hard-coded into this frontend.

Remote demo photos use `picsum.photos`; replace them with licensed production images later in `src/data/places.js`.

## Structure

```text
App.jsx
index.js
src/
  components/
  data/
  navigation/
  screens/
  theme/
  utils/
```

No TypeScript, `.ts`, or `.tsx` files are used.
