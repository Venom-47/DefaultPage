import { useEffect, useState } from 'react';

export default function useDateTime() {
  const [timeString, setTimeString] = useState('--:--');
  const [dateString, setDateString] = useState('Loading date...');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
      setDateString(
        now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return { timeString, dateString };
}