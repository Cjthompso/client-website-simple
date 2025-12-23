import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, moveItemInArray, DragDropModule } from '@angular/cdk/drag-drop';
import { ReelsService, Reel } from '../../services/reels.service';
import { AuthService } from '../../services/auth.service';
import { EventService } from '../services/event.service';
import { EmailService } from '../services/email.service';
import { CalendarEvent } from '../model/events.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  providers: [EmailService],
  template: `dashboard.html`,
  styles: [`dashboard.css`]
})
export class DashboardComponent {
  // Tab control
  activeTab: 'reels' | 'events' | 'email' = 'reels';

  // Reels
  reels: Reel[] = [];
  newTitle = '';
  selectedFile: File | null = null;

  // Events
  events: CalendarEvent[] = [];
  newEvent: Partial<CalendarEvent> = {
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    location: '',
    category: ''
  };
  eventDate = '';

  // Email
  emailList: string[] = [];
  emailSubject = '';
  emailBody = '';
  includeLatestReel = false;
  includeEventCalendar = false;

  // Settings
  showSettings = false;
  newUsername = '';
  newPassword = '';
  gmailAddress = '';
  gmailAppPassword = '';

  constructor(
    private reelsService: ReelsService,
    private authService: AuthService,
    private eventService: EventService,
    private emailService: EmailService
  ) {
    this.loadData();
  }

  loadData() {
    this.loadReels();
    this.loadEvents();
    this.loadEmailSettings();
  }

  loadReels() {
    this.reels = this.reelsService.getReels();
  }

  loadEvents() {
    this.eventService.getEvents().subscribe(events => {
      this.events = events;
    });
  }

  loadEmailSettings() {
    const settings = localStorage.getItem('gmail-settings');
    if (settings) {
      const parsed = JSON.parse(settings);
      this.gmailAddress = parsed.address || '';
      this.gmailAppPassword = parsed.appPassword || '';
    }
  }

  // Reel methods
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.selectedFile = input.files[0];
      if (!this.newTitle) {
        this.newTitle = this.selectedFile.name.replace(/\.[^/.]+$/, '');
      }
    }
  }

  uploadReel() {
    if (this.selectedFile) {
      this.reelsService.addReel(this.selectedFile, this.newTitle);
      this.loadReels();
      this.newTitle = '';
      this.selectedFile = null;
    }
  }

  deleteReel(id: string) {
    if (confirm('Delete this reel?')) {
      this.reelsService.deleteReel(id);
      this.loadReels();
    }
  }

  toggleActive(id: string) {
    this.reelsService.toggleActive(id);
    this.loadReels();
  }

  drop(event: CdkDragDrop<Reel[]>) {
    moveItemInArray(this.reels, event.previousIndex, event.currentIndex);
    this.reelsService.reorder(this.reels);
  }

  // Event methods
  addEvent() {
    if (this.newEvent.title && this.eventDate) {
      const event: CalendarEvent = {
        id: this.generateId(),
        title: this.newEvent.title,
        description: this.newEvent.description || '',
        date: new Date(this.eventDate),
        startTime: this.newEvent.startTime || '',
        endTime: this.newEvent.endTime || '',
        location: this.newEvent.location,
        category: this.newEvent.category,
        color: '#007bff'
      };

      this.eventService.addEvent(event);
      this.resetEventForm();
    }
  }

  deleteEvent(id: string) {
    if (confirm('Delete this event?')) {
      this.eventService.deleteEvent(id);
    }
  }

  resetEventForm() {
    this.newEvent = {
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      location: '',
      category: ''
    };
    this.eventDate = '';
  }

  // Email methods
  onEmailListUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      const file = input.files[0];
      const reader = new FileReader();

      reader.onload = (e) => {
        const text = e.target?.result as string;
        // Parse emails from CSV or text file
        const emails = text.split(/[,\n]/)
          .map(email => email.trim())
          .filter(email => this.isValidEmail(email));

        this.emailList = [...new Set(emails)]; // Remove duplicates
      };

      reader.readAsText(file);
    }
  }

  isValidEmail(email: string): boolean {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  async sendTestEmail() {
    if (this.gmailAddress && this.emailSubject && this.emailBody) {
      try {
        await this.emailService.sendEmail({
          to: this.gmailAddress,
          subject: '[TEST] ' + this.emailSubject,
          body: this.emailBody,
          includeEvents: this.includeEventCalendar,
          events: this.events
        });
        alert('Test email sent successfully!');
      } catch (error) {
        alert('Failed to send test email. Check your Gmail settings.');
      }
    }
  }

  async sendEmailCampaign() {
    if (confirm(`Send email to ${this.emailList.length} recipients?`)) {
      try {
        await this.emailService.sendBulkEmails({
          recipients: this.emailList,
          subject: this.emailSubject,
          body: this.emailBody,
          includeEvents: this.includeEventCalendar,
          events: this.events
        });
        alert('Email campaign sent successfully!');
        this.resetEmailForm();
      } catch (error) {
        alert('Failed to send emails. Check your Gmail settings.');
      }
    }
  }

  resetEmailForm() {
    this.emailSubject = '';
    this.emailBody = '';
    this.includeLatestReel = false;
    this.includeEventCalendar = false;
  }

  // Settings methods
  saveSettings() {
    if (this.newUsername && this.newPassword) {
      this.authService.updateCredentials(this.newUsername, this.newPassword);
    }

    if (this.gmailAddress && this.gmailAppPassword) {
      localStorage.setItem('gmail-settings', JSON.stringify({
        address: this.gmailAddress,
        appPassword: this.gmailAppPassword
      }));
    }

    this.showSettings = false;
    alert('Settings saved successfully!');
  }

  logout() {
    this.authService.logout();
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}