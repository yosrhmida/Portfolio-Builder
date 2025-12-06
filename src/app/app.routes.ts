import { Routes } from '@angular/router';
import { BuilderComponent } from './components/builder/builder';

export const routes: Routes = [
  { path:'', component: BuilderComponent },
  { path:'**', redirectTo:'' }
];
