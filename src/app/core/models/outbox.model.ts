export interface Outbox {
  eventId: string;

  eventType: string;

  status: string;

  retryCount: number;

  createdAt: string;
}
