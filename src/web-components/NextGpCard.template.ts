export const styles = `
  :host {
    display: block;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }

  .next-gp-info {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    padding: 2rem;
    margin-bottom: 2rem;
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;
    color: #e6e6e6;
  }

  @media (max-width: 1024px) {
    .next-gp-info {
      flex-direction: column;
      align-items: stretch;
    }
  }

  .gp-details {
    flex: 1;
  }

  .gp-name {
    font-size: 1.8rem;
    margin: 0 0 1rem 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .gp-location {
    font-size: 1.2rem;
    opacity: 0.8;
    margin: 0 0 1.5rem 0;
  }

  .gp-dates {
    font-size: 1.1rem;
    opacity: 0.9;
    margin: 0;
  }

  /* Counter Styles */
  .counter-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
    font-variant-numeric: tabular-nums;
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
`;


interface Translations {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    daysShort: string;
    hoursShort: string;
    minutesShort: string;
    secondsShort: string;
}

interface TemplateData {
    flag: string;
    gpName: string;
    location: string;
    dateFrom: string;
    dateTo: string;
    translations: Translations;
}

export const getTemplate = (data: TemplateData): string => `
  <style>${styles}</style>
  <div class="next-gp-info">
    <div class="gp-details">
      <h2 class="gp-name">
        ${data.flag} ${data.gpName}
      </h2>
      <p class="gp-location">${data.location}</p>
      <p class="gp-dates">
        ${data.dateFrom} - ${data.dateTo}
      </p>
    </div>
    
    <div class="counter-container">
      <p class="counter-item">
        <strong id="days">0</strong> <span class="label-full">${data.translations.days}</span><span class="label-short">${data.translations.daysShort}</span>
      </p>
      <p class="counter-item">
        <strong id="hours">0</strong> <span class="label-full">${data.translations.hours}</span><span class="label-short">${data.translations.hoursShort}</span>
      </p>
      <p class="counter-item">
        <strong id="minutes">0</strong> <span class="label-full">${data.translations.minutes}</span><span class="label-short">${data.translations.minutesShort}</span>
      </p>
      <p class="counter-item">
        <strong id="seconds">0</strong> <span class="label-full">${data.translations.seconds}</span><span class="label-short">${data.translations.secondsShort}</span>
      </p>
    </div>
  </div>
`;

