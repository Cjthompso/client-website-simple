import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CalendarEvent } from '../model/events.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private eventsSubject = new BehaviorSubject<CalendarEvent[]>([]);
  public events$ = this.eventsSubject.asObservable();

  constructor() {
    this.loadEvents();
  }

  private loadEvents() {
    const storedEvents = localStorage.getItem('calendar-events');
    if (storedEvents) {
      const events = JSON.parse(storedEvents);
      events.forEach((event: any) => {
        event.date = new Date(event.date);
      });
      this.eventsSubject.next(events);
    }
  }

  getEvents(): Observable<CalendarEvent[]> {
    return this.events$;
  }

  addEvent(event: CalendarEvent) {
    const currentEvents = this.eventsSubject.value;
    const newEvents = [...currentEvents, event];
    this.eventsSubject.next(newEvents);
    this.saveEvents(newEvents);
  }

  updateEvent(updatedEvent: CalendarEvent) {
    const currentEvents = this.eventsSubject.value;
    const index = currentEvents.findIndex(e => e.id === updatedEvent.id);
    if (index !== -1) {
      currentEvents[index] = updatedEvent;
      this.eventsSubject.next([...currentEvents]);
      this.saveEvents(currentEvents);
    }
  }

  deleteEvent(eventId: string) {
    const currentEvents = this.eventsSubject.value;
    const filteredEvents = currentEvents.filter(e => e.id !== eventId);
    this.eventsSubject.next(filteredEvents);
    this.saveEvents(filteredEvents);
  }

  private saveEvents(events: CalendarEvent[]) {
    localStorage.setItem('calendar-events', JSON.stringify(events));
  }
}