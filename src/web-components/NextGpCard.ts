import races from "../data/motogp.json";
import { getTemplate } from "./NextGpCard.template";
import { ui } from "../i18n/ui";

interface RaceDate {
    from: string;
    to: string;
}

interface Race {
    round: number;
    gp: string;
    location: string;
    dates: RaceDate;
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

type FlagMap = Record<string, string>;

const flagByGp: FlagMap = {
    Tailandia: "🇹🇭",
    Brasil: "🇧🇷",
    USA: "🇺🇸",
    Catar: "🇶🇦",
    España: "🇪🇸",
    Francia: "🇫🇷",
    Cataluña: "🇪🇸",
    Italia: "🇮🇹",
    Hungría: "🇭🇺",
    Chequia: "🇨🇿",
    "Países Bajos": "🇳🇱",
    Alemania: "🇩🇪",
    "Gran Bretaña": "🇬🇧",
    Aragón: "🇪🇸",
    "San Marino": "🇸🇲",
    Austria: "🇦🇹",
    Japón: "🇯🇵",
    Indonesia: "🇮🇩",
    Australia: "🇦🇺",
    Malasia: "🇲🇾",
    Portugal: "🇵🇹",
    Valencia: "🇪🇸",
};

class NextGpCard extends HTMLElement {
    private interval: number | null;
    private langAttr: 'es' | 'en' = 'es';

    static get observedAttributes() {
        return ['lang'];
    }

    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.interval = null;
    }

    connectedCallback(): void {
        this.langAttr = (this.getAttribute('lang') as 'es' | 'en') || 'es';
        this.render();
        this.startCountdown();
    }
    
    attributeChangedCallback(name: string, oldValue: string, newValue: string) {
        if (name === 'lang' && oldValue !== newValue) {
            this.langAttr = (newValue as 'es' | 'en') || 'es';
            this.render();
        }
    }

    disconnectedCallback(): void {
        if (this.interval) {
            clearInterval(this.interval);
        }
    }

    getFlag(gpName: string): string {
        return flagByGp[gpName] || "🏁";
    }

    getNextGp(): Race {
        const now = new Date();
        const nextGp = (races as Race[]).find((race) => {
            const raceDate = new Date(race.dates.from);
            return raceDate >= now;
        });
        return nextGp || races[0];
    }

    getTargetDate(nextGp: Race): Date {
        let targetDate = new Date(nextGp.dates.from);
        const now = new Date();
        const foundNext = (races as Race[]).find((race) => {
            const raceDate = new Date(race.dates.from);
            return raceDate >= now;
        });

        if (!foundNext) {
            if (targetDate < now) {
                targetDate.setFullYear(targetDate.getFullYear() + 1);
            }
        }
        return targetDate;
    }

    getTimeLeft(targetDate: Date): TimeLeft {
        const now = new Date();
        const diff = targetDate.getTime() - now.getTime();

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

    updateDisplay(timeLeft: TimeLeft): void {
        if (!this.shadowRoot) return;

        const elements = {
            days: this.shadowRoot.getElementById('days'),
            hours: this.shadowRoot.getElementById('hours'),
            minutes: this.shadowRoot.getElementById('minutes'),
            seconds: this.shadowRoot.getElementById('seconds'),
        };

        if (elements.days) elements.days.textContent = String(timeLeft.days);
        if (elements.hours) elements.hours.textContent = String(timeLeft.hours);
        if (elements.minutes) elements.minutes.textContent = String(timeLeft.minutes);
        if (elements.seconds) elements.seconds.textContent = String(timeLeft.seconds);
    }

    startCountdown(): void {
        // Clear existing interval if any
        if (this.interval) clearInterval(this.interval);
        
        const nextGp = this.getNextGp();
        const targetDate = this.getTargetDate(nextGp);

        // Initial update
        this.updateDisplay(this.getTimeLeft(targetDate));

        this.interval = window.setInterval(() => {
            this.updateDisplay(this.getTimeLeft(targetDate));
        }, 1000);
    }

    formatDate(dateString: string): string {
        return new Intl.DateTimeFormat(this.langAttr === 'es' ? 'es-ES' : 'en-US', {
            year: "numeric",
            month: "long",
            day: "numeric",
        }).format(new Date(dateString));
    }
    
    getTranslations() {
        const locale = this.langAttr === 'es' || this.langAttr === 'en' ? this.langAttr : 'es';
        const t = ui[locale];
        return {
            days: t['card.days'],
            hours: t['card.hours'],
            minutes: t['card.minutes'],
            seconds: t['card.seconds'],
            daysShort: t['card.days.short'],
            hoursShort: t['card.hours.short'],
            minutesShort: t['card.minutes.short'],
            secondsShort: t['card.seconds.short'],
        };
    }

    render(): void {
        const nextGp = this.getNextGp();
        const flag = this.getFlag(nextGp.gp);
        const dateFrom = this.formatDate(nextGp.dates.from);
        const dateTo = this.formatDate(nextGp.dates.to);
        const translations = this.getTranslations();

        if (!this.shadowRoot) return;

        this.shadowRoot.innerHTML = getTemplate({
            flag,
            gpName: nextGp.gp,
            location: nextGp.location,
            dateFrom,
            dateTo,
            translations
        });
        
        // Need to update display immediately after render because innerHTML rewrite clears content
        const targetDate = this.getTargetDate(nextGp);
        this.updateDisplay(this.getTimeLeft(targetDate));
    }
}

customElements.define('next-gp-card', NextGpCard);
