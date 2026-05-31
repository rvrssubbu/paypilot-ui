import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TelemetryService {
  trackPageLoad(page: string) {
    console.log('Page Loaded', page, performance.now());
  }

  trackError(error: any) {
    console.error('UI Error', error);
  }
}
