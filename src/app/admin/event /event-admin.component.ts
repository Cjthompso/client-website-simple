import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CalendarEvent } from '../model/events.model';
import { EventService } from '../services/event.service';
import { MatFormField, MatFormFieldModule, MatLabel } from "@angular/material/form-field";
import { MatSelect, MatSelectModule } from "@angular/material/select";
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';


@Component({
  selector: 'app-event-admin',
  templateUrl: './event-admin.component.html',
  styleUrls: ['./event-admin.component.scss'],
  standalone: true,
   imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatTableModule,
    MatIconModule
  ],
})
export class EventAdminComponent implements OnInit {
  eventForm: FormGroup;
  events: CalendarEvent[] = [];
  editingEvent: CalendarEvent | null = null;

  constructor(
    private fb: FormBuilder,
    private eventService: EventService
  ) {
    this.eventForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      date: ['', Validators.required],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
      location: [''],
      category: [''],
      color: ['#3f51b5']
    });
  }

  ngOnInit() {
    this.eventService.getEvents().subscribe(events => {
      this.events = events;
    });
  }

  onSubmit() {
    if (this.eventForm.valid) {
      const formValue = this.eventForm.value;
      
      const event: CalendarEvent = {
        id: this.editingEvent ? this.editingEvent.id : this.generateId(),
        ...formValue,
        date: new Date(formValue.date)
      };

      if (this.editingEvent) {
        this.eventService.updateEvent(event);
        this.editingEvent = null;
      } else {
        this.eventService.addEvent(event);
      }

      this.eventForm.reset();
    }
  }

  editEvent(event: CalendarEvent) {
    this.editingEvent = event;
    this.eventForm.patchValue({
      ...event,
      date: this.formatDate(event.date)
    });
  }

  deleteEvent(eventId: string) {
    if (confirm('Are you sure you want to delete this event?')) {
      this.eventService.deleteEvent(eventId);
    }
  }

  cancelEdit() {
    this.editingEvent = null;
    this.eventForm.reset();
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private formatDate(date: Date): string {
    const d = new Date(date);
    const month = ('0' + (d.getMonth() + 1)).slice(-2);
    const day = ('0' + d.getDate()).slice(-2);
    return `${d.getFullYear()}-${month}-${day}`;
  }
}