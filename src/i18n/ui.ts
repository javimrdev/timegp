export const languages = {
  es: 'Español',
  en: 'English',
};

export const defaultLang = 'es';

export const ui = {
  es: {
    'site.title': 'Próximo Gran Premio de MotoGP',
    'raceList.title': 'Calendario 2026',
    'table.round': 'Ronda',
    'table.gp': 'Gran Premio',
    'table.circuit': 'Circuito',
    'table.dates': 'Fechas',
    'card.days': 'días',
    'card.hours': 'horas',
    'card.minutes': 'minutos',
    'card.seconds': 'segundos',
    'card.days.short': 'D',
    'card.hours.short': 'H',
    'card.minutes.short': 'M',
    'card.seconds.short': 'S',
  },
  en: {
    'site.title': 'Next MotoGP Grand Prix',
    'raceList.title': '2026 Calendar',
    'table.round': 'Round',
    'table.gp': 'Grand Prix',
    'table.circuit': 'Circuit',
    'table.dates': 'Dates',
    'card.days': 'days',
    'card.hours': 'hours',
    'card.minutes': 'minutes',
    'card.seconds': 'seconds',
    'card.days.short': 'D',
    'card.hours.short': 'H',
    'card.minutes.short': 'M',
    'card.seconds.short': 'S',
  },
} as const;

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  }
}
