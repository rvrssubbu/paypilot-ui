import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OperationsService {
  private readonly API = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getMetrics() {
    return this.http.get(`${this.API}/metrics`);
  }

  getOutboxRecords() {
    return this.http.get(`${this.API}/outbox`);
  }

  getDlqRecords() {
    return this.http.get(`${this.API}/dlq`);
  }
}
