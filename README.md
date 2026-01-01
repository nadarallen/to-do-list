# Offline-First Task Planner 📝

A minimalistic, high-performance To-Do list application built with **React Native (Expo)**. Designed for focus and efficiency, featuring an offline-first architecture, robust state management, and a clean, gesture-driven UI.

## 🚀 Features

-   **Offline-First Architecture**: built on `AsyncStorage` and `Context API`. Your data is always available locally and persists instantly.
-   **Smart Views**:
    -   **Day View**: Focus on today's tasks, sorted by priority and completion status.
    -   **Week View**: Get a high-level overview of your workload for the next 7 days.
    -   **Month View**: Plan ahead with a full calendar grid interface.
-   **Task Management**:
    -   Effectively utilize **Priorities** (High/Medium/Low) to organize your work.
    -   Set **Deadlines** with a native Date/Time picker.
    -   **Local Notifications**: Never miss a deadline with automated local reminders.
-   **Minimalistic UI**: A "Zero-Clutter" design philosophy using a custom Design System and `lucide-react-native` icons.
-   **Performance**: Optimized with `React.memo` and efficient list rendering for smooth scrolling even with hundreds of tasks.

## 🛠 Tech Stack

-   **Framework**: [React Native (Expo)](https://expo.dev)
-   **Language**: TypeScript
-   **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
-   **State Management**: React Context API + Hooks
-   **Persistence**: `@react-native-async-storage/async-storage`
-   **Styling**: Custom Theme System (StyleSheet)
-   **Dates**: `date-fns`

## 🏃‍♂️ Getting Started

### Prerequisites

-   Node.js (v18+)
-   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/todo-app.git
    cd todo-app
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the app:
    ```bash
    npm run android
    # or
    npm run ios
    ```

### 📱 Running on Device

This project uses **Expo Go**.
1.  Install **Expo Go** on your Android/iOS device.
2.  Scan the QR code shown in the terminal after running `npm start`.
3.  *Note: If you have connection issues, try tunneling:*
    ```bash
    npx expo start --tunnel --clear
    ```

## 📂 Project Structure

```
src/
├── components/   # Reusable UI components (TaskItem, EmptyState, etc.)
├── context/      # Global State (TaskContext)
├── services/     # External integrations (Storage, Notifications)
├── styles/       # Design Tokens (Colors, Typography)
├── types/        # TypeScript Interfaces
└── utils/        # Helper logic (Date sorting, Stats)

app/              # Expo Router Screens
├── (tabs)/       # Main App Tabs (Day, Week, Month)
└── _layout.tsx   # Root Provider Setup
```

## 🤝 Contributing

1.  Fork the repo
2.  Create your feature branch (`git checkout -b feature/amazing-feature`)
3.  Commit your changes (`git commit -m 'Add some amazing feature'`)
4.  Push to the branch (`git push origin feature/amazing-feature`)
5.  Open a Pull Request

---

Built with ❤️ using React Native.
