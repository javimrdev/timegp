import { useCountdown } from "../hooks/useCountDown";
import races from "../data/motogp.json";

import "./Counter.css";

export const Counter = () => {
  const now = new Date();

  // Encontrar el próximo GP (el primero cuya fecha from sea mayor o igual a hoy)
  const nextGp = races.find((race) => {
    const raceDate = new Date(race.dates.from);
    return raceDate >= now;
  });

  // Si no hay próximo GP en esta temporada, usar el primero de la próxima
  const targetGp = nextGp || races[0];
  let targetDate = new Date(targetGp.dates.from);

  // Si estamos usando el primer GP de la próxima temporada, ajustar el año
  if (!nextGp) {
    targetDate.setFullYear(targetDate.getFullYear() + 1);
  }

  const timeLeft = useCountdown(targetDate);

  return (
    <div className="counter-container">
      <p className="counter-item">
        <strong>{timeLeft.days}</strong> <span className="label-full">días</span><span className="label-short">D</span>
      </p>
      <p className="counter-item">
        <strong>{timeLeft.hours}</strong> <span className="label-full">horas</span><span className="label-short">H</span>
      </p>
      <p className="counter-item">
        <strong>{timeLeft.minutes}</strong> <span className="label-full">minutos</span><span className="label-short">M</span>
      </p>
      <p className="counter-item">
        <strong>{timeLeft.seconds}</strong> <span className="label-full">segundos</span><span className="label-short">S</span>
      </p>
    </div>
  );
}