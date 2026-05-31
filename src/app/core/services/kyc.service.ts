import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class KycService {
  private readonly API = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getCompleteHistory() {
    return this.http.get(`${this.API}/kyc/history`);
  }

  getHistory(merchantId: string) {
    return this.http.get(`${this.API}/kyc/history/${merchantId}`);
  }

  updateKycStatus(merchantId: string, status: string) {
    return this.http.post(`${this.API}/kyc/update`, {
      merchantId,
      status,
    });
  }
}
