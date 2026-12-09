🌤️ Atmos – Weather Application
Atmos is a responsive, multi-page weather application developed using React. It allows users to explore current weather conditions in different cities around the world through a simple and user-friendly interface.

The application retrieves live weather information using the Open-Meteo API and provides useful features such as temperature conversion, theme switching, and saved user preferences.
✨ Features
- Live Weather Updates: Automatically fetches current weather information for Kathmandu when the application loads.
- Multiple Cities: Allows users to check weather conditions in seven global cities: Kathmandu, London, New York, Tokyo, Sydney, Paris, and Dubai.
- Temperature Conversion: Switch between Celsius (°C) and Fahrenheit (°F).
- Dark and Light Themes: Allows users to choose between two appearance modes.
- Saved Preferences: Stores selected temperature units and theme preferences using browser Local Storage.
- Multiple Pages: Includes Home, About, and Contact pages.
- Responsive Design: Adapts to desktop, tablet, and mobile screens.
- Weather Details: Displays temperature, feels-like temperature, humidity, wind speed, sunrise, and sunset.
- Contact Form: Provides a form where users can enter their name, email address, and message.
🛠️ Technologies Used
- React: Builds the user interface using reusable components.
- JavaScript: Handles application logic and weather data.
- React Router DOM: Enables navigation between different application pages.
- CSS: Provides styling and responsive layouts.
- Lucide React: Provides icons throughout the application.
- Open-Meteo API: Retrieves geographical coordinates and current weather information.
- Local Storage: Saves user preferences in the browser.
- Vite: Provides the development environment and production build process.
🌍 Weather API
Atmos uses the free Open-Meteo API to retrieve geographical information and current weather conditions.

Two API services are used:
1. Geocoding API
The Geocoding API searches for a selected city and retrieves its geographical coordinates, including latitude and longitude.
2. Weather Forecast API
The Weather Forecast API uses the geographical coordinates to retrieve current weather information, including:
- Temperature
- Apparent temperature
- Relative humidity
- Wind speed
- Weather conditions
- Sunrise and sunset times
API Documentation:
- Open-Meteo Geocoding API
- Open-Meteo Weather Forecast API
No API key is required for the standard Open-Meteo API endpoints used in this project.

atmos-weather/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   │
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useWeather.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── services/
│   │   └── weatherService.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md


Installation and Setup
Follow these steps to run Atmos on your local computer.
Prerequisites
Make sure you have installed:
- Node.js
- npm (included with Node.js)
- Git
1. Clone the Repository
Open your terminal and run:
git clone https://github.com/Bipin-Gyawali/atmos-weather.git

2. Navigate to the Project Directory
cd atmos-weather

3. Install Dependencies
npm install

4. Start the Development Server
npm run dev

Open the local URL displayed in your terminal, usually:
Example: http://localhost:5173/

⚙️ Environment Variables
This project does not require environment variables or API keys because it uses the standard free Open-Meteo API endpoints.
📦 Production Build
To create an optimized production build, run:
npm run build

To preview the production build locally, run:
npm run preview

The generated production files are stored in the dist directory.
👨‍💻 Author
Bipin Gyawali

Project Name: Atmos – Weather Application

GitHub Repository: https://github.com/Bipin-Gyawali/atmos-weather