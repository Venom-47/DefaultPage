import React, { useEffect, useState } from 'react';

function Header({ dateString }) {
  const [isDark, setIsDark] = useState(false);
  const [weather, setWeather] = useState({ temp: '--', description: 'Loading...', code: 0 });

  // Helper to convert WMO weather codes to descriptions
  const getWeatherDescription = (code) => {
    const descriptions = {
      0: 'Clear Sky',
      1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Cloudy',
      45: 'Foggy', 48: 'Rime Fog',
      51: 'Light Drizzle', 61: 'Slight Rain',
      71: 'Slight Snow', 95: 'Thunderstorm'
    };
    return descriptions[code] || 'Cloudy';
  };

  // Get Material Icon based on weather code
  const getWeatherIcon = (code) => {
    if (code === 0) return 'wb_sunny'; // Clear sky
    if (code === 1 || code === 2) return 'wb_cloudy'; // Mainly clear / Partly cloudy
    if (code === 3) return 'cloud'; // Overcast
    if (code === 45 || code === 48) return 'cloud'; // Fog
    if (code === 51 || code === 61) return 'grain'; // Drizzle / Rain
    if (code === 71) return 'ac_unit'; // Snow
    if (code === 95) return 'flash_on'; // Thunderstorm
    return 'wb_sunny';
  };

  // Get icon color based on weather
  const getIconColor = (code) => {
    if (code === 0) return 'text-yellow-500'; // Sunny - yellow
    if (code === 1 || code === 2 || code === 3) return 'text-gray-400'; // Cloudy - gray
    if (code === 45 || code === 48) return 'text-gray-500'; // Fog - dark gray
    if (code === 51 || code === 61) return 'text-blue-400'; // Rain - blue
    if (code === 71) return 'text-blue-200'; // Snow - light blue
    if (code === 95) return 'text-yellow-600'; // Thunder - orange/yellow
    return 'text-yellow-500';
  };

  // Fetch weather data
  useEffect(() => {
    const fetchWeather = async () => {
      const lat = 30.77116273920486; 
      const lon = 76.57587723407232;
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

      try {
        const response = await fetch(url);
        const data = await response.json();
        
        const temp = Math.round(data.current_weather.temperature);
        const code = data.current_weather.weathercode;
        
        setWeather({
          temp: `${temp}°C`,
          description: getWeatherDescription(code),
          code: code
        });
      } catch (error) {
        console.error('Weather failed to load:', error);
        setWeather({ temp: '--°C', description: 'Unavailable', code: 0 });
      }
    };

    fetchWeather();
    // Optional: Refresh weather every 10 minutes
    const interval = setInterval(fetchWeather, 600000);
    return () => clearInterval(interval);
  }, []);

  // Theme toggle logic
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = saved ? saved === 'dark' : systemPrefersDark;

    document.documentElement.classList.toggle('dark', shouldBeDark);
    setIsDark(shouldBeDark);

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) return;
      document.documentElement.classList.toggle('dark', e.matches);
      setIsDark(e.matches);
    };
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    setIsDark(next);
  };

  return (
    <header className="flex justify-between items-center mb-8">
      <div className="flex items-center space-x-3">
        <div className="bg-primary p-2 rounded-lg">
          <span className="material-icons-round text-white">dashboard</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight">My Space</h1>
      </div>

      <div className="hidden md:flex items-center space-x-6 bg-card-light dark:bg-card-dark px-6 py-3 rounded-full shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2 border-r border-gray-200 dark:border-gray-700 pr-6">
          <span className="material-icons-round text-primary">calendar_today</span>
          <span className="font-medium text-sm">{dateString}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`material-icons-round ${getIconColor(weather.code)}`}>
            {getWeatherIcon(weather.code)}
          </span>
          <span className="font-medium text-sm">{weather.temp} {weather.description}</span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition text-gray-600 dark:text-gray-300"
          aria-label="Toggle theme"
          title={isDark ? 'Light Mode' : 'Dark Mode'}
        >
          <span id="theme-icon" className="material-icons-round">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
          <span className="material-icons-round">notifications</span>
        </button>
        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-purple-500 overflow-hidden border-2 border-white dark:border-gray-800">
          <img
            alt="User Avatar"
            className="h-full w-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBldvS6EcoZx0eCnXfUQ00MdaB-sEs5hrmUFP39p6hC6tUA9ei9pCdTQuiDiXfHjxDa825W1MwX0RBWOMPuLC9Y-L8O1QHVgRZrPO2T1u36ita3TRgK0UqiI2SWbdO4v5asVDFZxTQBnpWvBAL9KGz3-PQ9HFEhUFferysxB9BDt7fpCHw75MGx3ugg26mMc5GtjOsZg3B2sgtPfMb6Kn9-thUX5uCbQz1ZWmXYI_7ZaXBfqWqr-ajidZ2PsYBwqyYRcz-T4RS1qQ"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;