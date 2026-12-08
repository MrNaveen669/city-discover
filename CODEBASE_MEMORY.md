# CODEBASE MEMORY — City Discovery (Raipur)

> **Persistent Architectural Context & Memory Document**  
> **Role:** High-level project memory for developers and AI agents working on `city-discovery-premium`.  
> **Companion Document:** [CODEBASE_MAP.md](file:///home/errorlog/WebAksh/city-discovery/CODEBASE_MAP.md) (Detailed function index, call graphs, event maps, and audit findings).  
> **Last Updated:** 2026-09-26

---

## 1. Project DNA & Identity

- **App Name:** City Discovery (`city-discovery-premium`)
- **App ID / Package:** `com.citydiscovery.raipur` ([app.json:9](file:///home/errorlog/WebAksh/city-discovery/app.json#L9))
- **Primary Persona:** Guest Explorer (no authentication barrier to explore)
- **Target City:** Raipur, Chhattisgarh, India
- **Core Value Proposition:** A curated, distraction-free discovery app for Raipur featuring local food, spiritual sites, heritage spots, nature, and weekend outings.

---

## 2. Technical Stack & Strict Development Rules

| Tier | Technology | Version / Rule | Reference |
| :--- | :--- | :--- | :--- |
| **Language** | JavaScript (ES6+ / JSX) | **Strictly no TypeScript** (`.js` and `.jsx` only). No `.ts` or `.tsx` files. | [README.md:3,55](file:///home/errorlog/WebAksh/city-discovery/README.md#L3) |
| **Runtime / Core** | React / React Native | React `19.1.0` / React Native `0.81.5` | [package.json:26-27](file:///home/errorlog/WebAksh/city-discovery/package.json#L26-L27) |
| **Platform SDK** | Expo | Expo SDK `~54.0.20` (`expo-dev-client: ~6.0.21`) | [package.json:19-20](file:///home/errorlog/WebAksh/city-discovery/package.json#L19-L20) |
| **Navigation** | React Navigation v7 | Stack + Bottom Tabs (`@react-navigation/native-stack`, `@react-navigation/bottom-tabs`) | [package.json:16-18](file:///home/errorlog/WebAksh/city-discovery/package.json#L16-L18) |
| **Local Storage** | AsyncStorage | `@react-native-async-storage/async-storage` (`2.2.0`) | [package.json:15](file:///home/errorlog/WebAksh/city-discovery/package.json#L15) |
| **Styling** | Vanilla React Native StyleSheet | Centralized design tokens from `src/theme/theme.js`. No Tailwind / third-party CSS frameworks. | [src/theme/theme.js](file:///home/errorlog/WebAksh/city-discovery/src/theme/theme.js) |
| **Iconography** | Lucide React Native | `lucide-react-native` (`^1.46.0`) | [package.json:25](file:///home/errorlog/WebAksh/city-discovery/package.json#L25) |
| **Typography** | Expo Google Fonts | `DM Sans` (400, 500, 600, 700) + `Playfair Display` (600 Italic) | [App.jsx:6-15](file:///home/errorlog/WebAksh/city-discovery/App.jsx#L6-L15) |

---

## 3. Design System & Aesthetic Tokens

All UI components MUST adhere to the token system defined in [src/theme/theme.js](file:///home/errorlog/WebAksh/city-discovery/src/theme/theme.js):

### Color Palette (`COLORS`)
- `cream`: `#F5F0E8` (Primary screen background)
- `creamDark`: `#ECE4D8` (Image wrap / icon pill background)
- `surface`: `#FFFCF7` (Cards, inputs, sheets)
- `ink`: `#24231F` (Primary text, dark buttons, banner card background)
- `inkSoft`: `#4E4B44` (Secondary headings and captions)
- `muted`: `#858078` (Placeholder text, subtle metadata)
- `line`: `#E4DCCF` (Borders and dividers)
- `terracotta`: `#B85F42` (Brand primary accent, badges, active tabs, buttons)
- `terracottaSoft`: `#F0DDD4` (Chip backgrounds, empty state icon backing)
- `olive`: `#53634A` / `oliveSoft`: `#DFE6D9` (Status indicators, open/closed tags)
- `gold`: `#A4772D` (Star ratings)
- `white`: `#FFFFFF`

### Shadows & Radii
- `SHADOW`: `{ shadowColor: "#2B241C", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.08, shadowRadius: 18, elevation: 4 }`
- `RADIUS`: `{ sm: 12, md: 18, lg: 24, xl: 30 }`

---

## 4. Architectural Conventions & Module Roles

```text
src/
├── components/   # Pure presentation components. Accept props for navigation and handlers.
│                 # PlaceCard handles its own local bookmark toggle.
├── data/         # In-memory static datasets (categories.js, places.js) and lookup functions.
├── navigation/   # Declarative navigator configuration (AppNavigator.jsx).
├── screens/      # Screen containers responsible for layout, scroll views, and routing params.
├── theme/        # Central styling tokens (theme.js).
└── utils/        # AsyncStorage abstraction wrappers (storage.js).
```

### Module Boundary Principles
1. **Zero External Backend Coupling:** The frontend V1 currently has no REST/GraphQL API. All datasets reside in `src/data/`.
2. **Intent-Based External Links:** Deep-linking to Google Maps is performed through `Linking.openURL` in [PlaceDetailsScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12).
3. **Graceful Font Gating:** `App.jsx` suspends screen rendering and displays an `ActivityIndicator` on `COLORS.cream` until both `useDMSans` and `usePlayfair` resolve ([App.jsx:22](file:///home/errorlog/WebAksh/city-discovery/App.jsx#L22)).

---

## 5. Domain Models & Schemas

### 1. Place Model ([src/data/places.js:3-158](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L3-L158))
```javascript
{
  id: string,              // Unique identifier slug (e.g. "marine-drive")
  name: string,            // Main title ("Telibandha Lake")
  subtitle: string,        // Secondary subtitle ("Marine Drive")
  category: string,        // Category ID ("nature", "food", "spiritual", etc.)
  rating: number,          // 1.0 to 5.0 (e.g. 4.6)
  reviews: number,         // Review count integer (e.g. 3300)
  distance: string,        // Formatted distance string (e.g. "4.2 km")
  area: string,            // Locality / Neighborhood ("Telibandha")
  open: boolean,           // Operational status boolean
  hours: string,           // Opening schedule text ("Open 24 hours")
  price: string,           // Price tier string ("Free", "₹", "₹₹", "₹₹₹")
  image: string,           // Primary banner image URL
  gallery: string[],       // Array of additional image URLs (currently reserved for future gallery)
  tags: string[],          // Searchable keyword tags
  badge: string,           // Ribbon badge ("TRENDING", "LOCAL FAVOURITE", "ICONIC", etc.)
  description: string,     // Long editorial overview
  why: string,             // Short curator recommendation
  goodFor: string[],       // Target audiences / use-cases
  tips: string[],          // Numbered local tips
  lat: number, lng: number // Decimal GPS coordinates
}
```

### 2. Category Model ([src/data/categories.js:1-9](file:///home/errorlog/WebAksh/city-discovery/src/data/categories.js#L1-L9))
```javascript
{
  id: string,              // "food", "spiritual", "nature", "entertainment", "heritage", "shopping", "family"
  label: string,           // User-visible label
  icon: string,            // Lucide icon name ("Utensils", "Landmark", "Trees", etc.)
  color: string            // Hex background color for the circular pill
}
```

### 3. Local Storage Memory (`@city_discovery_favorites`)
- **Key:** `@city_discovery_favorites` ([src/utils/storage.js:2](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L2))
- **Stored Type:** Serialized JSON array of strings: `["marine-drive", "gadh-kalewa"]`
- **Mutations:** Managed exclusively via `getFavorites()` and `toggleFavorite(id)` in [src/utils/storage.js](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js).

---

## 6. Core User Journeys

1. **First-Launch / Welcome Flow:**
   `App.jsx` -> `AppNavigator.jsx` -> `OnboardingScreen.jsx` -> user taps "Explore Raipur" -> `navigation.replace("MainTabs")`.
2. **Dashboard Exploration Flow:**
   `HomeScreen.jsx` -> user selects category chip -> navigates to `ExploreScreen.jsx` with `{ category: c.id }` pre-filtered.
3. **Search & Discovery Flow:**
   User opens `SearchScreen.jsx` -> enters text or taps keyword chips -> `useMemo` filters `places` in real time -> taps `PlaceCard` -> `PlaceDetailsScreen.jsx`.
4. **Offline Bookmark Flow:**
   User taps Heart icon on any card or detail screen -> `toggleFavorite()` appends/removes ID in AsyncStorage -> `SavedScreen.jsx` reads updated list via `useFocusEffect` on tab focus.
5. **Physical Visit / Directions Handoff:**
   `PlaceDetailsScreen.jsx` -> user taps "Directions" -> dispatches Google Maps intent query via `Linking.openURL`.

---

## 7. Known Architectural Gotchas & Constraints

1. **State Desynchronization on Favorites:**
   `PlaceCard` and `PlaceDetailsScreen` each maintain private `[saved, setSaved]` state loaded on mount. Favoriting inside `PlaceDetailsScreen` does not immediately update the heart icon on a visible `PlaceCard` in `HomeScreen` until remount.  
   *Guideline:* When adding global state (e.g. Zustand or React Context), migrate `favorites` into a central store.
2. **Hardcoded City References:**
   The string "Raipur" is hardcoded in titles, subtitles, and the Google Maps search query ([PlaceDetailsScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12)).  
   *Guideline:* Multi-city expansion requires extracting the active city name and bounds into config.
3. **Unused Schema Fields:**
   `lat`, `lng`, and `gallery` exist in [src/data/places.js](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js) but are currently not rendered or passed to Google Maps.
4. **Third-Party CDN Images:**
   Images use `picsum.photos` seeds. Devices without active internet access will show empty `creamDark` containers.

---

## 8. Integration Playbook (Next Phases)

| Phase | Recommended Approach | Relevant Target Files |
| :--- | :--- | :--- |
| **Live Backend API** | Replace `src/data/places.js` with an API client (e.g. TanStack Query + fetch). | [src/data/places.js](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js), `screens/*` |
| **Global State** | Introduce React Context or Zustand for cross-screen favorites sync. | [src/utils/storage.js](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js), [src/components/PlaceCard.jsx](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx) |
| **GPS / Distance** | Integrate `expo-location` and calculate real Haversine distance using `lat, lng`. | [src/screens/HomeScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx), [src/data/places.js](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js) |
| **Authentication** | Add Supabase / Firebase / Auth0 wrapper to replace "Guest Explorer" persona. | [src/screens/ProfileScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/ProfileScreen.jsx) |
