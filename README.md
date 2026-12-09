Atmos – Weather Application
Atmos is a responsive, multi-page weather application developed using React. It allows users to check current weather conditions in different cities around the world. The application provides temperature, humidity, wind speed, sunrise, sunset, and other weather information through third-party weather APIs.
Features
- Live Weather Information: Automatically displays current weather for Kathmandu when the application starts.
- Multiple Cities: Allows users to select from seven global cities: Kathmandu, London, New York, Tokyo, Sydney, Paris, and Dubai.
- Temperature Conversion: Switch between Celsius and Fahrenheit.
- Dark and Light Themes: Change the application's appearance.
- Saved Preferences: Uses browser Local Storage to remember the selected temperature unit and theme.
- Multiple Pages: Includes Home, About, and Contact pages.
- Responsive Design: Supports desktop, tablet, and mobile devices.
- Weather Details: Displays temperature, feels-like temperature, humidity, wind speed, sunrise, and sunset.
Technologies Used
Technology	Purpose
React	Building the user interface using reusable components.
React Router DOM	Navigating between different pages without reloading the website.
JavaScript	Implementing application logic and handling weather data.
CSS	Styling the application and creating responsive layouts.
Lucide React	Providing icons throughout the application.
Open-Meteo API	Retrieving geographical coordinates and current weather information.
Local Storage	Saving user preferences in the browser.
Vite	Providing the development environment and building the application.


Weather API
Atmos uses the free Open-Meteo API to retrieve weather information.

Two API services are used:
1. Geocoding API: Searches for a selected city and retrieves its geographical coordinates (latitude and longitude).
2. Forecast API: Uses those coordinates to retrieve current weather conditions, including temperature, humidity, apparent temperature, wind speed, sunrise, and sunset.
Official API documentation:
- Geocoding API: https://open-meteo.com/en/docs/geocoding-api
- Weather Forecast API: https://open-meteo.com/en/docs
No API key is required for the standard Open-Meteo API endpoints used in this project.
Project Structure
atmos-weather/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── hooks/
│   │   ├── useWeather.js
│   │   └── useLocalStorage.js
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
├── index.html
├── package.json
└── README.md

Installation and Setup
Follow these steps to run the application locally.
1. Install Node.js
Make sure Node.js and npm are installed on your computer.

Check their versions using:
node -v
npm -v

2. Clone the Repository
git clone <your-github-repository-url>

3. Navigate to the Project Directory
cd atmos-weather

4. Install Dependencies
npm install

5. Start the Development Server
npm run dev

Open the local URL displayed in the terminal, usually:
http://localhost:5173/

Environment Variables
This project does not require any environment variables or API keys because it uses the standard free Open-Meteo API endpoints.
Building for Production
To create a production build, run:
npm run build

To preview the production build locally, run:
npm run preview

Author
Developed as a React practical project to demonstrate multi-page routing, API integration, React hooks, Local Storage, and responsive web design.

Project Name: Atmos – Weather Application