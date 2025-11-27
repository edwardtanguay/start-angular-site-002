import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CapabilitiesComponent } from './pages/capabilities/capabilities.component';
import { WorkComponent } from './pages/work/work.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Studio | Home' },
  { path: 'capabilities', component: CapabilitiesComponent, title: 'Studio | Capabilities' },
  { path: 'work', component: WorkComponent, title: 'Studio | Work' },
  { path: 'contact', component: ContactComponent, title: 'Studio | Contact' },
  { path: '**', redirectTo: '' },
];
