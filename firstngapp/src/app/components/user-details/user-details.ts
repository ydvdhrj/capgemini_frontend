import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
})
export class UserDetails {
  editMode = false;
  @Input() name = "default"
  @Input() age = 50
  @Input() address = "Bharat"
  @Input() gender = "male"
  @Input() viewMode = "card"

  @Input() set userObject(user: any) {
    if (user) {
      this.name = user.name;
      this.age = user.age;
      this.address = user.address;
      this.gender = user.gender;
      if (user.viewMode) this.viewMode = user.viewMode;
    }
  }

  @Output() onupdate = new EventEmitter<any>();

  informParent() {
    this.onupdate.emit({ name: this.name });
  }

  toggleEditMode() {
    this.editMode = !this.editMode
  }

  constructor() {
    console.log("calling from constructor")
    console.log(`from constructor ${this.name}, ${this.age}, ${this.address}, ${this.gender} `)

  }

}
