import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-fruit-service',
  imports: [],
  templateUrl: './fruit-service.html',
  styleUrl: './fruit-service.css',
})
export class FruitService {
  fruits: string[] = [];
  httpClient = inject(HttpClient);

  addFruit(fruit: string) {
    this.fruits.push(fruit);
  }

  getFruit() {
    return this.fruits;
  }

}
