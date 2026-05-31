export interface KycAudit {
  merchantId: string;

  oldStatus: string;

  newStatus: string;

  updatedBy: string;

  timestamp: string;
}
