import races from "../data/motogp.json";

class CounterWC extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.interval = null;
    }

    connectedCallback() {
        this.render();
        this.startCountdown();
    }

    disconnectedCallback() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    }

    getTargetDate() {
        const now = new Date();
        // Encontrar el próximo GP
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
        return targetDate;
    }

    getTimeLeft(targetDate) {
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

    updateDisplay(timeLeft) {
        if (!this.shadowRoot) return;

        const elements = {
            days: this.shadowRoot.getElementById('days'),
            hours: this.shadowRoot.getElementById('hours'),
            minutes: this.shadowRoot.getElementById('minutes'),
            seconds: this.shadowRoot.getElementById('seconds'),
        };

        if (elements.days) elements.days.textContent = timeLeft.days;
        if (elements.hours) elements.hours.textContent = timeLeft.hours;
        if (elements.minutes) elements.minutes.textContent = timeLeft.minutes;
        if (elements.seconds) elements.seconds.textContent = timeLeft.seconds;
    }

    startCountdown() {
        const targetDate = this.getTargetDate();

        // Initial update
        this.updateDisplay(this.getTimeLeft(targetDate));

        this.interval = setInterval(() => {
            this.updateDisplay(this.getTimeLeft(targetDate));
        }, 1000);
    }

    render() {
        this.shadowRoot.innerHTML = `
      <style>
        .counter-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 1rem;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          font-variant-numeric: tabular-nums;
          font-family: system-ui, -apple-system, sans-serif;
        }

        .counter-item {
          white-space: nowrap;
          margin: 0;
        }

        .label-short {
          display: none;
        }

        @media (max-width: 768px) {
          .counter-container {
            font-size: 1rem;
            gap: 0.5rem;
            flex-wrap: wrap;
          }

          .label-full {
            display: none;
          }

          .label-short {
            display: inline;
          }
        }
      </style>
      <div class="counter-container">
        <p class="counter-item">
          <strong id="days">0</strong> <span class="label-full">días</span><span class="label-short">D</span>
        </p>
        <p class="counter-item">
          <strong id="hours">0</strong> <span class="label-full">horas</span><span class="label-short">H</span>
        </p>
        <p class="counter-item">
          <strong id="minutes">0</strong> <span class="label-full">minutos</span><span class="label-short">M</span>
        </p>
        <p class="counter-item">
          <strong id="seconds">0</strong> <span class="label-full">segundos</span><span class="label-short">S</span>
        </p>
      </div>
    `;
    }
}

customElements.define('counter-wc', CounterWC);
