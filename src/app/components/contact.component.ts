import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="contact-container">
      <div class="container">
        <h1>Get In Touch</h1>
        <p class="intro-text">We'd love to hear from you. Reach out with questions, feedback, or to learn how you can get involved.</p>
        
        <div class="contact-content">
          <!-- Contact Form -->
          <div class="contact-form-section">
            <h2>Send Us a Message</h2>
            <form (ngSubmit)="sendMessage()" class="contact-form">
              <div class="form-row">
                <div class="form-group">
                  <label>First Name *</label>
                  <input 
                    type="text" 
                    [(ngModel)]="contactForm.firstName" 
                    name="firstName"
                    required
                    class="form-input"
                  >
                </div>
                <div class="form-group">
                  <label>Last Name *</label>
                  <input 
                    type="text" 
                    [(ngModel)]="contactForm.lastName" 
                    name="lastName"
                    required
                    class="form-input"
                  >
                </div>
              </div>
              
              <div class="form-group">
                <label>Email Address *</label>
                <input 
                  type="email" 
                  [(ngModel)]="contactForm.email" 
                  name="email"
                  required
                  class="form-input"
                >
              </div>
              
              <div class="form-group">
                <label>Phone Number</label>
                <input 
                  type="tel" 
                  [(ngModel)]="contactForm.phone" 
                  name="phone"
                  class="form-input"
                >
              </div>
              
              <div class="form-group">
                <label>Subject *</label>
                <select 
                  [(ngModel)]="contactForm.subject" 
                  name="subject"
                  required
                  class="form-input"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="volunteer">Volunteer Opportunities</option>
                  <option value="donation">Donation Questions</option>
                  <option value="partnership">Partnership Proposal</option>
                  <option value="media">Media Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div class="form-group">
                <label>Message *</label>
                <textarea 
                  [(ngModel)]="contactForm.message" 
                  name="message"
                  required
                  rows="5"
                  class="form-input"
                ></textarea>
              </div>
              
              <button type="submit" class="submit-btn">Send Message</button>
              
              <div *ngIf="submitMessage" class="submit-message" [class.success]="submitSuccess">
                {{ submitMessage }}
              </div>
            </form>
          </div>
          
          <!-- Contact Information -->
          <div class="contact-info-section">
            <h2>Contact Information</h2>
            
            <div class="info-card">
              <div class="info-item">
                <div class="info-icon">📍</div>
                <div class="info-content">
                  <h3>Address</h3>
                  <p>123 Community Way<br>Cityville, ST 12345</p>
                </div>
              </div>
              
              <div class="info-item">
                <div class="info-icon">📞</div>
                <div class="info-content">
                  <h3>Phone</h3>
                  <p>(555) 123-4567</p>
                </div>
              </div>
              
              <div class="info-item">
                <div class="info-icon">✉️</div>
                <div class="info-content">
                  <h3>Email</h3>
                  <p>info&#64;organization.org</p>
                </div>
              </div>
              
              <div class="info-item">
                <div class="info-icon">🕒</div>
                <div class="info-content">
                  <h3>Office Hours</h3>
                  <p>Monday - Friday: 9:00 AM - 5:00 PM<br>
                  Saturday: 10:00 AM - 2:00 PM<br>
                  Sunday: Closed</p>
                </div>
              </div>
            </div>
            
            <!-- Social Media -->
            <div class="social-section">
              <h3>Follow Us</h3>
              <div class="social-links">
                <a href="#" class="social-link">Facebook</a>
                <a href="#" class="social-link">Twitter</a>
                <a href="#" class="social-link">Instagram</a>
                <a href="#" class="social-link">LinkedIn</a>
                <a href="#" class="social-link">YouTube</a>
              </div>
            </div>
            
            <!-- Map Placeholder -->
            <div class="map-section">
              <h3>Find Us</h3>
              <div class="map-placeholder">
                <p>Interactive Map</p>
                <p class="map-note">In production, integrate with Google Maps or similar service</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- FAQ Section -->
        <div class="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div class="faq-grid">
            <div class="faq-item">
              <h3>How can I volunteer?</h3>
              <p>We welcome volunteers! Fill out our contact form selecting "Volunteer Opportunities" or visit our Events page to see upcoming volunteer activities.</p>
            </div>
            <div class="faq-item">
              <h3>Are donations tax-deductible?</h3>
              <p>Yes, we are a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the extent allowed by law.</p>
            </div>
            <div class="faq-item">
              <h3>How are donations used?</h3>
              <p>90% of donations go directly to our programs. The remaining 10% covers administrative costs to keep our organization running efficiently.</p>
            </div>
            <div class="faq-item">
              <h3>Can I schedule a visit?</h3>
              <p>Absolutely! We love showing people our work. Contact us to schedule a tour of our facilities and learn more about our programs.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-container {
      padding: 4rem 0;
      background: #f8f9fa;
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
      margin-bottom: 1rem;
      font-size: 2.5rem;
    }
    
    .intro-text {
      text-align: center;
      font-size: 1.2rem;
      color: #666;
      margin-bottom: 3rem;
    }
    
    .contact-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 3rem;
      margin-bottom: 4rem;
    }
    
    .contact-form-section, .contact-info-section {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    h2 {
      color: #2c3e50;
      margin-bottom: 1.5rem;
    }
    
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    
    .form-group {
      display: flex;
      flex-direction: column;
    }
    
    .form-group label {
      color: #666;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }
    
    .form-input {
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }
    
    .form-input:focus {
      outline: none;
      border-color: #3498db;
    }
    
    textarea.form-input {
      resize: vertical;
      min-height: 120px;
    }
    
    .submit-btn {
      padding: 1rem 2rem;
      background: #3498db;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1.1rem;
      cursor: pointer;
      transition: background 0.3s;
    }
    
    .submit-btn:hover {
      background: #2980b9;
    }
    
    .submit-message {
      padding: 1rem;
      border-radius: 4px;
      text-align: center;
      margin-top: 1rem;
    }
    
    .submit-message.success {
      background: #d4edda;
      color: #155724;
    }
    
    .info-card {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    
    .info-item {
      display: flex;
      gap: 1rem;
    }
    
    .info-icon {
      font-size: 1.5rem;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #e3f2fd;
      border-radius: 50%;
    }
    
    .info-content h3 {
      color: #2c3e50;
      margin-bottom: 0.5rem;
      font-size: 1.1rem;
    }
    
    .info-content p {
      color: #666;
      line-height: 1.5;
    }
    
    .social-section {
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid #e0e0e0;
    }
    
    .social-section h3 {
      color: #2c3e50;
      margin-bottom: 1rem;
    }
    
    .social-links {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    
    .social-link {
      padding: 0.5rem 1rem;
      background: #3498db;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      transition: background 0.3s;
    }
    
    .social-link:hover {
      background: #2980b9;
    }
    
    .map-section {
      margin-top: 2rem;
    }
    
    .map-section h3 {
      color: #2c3e50;
      margin-bottom: 1rem;
    }
    
    .map-placeholder {
      background: #e0e0e0;
      height: 200px;
      border-radius: 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #666;
    }
    
    .map-note {
      font-size: 0.9rem;
      margin-top: 0.5rem;
    }
    
    .faq-section {
      background: white;
      padding: 3rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .faq-section h2 {
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .faq-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    
    .faq-item h3 {
      color: #3498db;
      margin-bottom: 0.5rem;
    }
    
    .faq-item p {
      color: #666;
      line-height: 1.6;
    }
    
    @media (max-width: 768px) {
      .contact-content {
        grid-template-columns: 1fr;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .social-links {
        justify-content: center;
      }
    }
  `]
})
export class ContactComponent {
  contactForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };
  
  submitMessage: string = '';
  submitSuccess: boolean = false;
  
  sendMessage() {
    // In a real application, you would send this to your backend
    console.log('Sending message:', this.contactForm);
    
    this.submitMessage = 'Thank you for your message! We\'ll get back to you within 24 hours.';
    this.submitSuccess = true;
    
    // Reset form
    this.contactForm = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
    
    // Clear message after 5 seconds
    setTimeout(() => {
      this.submitMessage = '';
    }, 5000);
  }
}
