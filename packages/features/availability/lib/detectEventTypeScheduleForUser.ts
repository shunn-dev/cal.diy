export type ScheduleWithoutTimeZone = {
  id: number;
  availability?: {
    days: number[];
    startTime: Date;
    endTime: Date;
    date: Date | null;
  }[];
};

export const DEFAULT_SCHEDULE_DATA: ScheduleWithoutTimeZone = {
  availability: [
    {
      startTime: new Date("1970-01-01T09:00:00Z"),
      endTime: new Date("1970-01-01T17:00:00Z"),
      days: [1, 2, 3, 4, 5], // Monday to Friday
      date: null,
    },
  ],
  id: 0,
};

export type DetectEventTypeScheduleForUserInput = {
  eventType: {
    owner: {
      id: number;
      timeZone: string;
      schedule:
        | (ScheduleWithoutTimeZone & {
            timeZone: string | null;
          })
        | null;
    };
    timeZone: string | null;
  };
};

export type DetectEventTypeScheduleForUserOutput = {
  isTimezoneSet: boolean;
  schedule: ScheduleWithoutTimeZone & {
    timeZone: string;
  };
};

export function detectEventTypeScheduleForUser({
  eventType,
}: DetectEventTypeScheduleForUserInput): DetectEventTypeScheduleForUserOutput {
  const hostSchedule = eventType.owner.schedule;

  const fallbackTimezoneIfScheduleIsMissing = eventType.timeZone || eventType.owner.timeZone;

  const fallbackSchedule = {
    ...DEFAULT_SCHEDULE_DATA,
    timeZone: fallbackTimezoneIfScheduleIsMissing,
  };

  let potentialSchedule = hostSchedule;

  const schedule = potentialSchedule ?? fallbackSchedule;

  const isTimezoneSet = Boolean(potentialSchedule && potentialSchedule.timeZone !== null);

  return {
    isTimezoneSet,
    schedule: {
      ...schedule,
      timeZone: schedule.timeZone || fallbackTimezoneIfScheduleIsMissing,
    },
  };
}
