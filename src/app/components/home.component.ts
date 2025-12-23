import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="home-container">
      <!-- Video Banner Section -->
      <section class="video-banner">
        <div class="video-container">
          <video autoplay muted loop playsinline>
            <source src="assets/videos/banner-video.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
          <div class="video-overlay">
            <h1>Welcome to Our Organization</h1>
            <p>Making a difference in our community</p>
            <button class="cta-button" (click)="scrollToNewsletter()">Join Our Newsletter</button>
          </div>
        </div>
      </section>
      
      <!-- Featured Content -->
      <section class="featured-section">
        <div class="container">
          <h2>What We Do</h2>
          <div class="feature-grid">
            <div class="feature-card">
              <h3>Community Support</h3>
              <p>Providing resources and assistance to those in need</p>
            </div>
            <div class="feature-card">
              <h3>Educational Programs</h3>
              <p>Empowering through knowledge and skills development</p>
            </div>
            <div class="feature-card">
              <h3>Volunteer Opportunities</h3>
              <p>Join us in making a positive impact</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Newsletter Signup -->
      <section class="newsletter-section" #newsletterSection>
        <div class="container">
          <div class="newsletter-box">
            <h2>Stay Updated</h2>
            <p>Subscribe to our newsletter for the latest news and events</p>
            <form (ngSubmit)="subscribeNewsletter()" class="newsletter-form">
              <input 
                type="email" 
                [(ngModel)]="email" 
                name="email"
                placeholder="Enter your email address" 
                required
                class="email-input"
              >
              <button type="submit" class="subscribe-btn">Subscribe</button>
            </form>
            <p *ngIf="subscriptionMessage" class="subscription-message" [class.success]="subscriptionSuccess">
              {{ subscriptionMessage }}
            </p>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      width: 100%;
    }
    
    .video-banner {
      position: relative;
      height: 70vh;
      overflow: hidden;
    }
    
    .video-container {
      position: relative;
      width: 100%;
      height: 100%;
    }
    
    video {
      position: absolute;
      top: 50%;
      left: 50%;
      min-width: 100%;
      min-height: 100%;
      width: auto;
      height: auto;
      transform: translateX(-50%) translateY(-50%);
      object-fit: cover;
    }
    
    .video-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: white;
      text-align: center;
      padding: 2rem;
    }
    
    .video-overlay h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    
    .video-overlay p {
      font-size: 1.5rem;
      margin-bottom: 2rem;
    }
    
    .cta-button {
      background: #3498db;
      color: white;
      border: none;
      padding: 1rem 2rem;
      font-size: 1.1rem;
      border-radius: 4px;
      cursor: pointer;
      transition: background 0.3s;
    }
    
    .cta-button:hover {
      background: #2980b9;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }
    
    .featured-section {
      padding: 4rem 0;
      background: #f8f9fa;
    }
    
    .featured-section h2 {
      text-align: center;
      font-size: 2.5rem;
      margin-bottom: 3rem;
      color: #2c3e50;
    }
    
    .feature-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    
    .feature-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      text-align: center;
      transition: transform 0.3s;
    }
    
    .feature-card:hover {
      transform: translateY(-5px);
    }
    
    .feature-card h3 {
      color: #800020;
      margin-bottom: 1rem;
    }
    
    .newsletter-section {
      padding: 4rem 0;
      background: linear-gradient(135deg, #800020 0%, #ae9402ff 100%);
    }
    
    .newsletter-box {
      background: white;
      padding: 3rem;
      border-radius: 8px;
      text-align: center;
      max-width: 600px;
      margin: 0 auto;
    }
    
    .newsletter-box h2 {
      color: #800020;
      margin-bottom: 1rem;
    }
    
    .newsletter-form {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
    }
    
    .email-input {
      flex: 1;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
    
    .subscribe-btn {
      background: #800020;
      color: white;
      border: none;
      padding: 0.75rem 2rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      transition: background 0.3s;
    }
    
    .subscribe-btn:hover {
      background: #FFD700;
    }
    
    .subscription-message {
      margin-top: 1rem;
      padding: 0.5rem;
      border-radius: 4px;
    }
    
    .subscription-message.success {
      color: #27ae60;
      background: #d4edda;
    }
    
    @media (max-width: 768px) {
      .video-overlay h1 {
        font-size: 2rem;
      }
      
      .video-overlay p {
        font-size: 1rem;
      }
      
      .newsletter-form {
        flex-direction: column;
      }
    }
  `]
})
export class HomeComponent {
  email: string = '';
  subscriptionMessage: string = '';
  subscriptionSuccess: boolean = false;
  
  subscribeNewsletter() {
    if (this.email) {
      // In a real application, you would send this to your backend
      console.log('Subscribing email:', this.email);
      this.subscriptionMessage = 'Thank you for subscribing!';
      this.subscriptionSuccess = true;
      this.email = '';
      
      // Clear message after 3 seconds
      setTimeout(() => {
        this.subscriptionMessage = '';
      }, 3000);
    }
  }
  
  scrollToNewsletter() {
    const element = document.querySelector('.newsletter-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
