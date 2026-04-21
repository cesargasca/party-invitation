export function formatEventDateParts(dateInput: string | Date, locale = "es-MX") {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;

  return {
    dateLabel: new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(date),
    timeLabel: new Intl.DateTimeFormat(locale, {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date),
  };
}
