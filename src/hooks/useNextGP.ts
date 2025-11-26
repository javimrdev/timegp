import { useState, useEffect } from 'react';
import races from "../data/motogp.json";

export interface Race {
  round: number;
  gp: string;
  location: string;
  dates: {
    from: string;
    to: string;
  };
}

export const useNextGP = () => {
  const [nextGP, setNextGP] = useState<Race | null>(null);
  const [nextGPDate, setNextGPDate] = useState<Date | null>(null);

  useEffect(() => {
    const getNextGP = () => {
      const today = new Date();
      
      // Buscar el próximo GP desde hoy
      for (const race of races) {
        const raceDate = new Date(race.dates.from);
        if (raceDate >= today) {
          setNextGP(race);
          setNextGPDate(raceDate);
          return;
        }
      }

      // Si no hay próximos GPs en la temporada actual, usar el primero de la próxima
      const firstRace = races[0];
      const firstRaceDate = new Date(firstRace.dates.from);
      // Asumimos que la próxima temporada es el año siguiente
      firstRaceDate.setFullYear(firstRaceDate.getFullYear() + 1);
      
      setNextGP(firstRace);
      setNextGPDate(firstRaceDate);
    };

    getNextGP();
  }, []);

  return { nextGP, nextGPDate };
};