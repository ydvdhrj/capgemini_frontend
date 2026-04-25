import { Component } from '@angular/core';
import { Training } from '../../services/training';

@Component({
  selector: 'app-upcoming-trainings',
  imports: [],
  templateUrl: './upcoming-trainings.html',
  styleUrl: './upcoming-trainings.css',
})
export class UpcomingTrainings {
  trainingArray: any[] = [];
  today = Date.now();
  constructor(private formService: Training) {
    this.trainingArray = this.formService.trainingsArray;
  }

  isUpcoming(date: string | Date): boolean {
    return new Date(date).getTime() >= this.today;
  }
}
