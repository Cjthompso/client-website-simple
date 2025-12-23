import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="about-container">
      <div class="container">
        <!-- Hero Section -->
        <div class="hero-section">
          <h1>About Our Organization</h1>
          <p class="lead">
            Dedicated to making a positive impact in our community through compassion, 
            action, and sustainable change.
          </p>
        </div>
        
        <!-- Mission & Vision -->
        <div class="mission-vision">
          <div class="mission-card">
            <h2>Our Mission</h2>
            <p>
              To empower individuals and strengthen communities through innovative programs, 
              compassionate service, and collaborative partnerships that address the most 
              pressing needs of our time.
            </p>
          </div>
          <div class="vision-card">
            <h2>Our Vision</h2>
            <p>
              A world where every person has the opportunity to thrive, where communities 
              are resilient and inclusive, and where collective action creates lasting 
              positive change.
            </p>
          </div>
        </div>
        
        <!-- Our Story -->
        <div class="story-section">
          <h2>Our Story</h2>
          <div class="story-content">
            <div class="story-text">
              <p>
                Founded in 2010, our organization began as a small group of passionate 
                individuals who saw a need in their community and decided to take action. 
                What started as weekend volunteer efforts has grown into a comprehensive 
                organization serving thousands of people each year.
              </p>
              <p>
                Over the past decade, we've expanded our programs to address education, 
                healthcare, food security, and economic empowerment. Our approach combines 
                direct service with advocacy and community organizing to create systemic change.
              </p>
              <p>
                Today, we work with over 50 partner organizations and have a network of 
                more than 1,000 active volunteers. Together, we're building stronger, 
                more equitable communities for all.
              </p>
            </div>
            <div class="story-stats">
              <div class="stat-card">
                <div class="stat-number">10,000+</div>
                <div class="stat-label">People Served</div>
              </div>
              <div class="stat-card">
                <div class="stat-number">50+</div>
                <div class="stat-label">Partner Organizations</div>
              </div>
              <div class="stat-card">
                <div class="stat-number">1,000+</div>
                <div class="stat-label">Active Volunteers</div>
              </div>
              <div class="stat-card">
                <div class="stat-number">14</div>
                <div class="stat-label">Years of Service</div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Values -->
        <div class="values-section">
          <h2>Our Core Values</h2>
          <div class="values-grid">
            <div class="value-card">
              <div class="value-icon">🤝</div>
              <h3>Compassion</h3>
              <p>We lead with empathy and understanding in all our interactions.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">⚖️</div>
              <h3>Equity</h3>
              <p>We work to eliminate barriers and create equal opportunities for all.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>We focus on long-term solutions that create lasting change.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">🤲</div>
              <h3>Collaboration</h3>
              <p>We believe in the power of partnerships and collective action.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>We embrace new ideas and approaches to solve complex challenges.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">✨</div>
              <h3>Integrity</h3>
              <p>We maintain the highest standards of honesty and transparency.</p>
            </div>
          </div>
        </div>
        
        <!-- Team Section -->
        <div class="team-section">
          <h2>Our Leadership Team</h2>
          <div class="team-grid">
            <div class="team-member">
              <div class="member-photo"></div>
              <h3>Jane Smith</h3>
              <p class="member-title">Executive Director</p>
              <p class="member-bio">
                With over 20 years of nonprofit experience, Jane leads our 
                organization with passion and strategic vision.
              </p>
            </div>
            <div class="team-member">
              <div class="member-photo"></div>
              <h3>Michael Johnson</h3>
              <p class="member-title">Program Director</p>
              <p class="member-bio">
                Michael oversees all program operations and ensures we're making 
                the maximum impact in our community.
              </p>
            </div>
            <div class="team-member">
              <div class="member-photo"></div>
              <h3>Sarah Williams</h3>
              <p class="member-title">Development Director</p>
              <p class="member-bio">
                Sarah leads our fundraising efforts and builds relationships with 
                donors and partners.
              </p>
            </div>
            <div class="team-member">
              <div class="member-photo"></div>
              <h3>David Brown</h3>
              <p class="member-title">Volunteer Coordinator</p>
              <p class="member-bio">
                David manages our volunteer program and ensures meaningful 
                engagement opportunities for all.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .about-container {
      padding: 4rem 0;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }
    
    .hero-section {
      text-align: center;
      margin-bottom: 4rem;
    }
    
    .hero-section h1 {
      font-size: 3rem;
      color: #2c3e50;
      margin-bottom: 1rem;
    }
    
    .lead {
      font-size: 1.3rem;
      color: #666;
      max-width: 800px;
      margin: 0 auto;
    }
    
    .mission-vision {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      margin-bottom: 4rem;
    }
    
    .mission-card, .vision-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }
    
    .mission-card h2, .vision-card h2 {
      margin-bottom: 1rem;
    }
    
    .story-section {
      background: #f8f9fa;
      padding: 3rem;
      border-radius: 8px;
      margin-bottom: 4rem;
    }
    
    .story-section h2 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 2rem;
      font-size: 2rem;
    }
    
    .story-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 3rem;
      align-items: center;
    }
    
    .story-text p {
      margin-bottom: 1rem;
      line-height: 1.6;
      color: #555;
    }
    
    .story-stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    
    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      text-align: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .stat-number {
      font-size: 2rem;
      font-weight: bold;
      color: #3498db;
    }
    
    .stat-label {
      color: #666;
      margin-top: 0.5rem;
    }
    
    .values-section {
      margin-bottom: 4rem;
    }
    
    .values-section h2 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 3rem;
      font-size: 2rem;
    }
    
    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    
    .value-card {
      text-align: center;
      padding: 2rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: transform 0.3s;
    }
    
    .value-card:hover {
      transform: translateY(-5px);
    }
    
    .value-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    
    .value-card h3 {
      color: #2c3e50;
      margin-bottom: 1rem;
    }
    
    .value-card p {
      color: #666;
    }
    
    .team-section h2 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 3rem;
      font-size: 2rem;
    }
    
    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }
    
    .team-member {
      text-align: center;
      padding: 1.5rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .member-photo {
      width: 120px;
      height: 120px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 50%;
      margin: 0 auto 1rem;
    }
    
    .team-member h3 {
      color: #2c3e50;
      margin-bottom: 0.5rem;
    }
    
    .member-title {
      color: #3498db;
      font-weight: bold;
      margin-bottom: 1rem;
    }
    
    .member-bio {
      color: #666;
      font-size: 0.9rem;
    }
    
    @media (max-width: 768px) {
      .hero-section h1 {
        font-size: 2rem;
      }
      
      .mission-vision {
        grid-template-columns: 1fr;
      }
      
      .story-content {
        grid-template-columns: 1fr;
      }
      
      .story-stats {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AboutComponent {
  // Component logic would go here
}
