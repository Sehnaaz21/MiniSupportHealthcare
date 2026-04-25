import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { Patient } from './pages/patient/patient';
import { Volunteer } from './pages/volunteer/volunteer';



export const routes: Routes = [
  { path: '', component: Home },
  { path: 'patient', component: Patient },
  { path: 'volunteer', component: Volunteer },
  { path: 'dashboard', component: Dashboard }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}