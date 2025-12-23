import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-donate',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="donate-container">
      <div class="container">
        <h1>Support Our Mission</h1>
        <p class="intro-text">Your generous donation helps us continue our important work in the community.</p>
        
        <!-- Donation Options -->
        <div class="donation-section">
          <div class="donation-amounts">
            <h2>Select Amount</h2>
            <div class="amount-grid">
              <button 
                *ngFor="let amount of presetAmounts" 
                class="amount-btn"
                [class.selected]="selectedAmount === amount"
                (click)="selectAmount(amount)"
              >
                ${'$'}{{ amount }}
              </button>
              <button 
                class="amount-btn custom"
                [class.selected]="isCustomAmount"
                (click)="selectCustomAmount()"
              >
                Other Amount
              </button>
            </div>
            
            <div class="custom-amount-input" *ngIf="isCustomAmount">
              <input 
                type="number" 
                [(ngModel)]="customAmount" 
                placeholder="Enter amount"
                min="1"
                class="custom-input"
              >
            </div>
            
            <!-- Donation Frequency -->
            <div class="frequency-section">
              <h3>Donation Frequency</h3>
              <div class="frequency-options">
                <label class="radio-option">
                  <input 
                    type="radio" 
                    name="frequency" 
                    value="one-time"
                    [(ngModel)]="donationFrequency"
                  >
                  <span>One-Time</span>
                </label>
                <label class="radio-option">
                  <input 
                    type="radio" 
                    name="frequency" 
                    value="monthly"
                    [(ngModel)]="donationFrequency"
                  >
                  <span>Monthly</span>
                </label>
                <label class="radio-option">
                  <input 
                    type="radio" 
                    name="frequency" 
                    value="yearly"
                    [(ngModel)]="donationFrequency"
                  >
                  <span>Yearly</span>
                </label>
              </div>
            </div>
          </div>
          
          <!-- Donor Information -->
          <div class="donor-info">
            <h2>Your Information</h2>
            <form (ngSubmit)="processDonation()" class="donor-form">
              <div class="form-group">
                <label>Full Name *</label>
                <input 
                  type="text" 
                  [(ngModel)]="donorInfo.name" 
                  name="name"
                  required
                  class="form-input"
                >
              </div>
              
              <div class="form-group">
                <label>Email *</label>
                <input 
                  type="email" 
                  [(ngModel)]="donorInfo.email" 
                  name="email"
                  required
                  class="form-input"
                >
              </div>
              
              <div class="form-group">
                <label>Phone</label>
                <input 
                  type="tel" 
                  [(ngModel)]="donorInfo.phone" 
                  name="phone"
                  class="form-input"
                >
              </div>
              
              <div class="form-group">
                <label>Address</label>
                <input 
                  type="text" 
                  [(ngModel)]="donorInfo.address" 
                  name="address"
                  class="form-input"
                >
              </div>
              
              <div class="form-group">
                <label class="checkbox-option">
                  <input 
                    type="checkbox" 
                    [(ngModel)]="donorInfo.anonymous" 
                    name="anonymous"
                  >
                  <span>Make this donation anonymous</span>
                </label>
              </div>
              
              <!-- Payment Method Selection -->
              <div class="payment-section">
                <h3>Payment Method</h3>
                <div class="payment-options">
                  <button type="button" class="payment-btn active">
                    <i class="icon">💳</i> Credit Card
                  </button>
                  <button type="button" class="payment-btn">
                    <i class="icon">🏦</i> PayPal
                  </button>
                  <button type="button" class="payment-btn">
                    <i class="icon">📱</i> Venmo
                  </button>
                </div>
                
                <!-- Credit Card Form (Placeholder) -->
                <div class="card-form">
                  <div class="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" class="form-input">
                  </div>
                  
                  <div class="form-row">
                    <div class="form-group">
                      <label>Expiry Date</label>
                      <input type="text" placeholder="MM/YY" class="form-input">
                    </div>
                    <div class="form-group">
                      <label>CVV</label>
                      <input type="text" placeholder="123" class="form-input">
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="donation-summary">
                <h3>Donation Summary</h3>
                <div class="summary-line">
                  <span>Amount:</span>
                  <span>${'$'}{{ getFinalAmount() }}</span>
                </div>
                <div class="summary-line">
                  <span>Frequency:</span>
                  <span>{{ donationFrequency }}</span>
                </div>
                <div class="summary-line total">
                  <span>Total:</span>
                  <span>${'$'}{{ getFinalAmount() }}</span>
                </div>
              </div>
              
              <button type="submit" class="donate-btn">
                Complete Donation
              </button>
              
              <p class="security-note">
                <i>🔒</i> Your donation is secure and encrypted. We use industry-standard SSL technology.
              </p>
            </form>
          </div>
        </div>
        
        <!-- Impact Section -->
        <div class="impact-section">
          <h2>Your Impact</h2>
          <div class="impact-cards">
            <div class="impact-card">
              <div class="impact-amount">$25</div>
              <p>Provides meals for 5 families</p>
            </div>
            <div class="impact-card">
              <div class="impact-amount">$50</div>
              <p>Supplies school materials for 10 children</p>
            </div>
            <div class="impact-card">
              <div class="impact-amount">$100</div>
              <p>Funds a workshop for 20 participants</p>
            </div>
            <div class="impact-card">
              <div class="impact-amount">$500</div>
              <p>Sponsors a community event</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .donate-container {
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
    
    .donation-section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      margin-bottom: 4rem;
    }
    
    .donation-amounts, .donor-info {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    h2 {
      color: #2c3e50;
      margin-bottom: 1.5rem;
    }
    
    h3 {
      color: #2c3e50;
      margin-bottom: 1rem;
      font-size: 1.1rem;
    }
    
    .amount-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-bottom: 2rem;
    }
    
    .amount-btn {
      padding: 1rem;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1.1rem;
      transition: all 0.3s;
    }
    
    .amount-btn:hover {
      border-color: #3498db;
    }
    
    .amount-btn.selected {
      background: #3498db;
      color: white;
      border-color: #3498db;
    }
    
    .amount-btn.custom {
      grid-column: span 3;
    }
    
    .custom-amount-input {
      margin-bottom: 2rem;
    }
    
    .custom-input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
    
    .frequency-section {
      margin-top: 2rem;
    }
    
    .frequency-options {
      display: flex;
      gap: 1rem;
    }
    
    .radio-option {
      display: flex;
      align-items: center;
      cursor: pointer;
      padding: 0.5rem 1rem;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      transition: all 0.3s;
    }
    
    .radio-option:hover {
      background: #f8f9fa;
    }
    
    .radio-option input {
      margin-right: 0.5rem;
    }
    
    .donor-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .form-group {
      display: flex;
      flex-direction: column;
    }
    
    .form-group label {
      color: #666;
      margin-bottom: 0.5rem;
    }
    
    .form-input {
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1rem;
    }
    
    .checkbox-option {
      display: flex;
      align-items: center;
      cursor: pointer;
    }
    
    .checkbox-option input {
      margin-right: 0.5rem;
    }
    
    .payment-section {
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid #e0e0e0;
    }
    
    .payment-options {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
    }
    
    .payment-btn {
      flex: 1;
      padding: 1rem;
      border: 1px solid #e0e0e0;
      background: white;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }
    
    .payment-btn:hover, .payment-btn.active {
      background: #3498db;
      color: white;
      border-color: #3498db;
    }
    
    .icon {
      font-size: 1.5rem;
    }
    
    .card-form {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 4px;
    }
    
    .donation-summary {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 4px;
      margin-top: 2rem;
    }
    
    .summary-line {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }
    
    .summary-line.total {
      font-weight: bold;
      font-size: 1.2rem;
      padding-top: 0.5rem;
      border-top: 1px solid #ddd;
    }
    
    .donate-btn {
      width: 100%;
      padding: 1rem;
      background: #27ae60;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1.2rem;
      cursor: pointer;
      transition: background 0.3s;
      margin-top: 2rem;
    }
    
    .donate-btn:hover {
      background: #229954;
    }
    
    .security-note {
      text-align: center;
      color: #666;
      margin-top: 1rem;
      font-size: 0.9rem;
    }
    
    .impact-section {
      text-align: center;
    }
    
    .impact-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
      margin-top: 2rem;
    }
    
    .impact-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .impact-amount {
      font-size: 2rem;
      font-weight: bold;
      color: #3498db;
      margin-bottom: 1rem;
    }
    
    @media (max-width: 768px) {
      .donation-section {
        grid-template-columns: 1fr;
      }
      
      .amount-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      
      .frequency-options {
        flex-direction: column;
      }
      
      .payment-options {
        flex-direction: column;
      }
    }
  `]
})
export class DonateComponent {
  presetAmounts = [25, 50, 100, 250, 500, 1000];
  selectedAmount: number = 50;
  isCustomAmount: boolean = false;
  customAmount: number = 0;
  donationFrequency: string = 'one-time';
  
  donorInfo = {
    name: '',
    email: '',
    phone: '',
    address: '',
    anonymous: false
  };
  
  selectAmount(amount: number) {
    this.selectedAmount = amount;
    this.isCustomAmount = false;
  }
  
  selectCustomAmount() {
    this.isCustomAmount = true;
    this.selectedAmount = 0;
  }
  
  getFinalAmount(): number {
    if (this.isCustomAmount) {
      return this.customAmount || 0;
    }
    return this.selectedAmount;
  }
  
  processDonation() {
    const donationData = {
      amount: this.getFinalAmount(),
      frequency: this.donationFrequency,
      donor: this.donorInfo
    };
    
    // In a real application, you would integrate with a payment processor like:
    // - Stripe
    // - PayPal
    // - Square
    // - Authorize.net
    
    console.log('Processing donation:', donationData);
    alert('Thank you for your donation! In a production environment, this would process through a secure payment gateway.');
  }
}