# CODEBASE MAP — City Discovery (Raipur)

> Comprehensive architectural code audit and codebase map for `city-discovery-premium`.  
> Generated: 2026-09-26 | Auditor: Senior Software Architect  
> **Companion Document:** [CODEBASE_MEMORY.md](file:///home/errorlog/WebAksh/city-discovery/CODEBASE_MEMORY.md) (Persistent architectural memory, conventions, and domain playbook).

---

## Table of Contents
- [1. Project Overview](#1-project-overview)
- [2. Folder Structure](#2-folder-structure)
- [3. Architecture Diagram](#3-architecture-diagram)
- [4. Feature Map](#4-feature-map)
- [5. Function Index](#5-function-index)
- [6. Event Map](#6-event-map)
- [7. API Routes](#7-api-routes)
- [8. Data Models](#8-data-models)
- [9. Integrations](#9-integrations)
- [10. Environment Variables](#10-environment-variables)
- [11. Data Flow Diagrams](#11-data-flow-diagrams)
- [12. "Where to Change What" Quick Guide](#12-where-to-change-what-quick-guide)
- [13. Audit Findings](#13-audit-findings)
  - [13.1 Dead / Unused Code](#131-dead--unused-code)
  - [13.2 Duplicate Logic](#132-duplicate-logic)
  - [13.3 Circular Dependencies](#133-circular-dependencies)
  - [13.4 Missing Error Handling](#134-missing-error-handling)
  - [13.5 Hardcoded Secrets or Config](#135-hardcoded-secrets-or-config)
  - [13.6 Risky or Complex Areas](#136-risky-or-complex-areas)
- [14. Unanalyzed Items & Limitations](#14-unanalyzed-items--limitations)

---

## 1. Project Overview

| Attribute | Details | Reference |
| :--- | :--- | :--- |
| **Project Name** | `city-discovery-premium` | [package.json:2](file:///home/errorlog/WebAksh/city-discovery/package.json#L2), [app.json:4](file:///home/errorlog/WebAksh/city-discovery/app.json#L4) |
| **Version** | `1.0.0` | [package.json:3](file:///home/errorlog/WebAksh/city-discovery/package.json#L3), [app.json:5](file:///home/errorlog/WebAksh/city-discovery/app.json#L5) |
| **Core Framework** | React Native `0.81.5` / React `19.1.0` | [package.json:26-27](file:///home/errorlog/WebAksh/city-discovery/package.json#L26-L27) |
| **Runtime & SDK** | Expo SDK `~54.0.20` (`expo-dev-client: ~6.0.21`) | [package.json:19-20](file:///home/errorlog/WebAksh/city-discovery/package.json#L19-L20) |
| **Target Platforms** | Android-first (`com.citydiscovery.raipur`), cross-platform capable | [app.json:8-13](file:///home/errorlog/WebAksh/city-discovery/app.json#L8-L13) |
| **Language Dialect** | JavaScript / JSX only (No TypeScript `.ts`/`.tsx`) | [README.md:3,55](file:///home/errorlog/WebAksh/city-discovery/README.md#L3) |
| **Navigation Stack** | React Navigation v7 (`@react-navigation/native`, `native-stack`, `bottom-tabs`) | [package.json:16-18](file:///home/errorlog/WebAksh/city-discovery/package.json#L16-L18) |
| **Storage Engine** | `@react-native-async-storage/async-storage` (`2.2.0`) | [package.json:15](file:///home/errorlog/WebAksh/city-discovery/package.json#L15) |
| **Icons & Typography** | `lucide-react-native`, `@expo-google-fonts/dm-sans`, `@expo-google-fonts/playfair-display` | [package.json:13-14,25](file:///home/errorlog/WebAksh/city-discovery/package.json#L13-L25) |
| **Purpose** | Offline-first, premium mobile guide for discovering curated places, food, nature, and culture in Raipur. | [README.md:1-18](file:///home/errorlog/WebAksh/city-discovery/README.md#L1-L18) |

### How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start Expo Metro bundler
npx expo start

# 3. Launch on Android (emulator or connected device)
npm run android
# or press 'a' in the interactive Expo CLI terminal
```

---

## 2. Folder Structure

```text
city-discovery/
├── App.jsx                           # Application root: font gating, safe-area wrapper & navigator entry
├── app.json                          # Expo project manifest & Android application ID configuration
├── eas.json                          # EAS build profiles (development, preview, production APKs)
├── index.js                          # Metro runtime bootstrap via registerRootComponent
├── package.json                      # Project dependencies, scripts, and package metadata
├── README.md                         # Architectural guide and operational commands
└── src/
    ├── components/                   # Reusable visual presentation elements
    │   ├── CategoryPill.jsx          # Circular icon pill for category filtering
    │   ├── EmptyState.jsx            # Fallback illustration for zero-result states
    │   ├── PlaceCard.jsx             # Card previewing place image, rating, badge & save action
    │   └── SectionHeader.jsx         # Section title block with optional eyebrow & CTA link
    ├── data/                         # Static mock datasets
    │   ├── categories.js             # List of city categories with Lucide icon keys and theme colors
    │   └── places.js                 # Raipur discovery places dataset & lookup helper
    ├── navigation/                   # Screen routing & navigational hierarchy
    │   └── AppNavigator.jsx          # Root NativeStackNavigator and MainTabs BottomTabNavigator
    ├── screens/                      # Primary view components
    │   ├── ExploreScreen.jsx         # Category-filtered place list view
    │   ├── HomeScreen.jsx            # Curated dashboard, trending horizontal carousel & quick searches
    │   ├── OnboardingScreen.jsx      # High-impact splash/welcome screen with navigation CTA
    │   ├── PlaceDetailsScreen.jsx    # Full place detail page, review stats, tips & Google Maps trigger
    │   ├── ProfileScreen.jsx         # User profile summary and settings placeholder items
    │   ├── SavedScreen.jsx           # Bookmarked places view backed by AsyncStorage
    │   └── SearchScreen.jsx          # Real-time search query filter with preset keyword chips
    ├── theme/                        # Design system tokens
    │   └── theme.js                  # Color palette, elevation shadows, and border radii
    └── utils/                        # Local data and device utilities
        └── storage.js                # AsyncStorage getter and toggler for bookmarked places
```

---

## 3. Architecture Diagram

```mermaid
graph TD
    subgraph Bootstrap ["Bootstrap & Entry Layer"]
        INDEX["index.js:3<br/>registerRootComponent"] --> APP["App.jsx:19<br/>App()"]
        APP --> FONTS["useFonts<br/>(DM Sans & Playfair)"]
        APP --> NAV["src/navigation/AppNavigator.jsx:34<br/>AppNavigator()"]
    end

    subgraph NavigationLayer ["Navigation Layer (React Navigation v7)"]
        NAV --> STACK["NativeStackNavigator"]
        STACK -->|Screen: 'Onboarding'| ONBOARDING["OnboardingScreen.jsx"]
        STACK -->|Screen: 'MainTabs'| TABS["Tabs()<br/>BottomTabNavigator"]
        STACK -->|Screen: 'PlaceDetails'| DETAILS["PlaceDetailsScreen.jsx"]

        TABS -->|Tab: 'Discover'| HOME["HomeScreen.jsx"]
        TABS -->|Tab: 'Explore'| EXPLORE["ExploreScreen.jsx"]
        TABS -->|Tab: 'Search'| SEARCH["SearchScreen.jsx"]
        TABS -->|Tab: 'Saved'| SAVED["SavedScreen.jsx"]
        TABS -->|Tab: 'Profile'| PROFILE["ProfileScreen.jsx"]
    end

    subgraph ComponentLayer ["Reusable Component Layer"]
        HOME --> SEC_HEAD["SectionHeader.jsx"]
        HOME --> CAT_PILL["CategoryPill.jsx"]
        HOME --> PLACE_CARD["PlaceCard.jsx"]
        EXPLORE --> PLACE_CARD
        SEARCH --> PLACE_CARD
        SEARCH --> EMPTY_STATE["EmptyState.jsx"]
        SAVED --> PLACE_CARD
        SAVED --> EMPTY_STATE
    end

    subgraph DataAndThemeLayer ["Data, Theme & Storage Layer"]
        THEME["src/theme/theme.js<br/>COLORS, SHADOW, RADIUS"] -.-> APP
        THEME -.-> ComponentLayer
        THEME -.-> NavigationLayer

        DATA_PLACES["src/data/places.js<br/>places, getPlace()"] --> HOME
        DATA_PLACES --> EXPLORE
        DATA_PLACES --> SEARCH
        DATA_PLACES --> SAVED
        DATA_PLACES --> DETAILS

        DATA_CATS["src/data/categories.js<br/>categories"] --> HOME
        DATA_CATS --> EXPLORE
        DATA_CATS --> CAT_PILL

        STORAGE["src/utils/storage.js<br/>getFavorites(), toggleFavorite()"] --> PLACE_CARD
        STORAGE --> DETAILS
        STORAGE --> SAVED
        STORAGE --> ASYNC_STORE[("@react-native-async-storage")]
    end

    subgraph ExternalIntegrations ["External Integrations"]
        DETAILS -->|Linking.openURL| GMAPS["Google Maps Search Intent"]
        DATA_PLACES -->|URL references| PICSUM["Picsum Photos CDN"]
        APP -->|Expo font loader| GFONTS["Google Fonts CDN"]
    end
```

---

## 4. Feature Map

| Feature | Description | Key Files Involved | Primary Functions / Components |
| :--- | :--- | :--- | :--- |
| **Onboarding & Welcome** | Fullscreen visual greeting introducing Raipur discovery with direct CTA to main application. | [src/screens/OnboardingScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx) | `OnboardingScreen` ([OnboardingScreen.jsx:7](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx#L7)) |
| **Discover / Home Dashboard** | Core dashboard displaying location header, hero banner, category pills, trending horizontal carousel, evening discovery banner, and local picks. | [src/screens/HomeScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx)<br/>[src/components/CategoryPill.jsx](file:///home/errorlog/WebAksh/city-discovery/src/components/CategoryPill.jsx)<br/>[src/components/SectionHeader.jsx](file:///home/errorlog/WebAksh/city-discovery/src/components/SectionHeader.jsx)<br/>[src/components/PlaceCard.jsx](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx) | `HomeScreen` ([HomeScreen.jsx:11](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L11))<br/>`CategoryPill` ([CategoryPill.jsx:7](file:///home/errorlog/WebAksh/city-discovery/src/components/CategoryPill.jsx#L7))<br/>`PlaceCard` ([PlaceCard.jsx:7](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx#L7)) |
| **Category Exploration** | Category chip filter enabling users to filter city listings by Nature, Food, Spiritual, Fun, Heritage, Shopping, and Family. | [src/screens/ExploreScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/ExploreScreen.jsx)<br/>[src/data/categories.js](file:///home/errorlog/WebAksh/city-discovery/src/data/categories.js)<br/>[src/components/PlaceCard.jsx](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx) | `ExploreScreen` ([ExploreScreen.jsx:9](file:///home/errorlog/WebAksh/city-discovery/src/screens/ExploreScreen.jsx#L9)) |
| **Real-Time City Search** | Instant text-based filter across place title, subtitle, area, and tags, with quick-select keyword suggestions. | [src/screens/SearchScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx)<br/>[src/components/EmptyState.jsx](file:///home/errorlog/WebAksh/city-discovery/src/components/EmptyState.jsx)<br/>[src/components/PlaceCard.jsx](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx) | `SearchScreen` ([SearchScreen.jsx:9](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L9))<br/>`EmptyState` ([EmptyState.jsx:5](file:///home/errorlog/WebAksh/city-discovery/src/components/EmptyState.jsx#L5)) |
| **Place Details & Directions** | Comprehensive place presentation showing ratings, opening hours, cost level, tags, editorial tips, favorite toggle, and Google Maps handoff. | [src/screens/PlaceDetailsScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx)<br/>[src/data/places.js](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js)<br/>[src/utils/storage.js](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js) | `PlaceDetailsScreen` ([PlaceDetailsScreen.jsx:8](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L8))<br/>`getPlace` ([places.js:160](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L160))<br/>`directions` ([PlaceDetailsScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12)) |
| **Saved / Favorites Collection** | Local persistence layer allowing users to bookmark places and retrieve saved spots even across app restarts. | [src/screens/SavedScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/SavedScreen.jsx)<br/>[src/utils/storage.js](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js)<br/>[src/components/EmptyState.jsx](file:///home/errorlog/WebAksh/city-discovery/src/components/EmptyState.jsx) | `SavedScreen` ([SavedScreen.jsx:10](file:///home/errorlog/WebAksh/city-discovery/src/screens/SavedScreen.jsx#L10))<br/>`getFavorites` ([storage.js:4](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L4))<br/>`toggleFavorite` ([storage.js:13](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L13)) |
| **User Profile & Settings** | Static profile screen presenting current guest persona, city badge, and operational preference menu entries. | [src/screens/ProfileScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/ProfileScreen.jsx) | `ProfileScreen` ([ProfileScreen.jsx:6](file:///home/errorlog/WebAksh/city-discovery/src/screens/ProfileScreen.jsx#L6)) |

---

## 5. Function Index

| Name | File:Line | Params | Returns | Calls | Called By |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `App` | [App.jsx:19](file:///home/errorlog/WebAksh/city-discovery/App.jsx#L19) | none | `JSX.Element` | `useDMSans`, `usePlayfair`, `SafeAreaProvider`, `StatusBar`, `AppNavigator`, `ActivityIndicator`, `View` | Expo runtime via `registerRootComponent` in [index.js:3](file:///home/errorlog/WebAksh/city-discovery/index.js#L3) |
| `photo` | [src/data/places.js:1](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L1) | `seed: string` | `string` | none | Array initializer in [src/data/places.js:16,17,38,39,60,61,82,83,104,105,126,127,148,149](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L16) |
| `getPlace` | [src/data/places.js:160](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L160) | `id: string` | `Place \| undefined` | `Array.prototype.find` | [PlaceDetailsScreen.jsx:9](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L9) |
| `getFavorites` | [src/utils/storage.js:4](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L4) | none | `Promise<string[]>` | `AsyncStorage.getItem`, `JSON.parse` | `toggleFavorite` ([storage.js:14](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L14)), `PlaceCard` ([PlaceCard.jsx:9](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx#L9)), `SavedScreen` ([SavedScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/SavedScreen.jsx#L12)), `PlaceDetailsScreen` ([PlaceDetailsScreen.jsx:10](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L10)) |
| `toggleFavorite` | [src/utils/storage.js:13](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L13) | `id: string` | `Promise<string[]>` | `getFavorites`, `AsyncStorage.setItem`, `JSON.stringify` | `PlaceCard.save` ([PlaceCard.jsx:10](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx#L10)), `PlaceDetailsScreen.save` ([PlaceDetailsScreen.jsx:11](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L11)) |
| `CategoryPill` | [src/components/CategoryPill.jsx:7](file:///home/errorlog/WebAksh/city-discovery/src/components/CategoryPill.jsx#L7) | `{ item: Category, onPress: Function }` | `JSX.Element` | `TouchableOpacity`, `View`, `Text` | `HomeScreen` ([HomeScreen.jsx:27](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L27)) |
| `EmptyState` | [src/components/EmptyState.jsx:5](file:///home/errorlog/WebAksh/city-discovery/src/components/EmptyState.jsx#L5) | `{ title?: string, text?: string }` | `JSX.Element` | `View`, `Compass`, `Text` | `SearchScreen` ([SearchScreen.jsx:15](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L15)), `SavedScreen` ([SavedScreen.jsx:16](file:///home/errorlog/WebAksh/city-discovery/src/screens/SavedScreen.jsx#L16)) |
| `PlaceCard` | [src/components/PlaceCard.jsx:7](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx#L7) | `{ place: Place, navigation: Object, wide?: boolean }` | `JSX.Element` | `useState`, `useEffect`, `getFavorites`, `save`, `navigation.navigate` | `HomeScreen` ([HomeScreen.jsx:31,38](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L31)), `ExploreScreen` ([ExploreScreen.jsx:20](file:///home/errorlog/WebAksh/city-discovery/src/screens/ExploreScreen.jsx#L20)), `SearchScreen` ([SearchScreen.jsx:15](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L15)), `SavedScreen` ([SavedScreen.jsx:16](file:///home/errorlog/WebAksh/city-discovery/src/screens/SavedScreen.jsx#L16)) |
| `save` *(PlaceCard)* | [src/components/PlaceCard.jsx:10](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx#L10) | none | `Promise<void>` | `toggleFavorite`, `setSaved` | Card Heart `onPress` ([PlaceCard.jsx:16](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx#L16)) |
| `SectionHeader` | [src/components/SectionHeader.jsx:5](file:///home/errorlog/WebAksh/city-discovery/src/components/SectionHeader.jsx#L5) | `{ title: string, eyebrow?: string, action?: string, onPress?: Function }` | `JSX.Element` | `View`, `Text`, `TouchableOpacity` | `HomeScreen` ([HomeScreen.jsx:29,37](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L29)) |
| `Tabs` | [src/navigation/AppNavigator.jsx:17](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L17) | none | `JSX.Element` | `Tab.Navigator`, `Tab.Screen`, tab icon resolver | `AppNavigator` stack screen `MainTabs` ([AppNavigator.jsx:37](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L37)) |
| `tabBarIcon` *(Resolver)* | [src/navigation/AppNavigator.jsx:24](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L24) | `{ color: string, size: number }` | `JSX.Element` | `Compass`, `Search`, `Heart`, `UserRound` | React Navigation BottomTabs options ([AppNavigator.jsx:18-25](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L18-L25)) |
| `AppNavigator` | [src/navigation/AppNavigator.jsx:34](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L34) | none | `JSX.Element` | `NavigationContainer`, `Stack.Navigator`, `Stack.Screen`, `Tabs` | `App` ([App.jsx:23](file:///home/errorlog/WebAksh/city-discovery/App.jsx#L23)) |
| `OnboardingScreen` | [src/screens/OnboardingScreen.jsx:7](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx#L7) | `{ navigation: Object }` | `JSX.Element` | `navigation.replace`, `ImageBackground`, `LinearGradient` | Stack Screen `Onboarding` ([AppNavigator.jsx:36](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L36)) |
| `HomeScreen` | [src/screens/HomeScreen.jsx:11](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L11) | `{ navigation: Object }` | `JSX.Element` | `ScrollView`, `CategoryPill`, `PlaceCard`, `SectionHeader`, `navigation.navigate` | Tab Screen `Discover` ([AppNavigator.jsx:26](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L26)) |
| `ExploreScreen` | [src/screens/ExploreScreen.jsx:9](file:///home/errorlog/WebAksh/city-discovery/src/screens/ExploreScreen.jsx#L9) | `{ navigation: Object, route: Object }` | `JSX.Element` | `useState`, `useEffect`, `ScrollView`, `PlaceCard`, `setCategory` | Tab Screen `Explore` ([AppNavigator.jsx:27](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L27)) |
| `SearchScreen` | [src/screens/SearchScreen.jsx:9](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L9) | `{ navigation: Object }` | `JSX.Element` | `useState`, `useMemo`, `TextInput`, `PlaceCard`, `EmptyState`, `setQ` | Tab Screen `Search` ([AppNavigator.jsx:28](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L28)) |
| `SavedScreen` | [src/screens/SavedScreen.jsx:10](file:///home/errorlog/WebAksh/city-discovery/src/screens/SavedScreen.jsx#L10) | `{ navigation: Object }` | `JSX.Element` | `useState`, `useFocusEffect`, `useCallback`, `getFavorites`, `PlaceCard`, `EmptyState` | Tab Screen `Saved` ([AppNavigator.jsx:29](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L29)) |
| `ProfileScreen` | [src/screens/ProfileScreen.jsx:6](file:///home/errorlog/WebAksh/city-discovery/src/screens/ProfileScreen.jsx#L6) | `{}` | `JSX.Element` | `ScrollView`, `Text`, `View`, `TouchableOpacity`, `UserRound`, `ChevronRight` | Tab Screen `Profile` ([AppNavigator.jsx:30](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L30)) |
| `PlaceDetailsScreen` | [src/screens/PlaceDetailsScreen.jsx:8](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L8) | `{ navigation: Object, route: Object }` | `JSX.Element` | `getPlace`, `useState`, `useEffect`, `getFavorites`, `save`, `directions`, `navigation.goBack` | Stack Screen `PlaceDetails` ([AppNavigator.jsx:38](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L38)) |
| `save` *(PlaceDetails)* | [src/screens/PlaceDetailsScreen.jsx:11](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L11) | none | `Promise<void>` | `toggleFavorite`, `setSaved` | Header Heart `onPress` ([PlaceDetailsScreen.jsx:16](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L16)), Secondary button `onPress` ([PlaceDetailsScreen.jsx:29](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L29)) |
| `directions` | [src/screens/PlaceDetailsScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12) | none | `Promise<any>` | `Linking.openURL`, `encodeURIComponent` | Primary action button `onPress` ([PlaceDetailsScreen.jsx:29](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L29)) |

---

## 6. Event Map

| Event Trigger | Emitter (File:Line) | Listener / Handler | Purpose |
| :--- | :--- | :--- | :--- |
| **`onPress`** | [OnboardingScreen.jsx:15](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx#L15) | `() => navigation.replace("MainTabs")` | Replaces the onboarding screen with the main tab navigator. |
| **`onPress`** | [HomeScreen.jsx:23](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L23) | `() => navigation.navigate("Search")` | Navigates user directly to the search tab from the dashboard search bar. |
| **`onPress`** | [CategoryPill.jsx:9](file:///home/errorlog/WebAksh/city-discovery/src/components/CategoryPill.jsx#L9) via [HomeScreen.jsx:27](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L27) | `() => navigation.navigate("Explore", { category: c.id })` | Navigates to Explore tab pre-filtered by the clicked category ID. |
| **`onPress`** | [SectionHeader.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/components/SectionHeader.jsx#L12) via [HomeScreen.jsx:29](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L29) | `() => navigation.navigate("Explore")` | Handles "See all" action to view all listings in the Explore screen. |
| **`onPress`** | [HomeScreen.jsx:35](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L35) | `() => navigation.navigate("Explore")` | Banner CTA arrow button navigating to Explore view. |
| **`onPress`** | [PlaceCard.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx#L12) | `() => navigation.navigate("PlaceDetails", { id: place.id })` | Opens full place details screen for the tapped card. |
| **`onPress`** | [PlaceCard.jsx:16](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx#L16) | `(e) => { e.stopPropagation?.(); save(); }` | Toggles favorite status in local storage without triggering card navigation. |
| **`onPress`** | [ExploreScreen.jsx:16](file:///home/errorlog/WebAksh/city-discovery/src/screens/ExploreScreen.jsx#L16) | `() => setCategory("all")` | Resets category filter to display all places. |
| **`onPress`** | [ExploreScreen.jsx:17](file:///home/errorlog/WebAksh/city-discovery/src/screens/ExploreScreen.jsx#L17) | `() => setCategory(c.id)` | Filters displayed places by specific category identifier. |
| **`onChangeText`** | [SearchScreen.jsx:14](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L14) | `setQ` | Updates search query state string `q`. |
| **`onPress`** | [SearchScreen.jsx:14](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L14) | `() => setQ("")` | Clears search input text and resets search state. |
| **`onPress`** | [SearchScreen.jsx:15](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L15) | `() => setQ(x)` | Sets search query to the clicked suggestion keyword chip. |
| **`useFocusEffect`** | [SavedScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/SavedScreen.jsx#L12) | `useCallback(() => { getFavorites().then(setIds); }, [])` | Refreshes stored favorite IDs whenever the Saved screen receives navigation focus. |
| **`onPress`** | [PlaceDetailsScreen.jsx:15](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L15) | `() => navigation.goBack()` | Dismisses place details view and returns to previous navigation screen. |
| **`onPress`** | [PlaceDetailsScreen.jsx:16](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L16) | `save()` | Toggles bookmark status for active place via top-right heart icon. |
| **`onPress`** | [PlaceDetailsScreen.jsx:29](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L29) | `directions()` | Dispatches deep-link intent to Google Maps search query URL. |
| **`onPress`** | [PlaceDetailsScreen.jsx:29](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L29) | `save()` | Toggles bookmark status for active place via bottom action bar button. |

---

## 7. API Routes

### Application Backend Routes
> **None.** The application operates 100% client-side without an active backend web service or API server.

### External Deep-Link / Intent Integrations

| Protocol / Method | Endpoint / Target URL | Handler | Auth Needed? | File:Line |
| :--- | :--- | :--- | :--- | :--- |
| **GET (Browser/App Intent)** | `https://www.google.com/maps/search/?api=1&query={query}` | `Linking.openURL(...)` | No | [PlaceDetailsScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12) |
| **GET (Asset CDN)** | `https://picsum.photos/seed/{seed}/1000/760` | Remote Image Loader (`<Image />`) | No | [src/data/places.js:1](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L1) |
| **GET (Asset CDN)** | `https://picsum.photos/seed/raipur-premium-city/1200/1800` | Remote Background Loader (`<ImageBackground />`) | No | [OnboardingScreen.jsx:8](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx#L8) |

---

## 8. Data Models

### Entity Relationship Diagram

```mermaid
erDiagram
    CATEGORY ||--o{ PLACE : classifies
    PLACE ||--o{ FAVORITE_ENTRY : bookmarked_as

    CATEGORY {
        string id PK "Unique category slug (e.g. food, spiritual)"
        string label "Human readable title"
        string icon "Lucide icon component name"
        string color "Hex tint color for pill background"
    }

    PLACE {
        string id PK "Unique slug (e.g. marine-drive)"
        string name "Primary title"
        string subtitle "Contextual secondary line"
        string category FK "Matches Category.id"
        float rating "Average visitor rating (e.g. 4.6)"
        int reviews "Total review count"
        string distance "Relative distance formatted"
        string area "Neighborhood/locality name"
        boolean open "Current operational status flag"
        string hours "Operational schedule string"
        string price "Currency indicator (Free, ₹, ₹₹, ₹₹₹)"
        string image "Primary banner image URL"
        string_array gallery "Secondary images array"
        string_array tags "Searchable descriptor keywords"
        string badge "Editorial ribbon text (e.g. TRENDING)"
        string description "Full paragraph summary"
        string why "Curator recommendation rationale"
        string_array goodFor "Target demographic/vibe chips"
        string_array tips "Numbered insider tips"
        float lat "Latitude coordinate"
        float lng "Longitude coordinate"
    }

    FAVORITE_ENTRY {
        string placeId PK "Matches Place.id stored in @city_discovery_favorites"
    }
```

### Data Schema Definitions

| Model | Attribute | Type | Nullable | Example / Values | Defined At |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Category** | `id` | `string` | No | `"food"`, `"spiritual"`, `"nature"` | [src/data/categories.js:2](file:///home/errorlog/WebAksh/city-discovery/src/data/categories.js#L2) |
| | `label` | `string` | No | `"Food"`, `"Spiritual"`, `"Nature"` | [src/data/categories.js:2](file:///home/errorlog/WebAksh/city-discovery/src/data/categories.js#L2) |
| | `icon` | `string` | No | `"Utensils"`, `"Landmark"`, `"Trees"` | [src/data/categories.js:2](file:///home/errorlog/WebAksh/city-discovery/src/data/categories.js#L2) |
| | `color` | `string` | No | `"#E8D5CA"`, `"#E6DDC9"` | [src/data/categories.js:2](file:///home/errorlog/WebAksh/city-discovery/src/data/categories.js#L2) |
| **Place** | `id` | `string` | No | `"marine-drive"`, `"gadh-kalewa"` | [src/data/places.js:5](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L5) |
| | `name` | `string` | No | `"Telibandha Lake"` | [src/data/places.js:6](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L6) |
| | `subtitle` | `string` | No | `"Marine Drive"` | [src/data/places.js:7](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L7) |
| | `category` | `string` | No | `"nature"` | [src/data/places.js:8](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L8) |
| | `rating` | `number` | No | `4.6` | [src/data/places.js:9](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L9) |
| | `reviews` | `number` | No | `3300` | [src/data/places.js:10](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L10) |
| | `distance` | `string` | No | `"4.2 km"` | [src/data/places.js:11](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L11) |
| | `area` | `string` | No | `"Telibandha"` | [src/data/places.js:12](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L12) |
| | `open` | `boolean` | No | `true` | [src/data/places.js:13](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L13) |
| | `hours` | `string` | No | `"Open 24 hours"` | [src/data/places.js:14](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L14) |
| | `price` | `string` | No | `"Free"`, `"₹"`, `"₹₹"`, `"₹₹₹"` | [src/data/places.js:15](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L15) |
| | `image` | `string` | No | URL to image | [src/data/places.js:16](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L16) |
| | `gallery` | `string[]` | No | Array of URLs *(⚠️ Unused in UI)* | [src/data/places.js:17](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L17) |
| | `tags` | `string[]` | No | `["Sunset", "Street Food"]` | [src/data/places.js:18](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L18) |
| | `badge` | `string` | Yes | `"TRENDING"`, `"ICONIC"` | [src/data/places.js:19](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L19) |
| | `description`| `string` | No | Long-form summary paragraph | [src/data/places.js:20](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L20) |
| | `why` | `string` | No | Editorial rationale | [src/data/places.js:21](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L21) |
| | `goodFor` | `string[]` | No | `["Couples", "Friends"]` | [src/data/places.js:22](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L22) |
| | `tips` | `string[]` | No | `["Best around sunset"]` | [src/data/places.js:23](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L23) |
| | `lat` | `number` | No | `21.2380` *(⚠️ Unused in UI)* | [src/data/places.js:24](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L24) |
| | `lng` | `number` | No | `81.6500` *(⚠️ Unused in UI)* | [src/data/places.js:24](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L24) |
| **FavoriteStore** | `@city_discovery_favorites` | `string` (JSON) | No | Serialized `string[]` of place IDs | [src/utils/storage.js:2](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L2) |

---

## 9. Integrations

| Third-Party Service / SDK | Purpose | Consuming Files | ENV Keys Needed |
| :--- | :--- | :--- | :--- |
| **`@react-native-async-storage/async-storage`** | Local persistent on-device key-value storage for user favorites. | [src/utils/storage.js:1](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L1) | None |
| **Google Maps Navigation Handoff** | Dispatches standard `geo` query search to Google Maps application/browser via `Linking.openURL`. | [src/screens/PlaceDetailsScreen.jsx:2,12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12) | None |
| **Google Fonts via Expo** | Asynchronously loads `DMSans` (400, 500, 600, 700) and `PlayfairDisplay` (600 Italic). | [App.jsx:6-15](file:///home/errorlog/WebAksh/city-discovery/App.jsx#L6-L15) | None |
| **Picsum Photos CDN** | Public demo image placeholder CDN delivering photos for Raipur places and landing visuals. | [src/data/places.js:1](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L1)<br/>[src/screens/OnboardingScreen.jsx:8](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx#L8) | None |
| **Expo Application Services (EAS)** | Cloud build and deployment configuration profiles for Android APK artifacts. | [eas.json:1-28](file:///home/errorlog/WebAksh/city-discovery/eas.json#L1-L28)<br/>[app.json:20-22](file:///home/errorlog/WebAksh/city-discovery/app.json#L20-L22) | `projectId` configured in manifest |

---

## 10. Environment Variables

| Variable Name | Defined In | Consumed At | Purpose | Default / Fallback |
| :--- | :--- | :--- | :--- | :--- |
| *(None detected)* | N/A | N/A | No `process.env` or Expo env variables are accessed anywhere in the codebase. | N/A |
| `projectId` *(EAS Build ID)* | [app.json:21](file:///home/errorlog/WebAksh/city-discovery/app.json#L21) | EAS CLI | Links local Expo build commands to the EAS cloud project. | `"4b404e8c-dff4-4b3c-b769-01a04198a204"` |

---

## 11. Data Flow Diagrams

### Flow 1: Bookmark / Favorite Persistence

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Card as PlaceCard.jsx / PlaceDetailsScreen.jsx
    participant Storage as src/utils/storage.js
    participant AsyncStorage as @react-native-async-storage

    User->>Card: Taps Heart button (onPress)
    Card->>Storage: toggleFavorite(place.id)
    Storage->>Storage: getFavorites()
    Storage->>AsyncStorage: getItem("@city_discovery_favorites")
    AsyncStorage-->>Storage: raw JSON string or null
    Storage->>Storage: Parse array, append or filter ID
    Storage->>AsyncStorage: setItem("@city_discovery_favorites", JSON.stringify(next))
    Storage-->>Card: returns updated string[]
    Card->>Card: setSaved(next.includes(place.id))
    Card-->>User: Re-renders heart icon with filled terracotta tint
```

### Flow 2: Live Search Query Matching

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Screen as SearchScreen.jsx
    participant Memo as useMemo(results)
    participant Data as src/data/places.js

    User->>Screen: Enters text in TextInput ("sunset")
    Screen->>Screen: setQ("sunset")
    Screen->>Memo: Trigger memo recalculation on [q]
    Memo->>Data: Query static places array
    Note over Memo,Data: Checks p.name, p.subtitle, p.area, and p.tags
    Data-->>Memo: Matching subset array
    alt Matches Found
        Memo-->>Screen: Array of matching Place objects
        Screen-->>User: Renders PlaceCard components with wide layout
    else No Matches
        Memo-->>Screen: Empty array []
        Screen-->>User: Renders EmptyState ("No places found")
    end
```

### Flow 3: Google Maps Directions Launch

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Details as PlaceDetailsScreen.jsx
    participant Linking as React Native Linking
    participant OS as Mobile OS Intent Manager
    participant Maps as Google Maps App / Browser

    User->>Details: Clicks "Directions" button
    Details->>Details: directions()
    Details->>Details: encodeURIComponent(place.name + ", " + place.area + ", Raipur")
    Details->>Linking: openURL("https://www.google.com/maps/search/?api=1&query=...")
    Linking->>OS: Dispatch Android VIEW Intent
    OS->>Maps: Hand off URL coordinates / query
    Maps-->>User: Displays route navigation in Google Maps
```

---

## 12. "Where to Change What" Quick Guide

| Objective | Target File | Line(s) | Notes |
| :--- | :--- | :--- | :--- |
| **Add or update city places** | [src/data/places.js](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js) | [L3-L158](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L3-L158) | Add new object conforming to the `Place` schema. |
| **Add or rename categories** | [src/data/categories.js](file:///home/errorlog/WebAksh/city-discovery/src/data/categories.js) | [L1-L9](file:///home/errorlog/WebAksh/city-discovery/src/data/categories.js#L1-L9) | Ensure icon name matches a Lucide icon registered in [CategoryPill.jsx:5](file:///home/errorlog/WebAksh/city-discovery/src/components/CategoryPill.jsx#L5). |
| **Change palette colors & styling** | [src/theme/theme.js](file:///home/errorlog/WebAksh/city-discovery/src/theme/theme.js) | [L1-L16](file:///home/errorlog/WebAksh/city-discovery/src/theme/theme.js#L1-L16) | Modify `COLORS` tokens (e.g., `terracotta`, `cream`, `ink`). |
| **Change app typography** | [App.jsx](file:///home/errorlog/WebAksh/city-discovery/App.jsx) | [L6-L15](file:///home/errorlog/WebAksh/city-discovery/App.jsx#L6-L15) | Load new Google Fonts in `App.jsx` and update font family style rules. |
| **Modify navigation routes or tabs** | [src/navigation/AppNavigator.jsx](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx) | [L17-L39](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L17-L39) | Adjust `Tabs()` or `Stack.Navigator` configuration. |
| **Modify search match criteria** | [src/screens/SearchScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx) | [L11](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L11) | Adjust the string concatenation and lowercase filter logic. |
| **Replace onboarding copy/imagery** | [src/screens/OnboardingScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx) | [L8, L12-L14](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx#L8) | Replace background URL and title/subtitle text. |
| **Change Google Maps search query format** | [src/screens/PlaceDetailsScreen.jsx](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx) | [L12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12) | Change search string or use `lat,lng` coordinates instead. |
| **Change storage key or persistence** | [src/utils/storage.js](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js) | [L2](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L2) | Change `KEY = "@city_discovery_favorites"`. |
| **Change app package / Android bundle ID** | [app.json](file:///home/errorlog/WebAksh/city-discovery/app.json) | [L4, L9](file:///home/errorlog/WebAksh/city-discovery/app.json#L4) | Update `expo.slug` and `expo.android.package`. |

---

## 13. Audit Findings

### 13.1 Dead / Unused Code

1. **Unused Model Attributes (`gallery`, `lat`, `lng`):**
   - In [src/data/places.js:17,24](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L17), each place record defines an array `gallery` and coordinates `lat, lng`.
   - In [src/screens/PlaceDetailsScreen.jsx:14](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L14), only `place.image` is rendered; `place.gallery` is never displayed.
   - In [src/screens/PlaceDetailsScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12), directions are resolved via textual query string (`place.name + ", " + place.area + ", Raipur"`) rather than `lat` and `lng`.
2. **Unused Theme Tokens:**
   - In [src/theme/theme.js:15](file:///home/errorlog/WebAksh/city-discovery/src/theme/theme.js#L15), `COLORS.danger: "#A4473A"` is exported but never imported or referenced anywhere in the repository.
   - In [src/theme/theme.js:26](file:///home/errorlog/WebAksh/city-discovery/src/theme/theme.js#L26), `RADIUS.sm`, `RADIUS.md`, and `RADIUS.xl` are defined but never used; only `RADIUS.lg` is imported (in `PlaceCard.jsx:4`).
3. **Dead Interactive Elements Without `onPress` Handlers:**
   - [HomeScreen.jsx:15](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L15): `<TouchableOpacity style={s.location}>` has no `onPress` callback attached.
   - [HomeScreen.jsx:16](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L16): `<TouchableOpacity style={s.circle}>` (Notification Bell) has no `onPress` callback attached.
   - [ExploreScreen.jsx:14](file:///home/errorlog/WebAksh/city-discovery/src/screens/ExploreScreen.jsx#L14): `<TouchableOpacity style={s.filter}>` (Filter icon) has no `onPress` callback attached.
   - [ProfileScreen.jsx:10](file:///home/errorlog/WebAksh/city-discovery/src/screens/ProfileScreen.jsx#L10): Menu rows (`Saved places`, `My city`, `Notifications`, `Preferences`) render `<TouchableOpacity>` without `onPress` listeners.
4. **Duplicate Tab Icon:**
   - In [src/navigation/AppNavigator.jsx:24](file:///home/errorlog/WebAksh/city-discovery/src/navigation/AppNavigator.jsx#L24), the `Explore` tab icon maps to `Compass`, which is identical to the `Discover` tab icon.

### 13.2 Duplicate Logic

1. **Duplicate Favorite Toggling & State Synchronization:**
   - [PlaceCard.jsx:8-10](file:///home/errorlog/WebAksh/city-discovery/src/components/PlaceCard.jsx#L8-L10) and [PlaceDetailsScreen.jsx:9-11](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L9-L11) implement duplicate local state and `save()` handlers calling `toggleFavorite`.
   - **Critical side-effect:** Because there is no centralized state (Context / Zustand), toggling a favorite inside `PlaceDetailsScreen` will **not** update the heart icon on the originating `PlaceCard` in `HomeScreen` or `ExploreScreen` until that screen is unmounted and remounted.
2. **Duplicate Save Buttons in Same Screen:**
   - In [src/screens/PlaceDetailsScreen.jsx:16,29](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L16), both the top floating heart button and the bottom secondary button bind to the identical `save` handler.

### 13.3 Circular Dependencies

- **Result:** **0 circular dependencies detected.**  
  The module dependency graph forms a clean Directed Acyclic Graph (DAG):
  `index.js` -> `App.jsx` -> `AppNavigator.jsx` -> `screens/*` -> `components/*` -> `theme / data / utils`.

### 13.4 Missing Error Handling

1. **Unchecked External Intent in `directions()`:**
   - In [src/screens/PlaceDetailsScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12), `Linking.openURL(...)` is invoked without checking `await Linking.canOpenURL(...)` and lacks a `.catch(...)` block. If the intent handler is unavailable or fails, an unhandled Promise rejection occurs.
2. **Unchecked ID Lookup in `PlaceDetailsScreen`:**
   - In [src/screens/PlaceDetailsScreen.jsx:8-9](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L8-L9), `const place = getPlace(route.params.id);` does not check if `place` exists. If an invalid or missing `id` parameter is received, downstream code immediately dereferences `place.id`, `place.image`, and `place.goodFor.map()`, crashing with a `TypeError`.
3. **Unprotected Storage Mutation in `toggleFavorite()`:**
   - In [src/utils/storage.js:16](file:///home/errorlog/WebAksh/city-discovery/src/utils/storage.js#L16), `AsyncStorage.setItem(...)` is not wrapped in `try / catch`. If storage quota is exceeded or disk fails, the error propagates and crashes caller execution.
4. **Potential Null Dereference in `SearchScreen`:**
   - In [src/screens/SearchScreen.jsx:11](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L11), `p.tags.join(" ")` assumes every place object in `places` contains an initialized `tags` array. If any record omits `tags`, search throws an unhandled error.

### 13.5 Hardcoded Secrets or Config

1. **EAS Project ID Committed in Plaintext:**
   - In [app.json:21](file:///home/errorlog/WebAksh/city-discovery/app.json#L21), `projectId: "4b404e8c-dff4-4b3c-b769-01a04198a204"` is committed directly to source control.
2. **Hardcoded City Specificity ("Raipur"):**
   - The city name "Raipur" is hardcoded into strings across [HomeScreen.jsx:15,20,34](file:///home/errorlog/WebAksh/city-discovery/src/screens/HomeScreen.jsx#L15), [ExploreScreen.jsx:14](file:///home/errorlog/WebAksh/city-discovery/src/screens/ExploreScreen.jsx#L14), [OnboardingScreen.jsx:12,16](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx#L12), [ProfileScreen.jsx:9](file:///home/errorlog/WebAksh/city-discovery/src/screens/ProfileScreen.jsx#L9), and the maps query in [PlaceDetailsScreen.jsx:12](file:///home/errorlog/WebAksh/city-discovery/src/screens/PlaceDetailsScreen.jsx#L12). Multi-city scaling will require parameterizing this.
3. **Third-Party CDN Dependency:**
   - Place image assets are hardcoded to `https://picsum.photos` ([src/data/places.js:1](file:///home/errorlog/WebAksh/city-discovery/src/data/places.js#L1), [OnboardingScreen.jsx:8](file:///home/errorlog/WebAksh/city-discovery/src/screens/OnboardingScreen.jsx#L8)). If the device is offline or the external service experiences throttling, image loading fails silently.

### 13.6 Risky or Complex Areas

1. **Search Viewport & Soft Keyboard Collision:**
   - In [src/screens/SearchScreen.jsx:12-16](file:///home/errorlog/WebAksh/city-discovery/src/screens/SearchScreen.jsx#L12-L16), `ScrollView` is used with `keyboardShouldPersistTaps="handled"`, but lacks a `KeyboardAvoidingView`. On smaller Android viewports, the soft keyboard may conceal search result cards.
2. **Offline Image Resilience:**
   - No offline caching or image fallback exists. If network connectivity drops while browsing, image views render empty placeholder backgrounds (`creamDark`) with no reload indicators.

---

## 14. Unanalyzed Items & Limitations

| Item / Directory | Reason Not Analyzed | Impact on Audit |
| :--- | :--- | :--- |
| `android/` | Explicitly ignored per audit guidelines (generated/prebuild native project output). | Low. App logic is contained in `src/` and JS runtime. |
| `node_modules/` | Explicitly ignored per audit guidelines (external vendor dependencies). | None. Audited via `package.json` specifications. |
| `.expo/` | Explicitly ignored per audit guidelines (Expo internal cache). | None. |
| Production Backend / API | Does not exist in codebase (V1 frontend foundation only, per [README.md:37](file:///home/errorlog/WebAksh/city-discovery/README.md#L37)). | Future integration points noted in Section 7 & 12. |
