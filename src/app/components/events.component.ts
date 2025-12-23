import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Event {
  id: number;
  title: string;
  date: Date;
  time: string;
  location: string;
  description: string;
  category: 'fundraiser' | 'community' | 'workshop' | 'meeting';
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="events-container">
      <div class="container">
        <h1>Upcoming Events</h1>
        
        <!-- Calendar View -->
        <div class="calendar-section">
          <div class="month-header">
            <button (click)="previousMonth()" class="nav-btn">&lt;</button>
            <h2>{{ currentMonth }} {{ currentYear }}</h2>
            <button (click)="nextMonth()" class="nav-btn">&gt;</button>
          </div>
          
          <div class="calendar-grid">
            <div class="day-header" *ngFor="let day of weekDays">{{ day }}</div>
            <div 
              class="calendar-day" 
              *ngFor="let day of calendarDays"
              [class.other-month]="!day.isCurrentMonth"
              [class.has-event]="day.hasEvent"
              [class.today]="day.isToday"
            >
              <span class="day-number">{{ day.date }}</span>
              <div class="event-dot" *ngIf="day.hasEvent"></div>
            </div>
          </div>
        </div>
        
        <!-- Events List -->
        <div class="events-list">
          <h2>Event Details</h2>
          <div class="event-cards">
            <div class="event-card" *ngFor="let event of upcomingEvents" [class]="'category-' + event.category">
              <div class="event-date">
                <span class="month">{{ getMonth(event.date) }}</span>
                <span class="day">{{ getDay(event.date) }}</span>
              </div>
              <div class="event-details">
                <h3>{{ event.title }}</h3>
                <p class="event-meta">
                  <span class="time">{{ event.time }}</span> | 
                  <span class="location">{{ event.location }}</span>
                </p>
                <p class="event-description">{{ event.description }}</p>
                <span class="event-category">{{ event.category }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .events-container {
      padding: 4rem 0;
      min-height: 80vh;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }
    
    h1 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 3rem;
      font-size: 2.5rem;
    }
    
    .calendar-section {
      background: white;
      border-radius: 8px;
      padding: 2rem;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      margin-bottom: 3rem;
    }
    
    .month-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    
    .month-header h2 {
      color: #2c3e50;
      margin: 0;
    }
    
    .nav-btn {
      background: #3498db;
      color: white;
      border: none;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 1.2rem;
      transition: background 0.3s;
    }
    
    .nav-btn:hover {
      background: #2980b9;
    }
    
    .calendar-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 1px;
      background: #e0e0e0;
      border: 1px solid #e0e0e0;
    }
    
    .day-header {
      background: #2c3e50;
      color: white;
      padding: 1rem;
      text-align: center;
      font-weight: bold;
    }
    
    .calendar-day {
      background: white;
      padding: 1rem;
      min-height: 80px;
      position: relative;
      cursor: pointer;
      transition: background 0.3s;
    }
    
    .calendar-day:hover {
      background: #f8f9fa;
    }
    
    .calendar-day.other-month {
      color: #999;
      background: #fafafa;
    }
    
    .calendar-day.today {
      background: #e3f2fd;
    }
    
    .day-number {
      font-weight: 500;
    }
    
    .event-dot {
      position: absolute;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
      width: 8px;
      height: 8px;
      background: #e74c3c;
      border-radius: 50%;
    }
    
    .events-list h2 {
      color: #2c3e50;
      margin-bottom: 2rem;
    }
    
    .event-cards {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    
    .event-card {
      display: flex;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: transform 0.3s;
    }
    
    .event-card:hover {
      transform: translateY(-3px);
    }
    
    .event-date {
      background: #3498db;
      color: white;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-width: 100px;
    }
    
    .event-date .month {
      font-size: 0.9rem;
      text-transform: uppercase;
    }
    
    .event-date .day {
      font-size: 2rem;
      font-weight: bold;
    }
    
    .event-details {
      padding: 1.5rem;
      flex: 1;
    }
    
    .event-details h3 {
      color: #2c3e50;
      margin-bottom: 0.5rem;
    }
    
    .event-meta {
      color: #666;
      margin-bottom: 1rem;
    }
    
    .event-category {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 15px;
      font-size: 0.85rem;
      text-transform: uppercase;
      font-weight: 500;
      margin-top: 1rem;
    }
    
    .category-fundraiser .event-date { background: #e74c3c; }
    .category-fundraiser .event-category { background: #ffe4e1; color: #e74c3c; }
    
    .category-community .event-date { background: #27ae60; }
    .category-community .event-category { background: #e8f8f5; color: #27ae60; }
    
    .category-workshop .event-date { background: #f39c12; }
    .category-workshop .event-category { background: #fef5e7; color: #f39c12; }
    
    .category-meeting .event-date { background: #8e44ad; }
    .category-meeting .event-category { background: #f4ecf7; color: #8e44ad; }
    
    @media (max-width: 768px) {
      .calendar-grid {
        font-size: 0.8rem;
      }
      
      .calendar-day {
        min-height: 60px;
        padding: 0.5rem;
      }
      
      .event-card {
        flex-direction: column;
      }
      
      .event-date {
        flex-direction: row;
        gap: 1rem;
        padding: 1rem;
      }
    }
  `]
})
export class EventsComponent implements OnInit {
  currentDate = new Date();
  currentMonth: string = '';
  currentYear: number = 2024;
  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  calendarDays: any[] = [];
  
  upcomingEvents: Event[] = [
    {
      id: 1,
      title: 'Annual Charity Gala',
      date: new Date(2024, 11, 15),
      time: '6:00 PM',
      location: 'Grand Ballroom',
      description: 'Join us for an evening of celebration and fundraising for our community programs.',
      category: 'fundraiser'
    },
    {
      id: 2,
      title: 'Community Clean-up Day',
      date: new Date(2024, 11, 20),
      time: '9:00 AM',
      location: 'Central Park',
      description: 'Help us keep our community beautiful. All supplies provided.',
      category: 'community'
    },
    {
      id: 3,
      title: 'Youth Leadership Workshop',
      date: new Date(2024, 11, 22),
      time: '2:00 PM',
      location: 'Community Center',
      description: 'Empowering young leaders with skills for tomorrow.',
      category: 'workshop'
    },
    {
      id: 4,
      title: 'Board Meeting',
      date: new Date(2024, 11, 28),
      time: '5:00 PM',
      location: 'Conference Room A',
      description: 'Monthly board meeting. Open to members.',
      category: 'meeting'
    }
  ];
  
  ngOnInit() {
    this.updateCalendar();
  }
  
  updateCalendar() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    
    this.currentMonth = this.currentDate.toLocaleString('default', { month: 'long' });
    this.currentYear = year;
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const prevLastDay = new Date(year, month, 0);
    
    const startDate = firstDay.getDay();
    const endDate = lastDay.getDate();
    const prevEndDate = prevLastDay.getDate();
    
    this.calendarDays = [];
    
    // Previous month days
    for (let i = startDate - 1; i >= 0; i--) {
      this.calendarDays.push({
        date: prevEndDate - i,
        isCurrentMonth: false,
        hasEvent: false,
        isToday: false
      });
    }
    
    // Current month days
    const today = new Date();
    for (let i = 1; i <= endDate; i++) {
      const hasEvent = this.upcomingEvents.some(event => 
        event.date.getDate() === i && 
        event.date.getMonth() === month && 
        event.date.getFullYear() === year
      );
      
      const isToday = i === today.getDate() && 
        month === today.getMonth() && 
        year === today.getFullYear();
      
      this.calendarDays.push({
        date: i,
        isCurrentMonth: true,
        hasEvent: hasEvent,
        isToday: isToday
      });
    }
    
    // Next month days
    const remainingDays = 42 - this.calendarDays.length;
    for (let i = 1; i <= remainingDays; i++) {
      this.calendarDays.push({
        date: i,
        isCurrentMonth: false,
        hasEvent: false,
        isToday: false
      });
    }
  }
  
  previousMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
    this.updateCalendar();
  }
  
  nextMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
    this.updateCalendar();
  }
  
  getMonth(date: Date): string {
    return date.toLocaleString('default', { month: 'short' });
  }
  
  getDay(date: Date): number {
    return date.getDate();
  }
}
