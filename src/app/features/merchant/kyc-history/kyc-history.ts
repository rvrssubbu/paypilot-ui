import { Component } from '@angular/core';
import { KycAudit } from '../../../core/models/kyc-audit.model';

@Component({
  selector: 'app-kyc-history',
  standalone: true,
  imports: [],
  templateUrl: './kyc-history.html',
  styleUrl: './kyc-history.css',
})
export class KycHistory {
  audits: KycAudit[] = [
    {
      merchantId: 'M1001',
      oldStatus: 'PENDING',
      newStatus: 'VERIFIED',
      updatedBy: 'SYSTEM',
      timestamp: '2026-05-30',
    },

    {
      merchantId: 'M1001',
      oldStatus: 'VERIFIED',
      newStatus: 'REJECTED',
      updatedBy: 'SYSTEM',
      timestamp: '2026-05-31',
    },
  ];
}
