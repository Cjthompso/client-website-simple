import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService } from '../admin/services/event.service';
import { CalendarEvent } from '../admin/model/events.model';

@Component({
  selector: 'app-calendar-view',
  standalone: true,
  imports: [CommonModule],
  providers: [EventService],
  template: `
    <div class="calendar-container">
      <h2>Events Calendar</h2>
      <div class="view-controls">
        <button (click)="changeView('day')">Day</button>
        <button (click)="changeView('week')">Week</button>
        <button (click)="changeView('month')">Month</button>
      </div>
      
      <div class="events-list">
        <div *ngFor="let event of events" class="event-card">
          <h3>{{ event.title }}</h3>
          <p>{{ event.description }}</p>
          <p>Date: {{ event.date | date:'shortDate' }}</p>
          <p>Time: {{ event.startTime }} - {{ event.endTime }}</p>
          <p *ngIf="event.location">Location: {{ event.location }}</p>
        </div>
        
        <p *ngIf="events.length === 0" class="no-events">No events scheduled</p>
      </div>
    </div>
  `,
  styles: [`
    .calendar-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .view-controls {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }
    
    .view-controls button {
      padding: 8px 16px;
      border: 1px solid #ddd;
      background: white;
      border-radius: 4px;
      cursor: pointer;
    }
    
    .view-controls button:hover {
      background: #f0f0f0;
    }
    
    .events-list {
      display: grid;
      gap: 15px;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    }
    
    .event-card {
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background: white;
    }
    
    .event-card h3 {
      margin: 0 0 10px 0;
      color: #333;
    }
    
    .event-card p {
      margin: 5px 0;
      color: #666;
    }
    
    .no-events {
      text-align: center;
      color: #999;
      grid-column: 1 / -1;
      padding: 40px;
    }
  `]
})
export class CalendarViewComponent implements OnInit {
  events: CalendarEvent[] = [];
  selectedDate: Date = new Date();
  viewMode: 'month' | 'week' | 'day' = 'month';

  constructor(private eventService: EventService) {}

  ngOnInit() {
    this.eventService.getEvents().subscribe((events: CalendarEvent[]) => {
      this.events = events;
    });
  }

  getEventsForDate(date: Date): CalendarEvent[] {
    return this.events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.toDateString() === date.toDateString();
    });
  }

  changeView(mode: 'month' | 'week' | 'day') {
    this.viewMode = mode;
  }
}