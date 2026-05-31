import { Component } from '@angular/core';

@Component({
  selector: 'app-merchant-dashboard',
  imports: [],
  templateUrl: './merchant-dashboard.html',
  styleUrl: './merchant-dashboard.css',
})
export class MerchantDashboard {
  totalMerchants = 120;
  pendingKyc = 15;
  verified = 95;
  rejected = 10;
}
