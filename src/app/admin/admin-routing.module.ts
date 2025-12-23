import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from '../admin/login.component';
import { DashboardComponent } from './dashboard/dashboard';
import { AuthGuard } from '../guards/auth.guard';
import { CalendarViewComponent } from '../components/calendar-view.component';
import { EventAdminComponent } from './event /event-admin.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'admin/events', component: EventAdminComponent },
  { path: 'calendar', component: CalendarViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}