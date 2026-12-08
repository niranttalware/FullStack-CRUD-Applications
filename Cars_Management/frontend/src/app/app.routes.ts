import { Routes } from '@angular/router';
import { CarListComponent } from './car-list/car-list.component';
import { CarFormComponent } from './car-form/car-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'cars', pathMatch: 'full' },
  { path: 'cars', component: CarListComponent },
  { path: 'cars/add', component: CarFormComponent },
  { path: 'cars/edit/:id', component: CarFormComponent },
  { path: '**', redirectTo: 'cars' },
];
