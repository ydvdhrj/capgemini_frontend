import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { of, Observable } from 'rxjs';
import { FruitService } from '../../services/fruit-service/fruit-service';

@Component({
  providers: [FruitService],
  selector: 'app-fruits',
  imports: [FormsModule],
  templateUrl: './fruits.html',
  styleUrl: './fruits.css',
})
export class Fruits {
  fruits: string[] = [];
  fruit = '';
  @ViewChild("fruitInput") el!: ElementRef;

  constructor(private fruitService: FruitService) { }

  addFruit() {
    console.log(this.el.nativeElement.value);
    this.fruits.push(this.fruit);
    this.fruit = '';
  }

  getFruit(): Observable<string[]> {
    // Observable<string[]> {}
    // return this.httpClient.get("http://localhost:3434/fruits")
    // return of<string[]>(this.fruits);
    return this.fruits;
  }

  setFruits(fruits: string[]) {
    this.fruits = [...fruits];
  }

  ngOnDestroy() {
    this.fruitService.fruits.push(...this.fruits);
  }
}
