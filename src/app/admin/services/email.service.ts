import { Injectable } from '@angular/core';
import { CalendarEvent } from '../model/events.model';

interface EmailData {
  to: string;
  subject: string;
  body: string;
  includeEvents?: boolean;
  events?: CalendarEvent[];
}

interface BulkEmailData {
  recipients: string[];
  subject: string;
  body: string;
  includeEvents?: boolean;
  events?: CalendarEvent[];
}

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  
  constructor() {}

  async sendEmail(data: EmailData): Promise<void> {
    // In a real application, this would call your backend API
    // which would use nodemailer to send emails via Gmail
    
    const settings = this.getGmailSettings();
    if (!settings.address || !settings.appPassword) {
      throw new Error('Gmail settings not configured');
    }

    // Format email body with events if included
    let fullBody = data.body;
    
    if (data.includeEvents && data.events && data.events.length > 0) {
      fullBody += '\n\n--- Upcoming Events ---\n';
      data.events.forEach(event => {
        fullBody += `\n${event.title}`;
        fullBody += `\nDate: ${new Date(event.date).toLocaleDateString()}`;
        fullBody += `\nTime: ${event.startTime} - ${event.endTime}`;
        if (event.location) {
          fullBody += `\nLocation: ${event.location}`;
        }
        fullBody += '\n';
      });
    }

    // This would be replaced with an actual API call
    console.log('Sending email:', {
      from: settings.address,
      to: data.to,
      subject: data.subject,
      body: fullBody
    });

    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => resolve(), 1000);
    });
  }

  async sendBulkEmails(data: BulkEmailData): Promise<void> {
    const promises = data.recipients.map(recipient => 
      this.sendEmail({
        to: recipient,
        subject: data.subject,
        body: data.body,
        includeEvents: data.includeEvents,
        events: data.events
      })
    );

    await Promise.all(promises);
  }

  private getGmailSettings() {
    const settings = localStorage.getItem('gmail-settings');
    if (settings) {
      return JSON.parse(settings);
    }
    return { address: '', appPassword: '' };
  }
}