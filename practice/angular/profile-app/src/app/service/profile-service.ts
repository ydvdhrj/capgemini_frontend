import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  userProfiles: any[] = []

  httpClient = inject(HttpClient);
}
