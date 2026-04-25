
/*
consider a training program portal where there are 2 types of users "manager" and "trainee".
New trainings with fields training title, topic, maxtrainees, startdate, enddate, trainername, venue can be added only by manager.
Add button to be disable till the time required entries are not filled.
The trainees can see upcoming trainings.
Create a template driven form for adding the training. Also create a component to view the list of trainings upcoming.
Currnet Scope: You have to use routing in angular.
Login and checking for role of user for restricting the trainee to add new training can done if time permits.
*/
import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Training } from '../../services/training';



@Component({
  selector: 'app-training-form',
  imports: [FormsModule, JsonPipe],
  templateUrl: './training-form.html',
  styleUrl: './training-form.css',
})
export class TrainingForm {

  constructor(private formSerivce: Training) { }

  userRole: string = '';
  training = {
    "title": '',
    "topic": '',
    "maxtrainees": 0,
    "startDate": '',
    "endDate": '',
    "trainerName": '',
    "venue": ''
  }

  trainings = [this.training];

  onSubmit(trainingForm: any) {
    console.log("form submitted  :", this.training);
    this.formSerivce.trainingsArray.push(...this.trainings);
  }

  ngOnDestroy() {
  }

}
