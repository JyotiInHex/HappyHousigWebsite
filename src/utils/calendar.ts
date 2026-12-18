type CalendarEventOptions = {
  title: string;
  location: string;
  date: Date;
  startTime: string;
  durationMinutes?: number;
  filename: string;
};

function toCalendarTimestamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

/** Downloads a calendar event as a standard .ics file. */
export function downloadCalendarEvent({
  title,
  location,
  date,
  startTime,
  durationMinutes = 90,
  filename,
}: CalendarEventOptions) {
  const [hours, minutes] = startTime.split(":").map(Number);
  const start = new Date(date);
  start.setHours(hours, minutes, 0, 0);

  const end = new Date(start.getTime() + durationMinutes * 60_000);
  const content = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `DTSTART:${toCalendarTimestamp(start)}`,
    `DTEND:${toCalendarTimestamp(end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\n");

  const url = URL.createObjectURL(
    new Blob([content], { type: "text/calendar" }),
  );
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
