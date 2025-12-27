import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  // States: 'light' | 'dark' | 'system'
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'system');
  const [time, setTime] = useState(new Date());

  // 1. Clock Logic
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. Theme Logic
  useEffect(() => {
    const root = window.document.documentElement;
    
    // Function to apply theme
    const applyTheme = (currentTheme) => {
      root.classList.remove('light', 'dark');

      if (currentTheme === 'system') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.classList.add(systemPrefersDark ? 'dark' : 'light');
      } else {
        root.classList.add(currentTheme);
      }
    };

    applyTheme(theme);
    localStorage.setItem('theme', theme);

    // If on system mode, listen for OS changes
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme('system');
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  const toggleTheme = () => {
    if (theme === 'system') setTheme('light');
    else if (theme === 'light') setTheme('dark');
    else setTheme('system');
  };

  const getThemeIcon = () => {
    if (theme === 'system') return 'settings_brightness';
    if (theme === 'dark') return 'light_mode';
    return 'dark_mode';
  };

  const timeString = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="min-h-screen p-6 transition-colors duration-300 font-sans bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-slate-200">
      <header className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-500 p-2 rounded-lg text-white">
            <span className="material-icons-round">dashboard</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">My Space</h1>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex flex-col items-end mr-2">
            <span className="text-[10px] uppercase font-bold opacity-50">Theme Mode</span>
            <span className="text-xs font-medium capitalize">{theme}</span>
          </div>
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-full bg-white dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 shadow-sm transition text-indigo-500 border border-gray-200 dark:border-gray-700"
          >
            <span className="material-icons-round">{getThemeIcon()}</span>
          </button>
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 overflow-hidden border-2 border-white dark:border-gray-800">
            <img alt="User" className="h-full w-full object-cover" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" />
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-5">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg">To Do List</h2>
              <span className="material-icons-round text-indigo-500">add</span>
            </div>
            <ul className="space-y-4">
              <TodoItem text="Review Design Mockups" tag="High" color="red" />
              <TodoItem text="Client Sync" checked />
              <TodoItem text="Update Docs" tag="Medium" color="blue" />
            </ul>
          </div>
        </div>

        {/* Hero Section */}
        <div className="lg:col-span-6 flex flex-col justify-center items-center py-20 relative">
          <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-3xl transform scale-75"></div>
          <h1 className="text-9xl font-mono font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-gray-800 to-gray-500 dark:from-white dark:to-slate-500">
            {timeString}
          </h1>
          <p className="text-2xl mt-4 font-light text-gray-500 dark:text-slate-400">
            Good Afternoon, <span className="font-bold text-indigo-500">Designer</span>.
          </p>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-5 border-b border-gray-100 dark:border-gray-700">
              <h2 className="font-bold text-lg">Tech News</h2>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              <NewsItem title="The Future of Gen-AI" tag="AI" color="orange" />
              <NewsItem title="New Apple M4 Chips" tag="Hardware" color="blue" />
              <NewsItem title="Sustainable Tech Peaks" tag="Startup" color="green" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Polished Sub-components
const TodoItem = ({ text, checked, tag, color }) => (
  <li className="flex items-start gap-3 group cursor-pointer">
    <input type="checkbox" defaultChecked={checked} className="mt-1 w-5 h-5 rounded border-gray-300 text-indigo-500 focus:ring-indigo-500 dark:bg-slate-700" />
    <div className="flex-grow">
      <span className={`text-sm font-medium transition-colors ${checked ? 'line-through text-gray-400' : 'group-hover:text-indigo-500'}`}>
        {text}
      </span>
      {tag && (
        <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
          color === 'red' ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30'
        }`}>{tag}</span>
      )}
    </div>
  </li>
);

const NewsItem = ({ title, tag, color }) => (
  <div className="p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition cursor-pointer">
    <span className={`text-[10px] font-bold uppercase mb-1 block ${
      color === 'orange' ? 'text-orange-500' : color === 'blue' ? 'text-blue-500' : 'text-green-500'
    }`}>{tag}</span>
    <h3 className="text-sm font-semibold leading-tight">{title}</h3>
  </div>
);

export default Dashboard;