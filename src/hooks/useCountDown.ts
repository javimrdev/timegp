import { useState, useEffect } from 'react';

export const useCountdown = (targetDate: Date) => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(targetDate));

  function getTimeLeft(date: Date) {
    const now = new Date();
    const diff = date.getTime() - now.getTime();

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const diffInSeconds = Math.floor(diff / 1000);
    return {
      days: Math.floor(diffInSeconds / (3600 * 24)),
      hours: Math.floor((diffInSeconds % (3600 * 24)) / 3600),
      minutes: Math.floor((diffInSeconds % 3600) / 60),
      seconds: diffInSeconds % 60,
    };
  }

  useEffect(() => {
    const interval = setInterval(() => {
      console.log(getTimeLeft(targetDate))
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate.getTime()]);

  return timeLeft;
}