export interface DlqRecord {
  eventId: string;

  eventType: string;

  failureReason: string;

  failedAt: string;
}
