import React, { useEffect } from 'react';
import Header from './components/Header';
import VideoCard from './components/VideoCard';
import TodoList from './components/TodoList';
import ClockHero from './components/ClockHero';
import TechNews from './components/TechNews';
import useDateTime from './hooks/useDateTime';

const video = {
  title: 'Lofi Hip Hop Radio - Beats to Relax/Study to',
  channel: 'Lofi Girl',
  thumb: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOcmM10gKl0q3bNAIfm3CsGS_qPb7U6cGcdlZbp2ZinsIuYBWrY52GrkQ7r6paFn7TD-bfYzCmyi3SRWmHwgcOeEgJNwh2oMgWtp1Ns_deGDhnSwzx_F7pjxjPFcrPst9srBU63LKtRP_y0Vf3ZJ5Tw7WCY8vfN6VWMzDUjRGiiUiEtCWxhc-i33SlWM-72igHuYZ0vxCNTRS3JS_4awJ94GGIF55Ds9KAbHSAWI-TgDe_lZ3nBwh1qi-MYkYIWX3iQct9ECkCVQ',
  duration: '12:45',
};

function App() {
  const { timeString, dateString } = useDateTime();

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => document.documentElement.classList.toggle('dark', media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark min-h-screen flex flex-col p-6 transition-colors duration-300">
      <Header dateString={dateString} />
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
        <div className="lg:col-span-3 flex flex-col gap-6">
          <VideoCard {...video} />
          <TodoList />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center items-center py-10 lg:py-0 relative">
          <ClockHero timeString={timeString} />
        </div>

        <div className="lg:col-span-3 flex flex-col h-full">
          <TechNews />
        </div>
      </main>
    </div>
  );
}

export default App;
