import { Routes } from '@angular/router';
import { TrainingForm } from './components/training-form/training-form';
import { UpcomingTrainings } from './components/upcoming-trainings/upcoming-trainings';

export const routes: Routes = [{ path: 'TrainingForm', component: TrainingForm }, { path: '', component: UpcomingTrainings }];
