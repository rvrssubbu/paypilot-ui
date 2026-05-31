import { Component } from '@angular/core';

@Component({
  selector: 'app-operations-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './operations-dashboard.html',
  styleUrl: './operations-dashboard.css',
})
export class OperationsDashboard {
  metrics = {
    totalOutboxEvents: 25,
    publishedEvents: 20,
    pendingEvents: 3,
    dlqEvents: 2,
    retryEvents: 1,
  };
}
