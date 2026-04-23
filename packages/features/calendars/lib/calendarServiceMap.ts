export const CalendarServiceMap = {
  applecalendar: import("../../../3rdPartyIntegrations/apple/CalendarService"),
  googlecalendar: import("../../../3rdPartyIntegrations/google-calendar/CalendarService"),
  "ics-feedcalendar": import("../../../3rdPartyIntegrations/ics-feed/CalendarService"),
} as const;
