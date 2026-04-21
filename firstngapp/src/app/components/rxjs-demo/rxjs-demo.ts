import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { debounce, debounceTime, filter, from, fromEvent, interval, map, of, take } from 'rxjs';
import { UserDetails } from '../user-details/user-details';

@Component({
  selector: 'app-rxjs-demo',
  imports: [UserDetails],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css',
})
export class RxjsDemo {
  @ViewChild('rxInput') inputEl!: ElementRef;
  ngOnInit() {
    var obs = of(1, 2, 3);
    obs.subscribe(data => console.log(data));

    var obs2 = from(['apple', 'banana', 'orange', 'grapes', 'chiku']);

    obs2.pipe(filter(f => f.includes('e'))).subscribe(item =>
      console.log('filtered item ' + item)
    )

    interval(1000).pipe(take(10))
      .subscribe((data) => console.log(data))
  }

  ngAfterViewInit() {
    fromEvent(this.inputEl.nativeElement, 'input')
      .pipe(debounceTime(500))
      .pipe(map((event) => this.inputEl.nativeElement.value))
      .subscribe(event => console.log(event));
  }

}
