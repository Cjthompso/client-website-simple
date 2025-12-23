import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component'
import { AboutComponent } from './components/about.component';
import { EventsComponent } from './components/events.component';
import { ContactComponent } from './components/contact.component';
import { DonateComponent } from './components/donate.component';
import { LoginComponent } from './admin/login.component';
import { DashboardComponent } from './admin/dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'events', component: EventsComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'donate', component: DonateComponent },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'admin', loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule) },
  { path: '**', redirectTo: '' }
];