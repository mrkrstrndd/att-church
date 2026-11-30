export interface EventMonth {
  month: string;
  eventCount: number;
}

export interface EventDay {
  id: string;
  eventDate: string;
  serviceNumber: number;
  startTime: string | null;
  endTime: string | null;
  attendanceCount: number;
}

export interface EventListItem {
  id: string;
  name: string;
  description: string | null;
  isMultiDay: boolean;
  startDate: string;
  endDate: string;
  dayCount: number;
  attendanceCount: number;
  recurringEventId: string | null;
  hasSecondService: boolean;
  firstServiceStartTime: string | null;
  firstServiceEndTime: string | null;
  secondServiceStartTime: string | null;
  secondServiceEndTime: string | null;
}

export interface ChurchEvent {
  id: string;
  name: string;
  description: string | null;
  isMultiDay: boolean;
  startDate: string;
  endDate: string;
  days: EventDay[];
  createdAt: string;
  recurringEventId: string | null;
  hasSecondService: boolean;
  firstServiceStartTime: string | null;
  firstServiceEndTime: string | null;
  secondServiceStartTime: string | null;
  secondServiceEndTime: string | null;
}

export interface EventPayload {
  name: string;
  description: string | null;
  isMultiDay: boolean;
  startDate: string;
  endDate: string;
}

export interface RecurringEventPayload {
  name: string;
  description: string | null;
  dayOfWeek: number;
  duration: 'month' | 'year';
  serviceMode: 'single' | 'two';
  firstServiceStartTime: string;
  firstServiceEndTime: string;
  secondServiceStartTime: string | null;
  secondServiceEndTime: string | null;
}

export interface RecurringEventResult {
  recurringEventId: string;
  name: string;
  dayOfWeek: number;
  generatedThrough: string;
  occurrences: number;
  hasSecondService: boolean;
  firstServiceStartTime: string;
  firstServiceEndTime: string;
  secondServiceStartTime: string | null;
  secondServiceEndTime: string | null;
}
