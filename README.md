# React Native Projects Collection

A collection of React Native applications built with Expo, showcasing various features and functionalities including authentication, expense tracking, location services, games, push notifications, and more.

## 📱 Projects Overview

### 1. Authentication App

A complete authentication system with user registration and login functionality.

**Features:**

- User registration and login
- Secure authentication with API integration
- Form validation and error handling
- Context-based state management
- Loading states and user feedback

**Tech Stack:**

- React Native with Expo
- React Navigation
- Axios for API calls
- AsyncStorage for local data persistence
- Context API for state management

### 2. Expense Tracker

A personal finance management app to track income and expenses.

**Features:**

- Add, edit, and delete expenses
- Categorize expenses
- View recent and all expenses
- Expense summary and analytics
- Data persistence

**Tech Stack:**

- React Native with Expo
- React Navigation
- Context API for state management
- Custom UI components

### 3. Favourite Places

A location-based app for saving and managing favorite places with photos and maps.

**Features:**

- Take photos of places
- Get current location or pick from map
- Save places with location data
- View places on interactive map
- SQLite database for local storage

**Tech Stack:**

- React Native with Expo
- Google Maps API integration
- Camera and location services
- SQLite for local database
- Custom UI components

### 4. Guess Game

An interactive number guessing game with beautiful UI and animations.

**Features:**

- Random number generation
- Game logic and validation
- Score tracking
- Custom fonts and styling
- Responsive design

**Tech Stack:**

- React Native with Expo
- Custom fonts (OpenSans)
- Image assets and styling
- Game state management

### 5. Meal App

A recipe and meal planning application with categories and favorites.

**Features:**

- Browse meal categories
- View detailed recipes
- Mark meals as favorites
- Redux state management
- Rich meal information display

**Tech Stack:**

- React Native with Expo
- Redux for state management
- React Navigation
- Custom data models

### 6. Todo App

A simple and elegant task management application.

**Features:**

- Add and manage tasks
- Task completion tracking
- Clean and intuitive UI
- Local data persistence

**Tech Stack:**

- React Native with Expo
- Custom UI components
- State management

### 7. Push Notification App

A demonstration app showcasing local push notification functionality.

**Features:**

- Schedule local notifications
- Custom notification content and data
- Notification event handling
- Sound, badge, and banner configuration
- Simple trigger interface

**Tech Stack:**

- React Native with Expo
- expo-notifications library
- Local notification scheduling
- Event-driven notification handling

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Expo Go app on your mobile device (for testing)

### Installation

1. Clone the repository:

```bash
git clone <your-repository-url>
cd react-native-projects
```

2. Navigate to any project directory:

```bash
cd authentication  # or any other project
```

3. Install dependencies:

```bash
npm install
```

4. Set up environment variables (if required):

   - Copy `.env.example` to `.env` (where applicable)
   - Add your API keys and configuration

5. Start the development server:

```bash
npm start
# or
expo start
```

6. Scan the QR code with Expo Go app on your device

## 🔧 Configuration

### Environment Variables

Some projects require API keys and configuration:

- **Authentication App**: Requires Firebase or backend API configuration
- **Favourite Places**: Requires Google Maps API key

Create `.env` files in the respective project directories and add your keys:

```
API_KEY=your_api_key_here
GOOGLE_API_KEY=your_google_maps_api_key
```

## 📁 Project Structure

Each project follows a consistent structure:

```
project-name/
├── App.js                 # Main app component
├── app.json              # Expo configuration
├── package.json          # Dependencies and scripts
├── assets/               # Images, fonts, and other assets
├── components/           # Reusable UI components
├── screens/              # Screen components
├── constants/            # App constants and styles
├── store/               # State management (Context/Redux)
├── util/                # Utility functions
└── models/              # Data models (where applicable)
```

## 🛠️ Built With

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **Redux/Context API** - State management
- **Axios** - HTTP client
- **SQLite** - Local database (where applicable)
- **Google Maps API** - Location services
- **expo-notifications** - Push notification handling

## 📱 Screenshots

_Add screenshots of your apps here_

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React Native community for excellent documentation
- Expo team for the amazing development experience
- Contributors and open-source libraries used in these projects

## 📞 Contact

Your Name - your.email@example.com

Project Link: [https://github.com/yourusername/react-native-projects](https://github.com/yourusername/react-native-projects)

---

⭐ Star this repository if you found it helpful!
