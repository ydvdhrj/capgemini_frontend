/*
consider a training program portal where there are 2 types of users "manager" and "trainee".
New trainings with fields training title, topic, maxtrainees, startdate, enddate, trainername, venue can be added only by manager.
Add button to be disable till the time required entries are not filled.
The trainees can see upcoming trainings.
Create a template driven form for adding the training. Also create a component to view the list of trainings upcoming.
Currnet Scope: You have to use routing in angular.
Login and checking for role of user for restricting the trainee to add new training can done if time permits.
*/
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink } from '@angular/router';
import { TrainingForm } from './components/training-form/training-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
