# 🌿 PlantCare — React Native + Expo App

PlantCare is a mobile plant care reminder app built with **React Native** and **Expo**. It helps users manage indoor plants, monitor hydration, view daily care tasks, track reminders, and keep simple plant care notes.

---

## ✅ Project Overview

This project is designed as a polished UI-based mobile app for plant care management. It uses mock plant data, so the app can be run and demonstrated without a backend. The structure is ready for future integration with Firebase, Supabase, MongoDB, or any REST API.

---

## ✨ Main Features

- **My Garden Dashboard** — plant overview, weather card, daily task list, hydration summary, and urgent alerts
- **Search and Filters** — search plants by name, nickname, location, or species; filter by All, Need Water, Healthy, and Easy Care
- **Interactive Daily Tasks** — mark tasks as completed from the Garden screen
- **Plant Detail Screen** — hydration level, care insight card, care schedule, history, notes, and quick care actions
- **Reminder Management** — weekly calendar, task filters, completion buttons, notification toggle, and reminder summary cards
- **Add Plant Screen** — live preview, emoji picker, plant info form, location, sunlight, care level, and watering frequency options
- **Profile Screen** — care statistics, achievement progress, quick actions, and settings toggles
- **Modern Theme System** — premium green/teal palette, rounded cards, gradients, icons, shadows, and reusable design constants

---

## 🎨 UI/UX Updates Added

The uploaded project was improved with the following updates:

- New clean botanical color palette: deep teal, mint, cream, sunlight orange, and urgent red
- Dashboard summary cards for plants, tasks, urgent items, and average hydration
- Search bar and filter chips on the Garden screen
- Better plant cards with status badges, difficulty tags, size tags, and stronger urgent styling
- Improved reminder screen with task filters and local completion states
- Add Plant screen now includes live preview, sunlight options, care level options, and a note about demo mode
- Plant Detail screen now supports local hydration update when pressing **Watered**
- Profile screen now has dynamic stats, achievement progress, quick actions, and interactive switches
- Added missing Expo assets folder with app icon, adaptive icon, splash image, and notification icon
- Removed accidental invalid extra folder from the ZIP structure

---

## 📱 Screens

| Screen | Description |
|--------|-------------|
| Garden | Dashboard, weather strip, search, filters, task list, urgent alert, plant cards, care tip |
| Plant Detail | Hero section, hydration update, care insight, stats, tabs, history, notes, action buttons |
| Reminders | Calendar strip, reminder filters, notification toggle, task groups, completion state |
| Add Plant | Live preview, emoji picker, plant info form, location, sunlight, difficulty, watering frequency |
| Profile | User stats, achievement progress, quick actions, settings list |

---

## 🚀 How to Run

### Prerequisites

- Node.js 18+
- Expo Go app on Android or iOS

### Installation

```bash
npm install
npx expo start
```

Then scan the QR code using **Expo Go**.

### Optional Commands

```bash
npm run android
npm run ios
npm run web
```

---

## 🗂 Project Structure

```text
PlantCareApp/
├── App.js
├── app.json
├── babel.config.js
├── package.json
├── assets/
│   ├── icon.png
│   ├── adaptive-icon.png
│   ├── splash.png
│   └── notification-icon.png
└── src/
    ├── components/
    │   ├── HydrationBar.js
    │   ├── PlantCard.js
    │   └── TipCard.js
    ├── data/
    │   └── plants.js
    ├── navigation/
    │   └── RootNavigator.js
    ├── screens/
    │   ├── AddPlantScreen.js
    │   ├── GardenScreen.js
    │   ├── PlantDetailScreen.js
    │   ├── ProfileScreen.js
    │   └── RemindersScreen.js
    └── utils/
        └── theme.js
```

---

## 🧩 Technologies Used

- React Native
- Expo
- React Navigation
- Expo Linear Gradient
- Expo Vector Icons
- Expo Notifications
- React Native Gesture Handler
- React Native Reanimated

---

## 🔧 Future Improvements

- Save newly added plants using AsyncStorage or a backend
- Add real push notification scheduling with `expo-notifications`
- Add image upload for plant photos
- Connect real weather API based on user location
- Add dark mode theme switching across all screens
- Add authentication and cloud sync

---

## 🌱 Notes

The current app is a frontend/demo version using mock data from `src/data/plants.js`. The UI is now ready for a final-year project demo, internship portfolio, or further backend integration.
