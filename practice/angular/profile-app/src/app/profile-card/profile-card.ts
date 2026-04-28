import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../service/profile-service';

@Component({
  selector: 'app-profile-card',
  imports: [FormsModule],
  templateUrl: './profile-card.html',
  styleUrl: './profile-card.css',
})
export class ProfileCard {

  constructor(private profileService: ProfileService) { }

  userProfile = {
    username: '',
    role: '',
    avatarURL: '',
    likes: 0,
    addLike() {
      this.likes++;
    }
  };

  userProfiles: any[] = [];

  onSubmit() {
    // 1. Create a copy of the current form data
    const newProfile = { 
      ...this.userProfile,
      addLike: function() { this.likes++; }
    };

    // 2. Push the copied profile into the array
    this.userProfiles.push(newProfile);
    console.log("onsubmit : ", newProfile);

    // 3. Reset the form object for the next profile
    this.userProfile = {
      username: '',
      role: '',
      avatarURL: '',
      likes: 0,
      addLike() {
        this.likes++;
      }
    };
  }

  ngOnDestroy() {
    this.profileService.userProfiles.push(...this.userProfiles);
  }


}
