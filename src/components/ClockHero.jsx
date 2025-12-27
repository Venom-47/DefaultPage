import React from 'react';

function QuickAction({ icon, label, color }) {
  return (
    <button className="group flex flex-col items-center gap-2 p-4 rounded-xl bg-card-light dark:bg-card-dark hover:bg-white dark:hover:bg-slate-700 shadow-sm border border-transparent hover:border-gray-200 dark:hover:border-gray-600 transition-all transform hover:-translate-y-1 w-24">
      <div className={`${color} p-2 rounded-full`}>
        <span className="material-icons-round">{icon}</span>
      </div>
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}

function ClockHero({ timeString }) {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center text-center p-12">
      <div className="absolute inset-0 bg-primary/20 dark:bg-primary/10 rounded-full blur-3xl transform scale-75" />
      <div className="relative z-10">
        <h1
          id="clock-display"
          className="text-8xl md:text-9xl font-mono font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-gray-800 to-gray-500 dark:from-white dark:to-gray-500 drop-shadow-sm"
        >
          {timeString}
        </h1>
        <p className="text-xl md:text-2xl mt-4 text-gray-500 dark:text-gray-400 font-light">
          Good Afternoon, <span className="font-semibold text-primary">Designer</span>.
        </p>
        <div className="mt-12 flex justify-center gap-4">
          <QuickAction icon="mail" label="Mail" color="bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400" />
          <QuickAction icon="folder" label="Files" color="bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400" />
          <QuickAction icon="auto_graph" label="Stats" color="bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400" />
        </div>
      </div>
    </div>
  );
}

export default ClockHero;