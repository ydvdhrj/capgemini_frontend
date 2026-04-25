import { Component, ElementRef, Query, QueryList, signal, ViewChild, viewChild, ViewChildren } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserDetails } from './components/user-details/user-details';
import { truncatePipe } from './truncatePipe';
import { Highlight } from './highlight';
import { CdrParent } from './components/cdr-parent/cdr-parent';
import { RxjsDemo } from './components/rxjs-demo/rxjs-demo';
import { Pagination } from './components/pagination/pagination';
import { Trip } from './components/trip/trip';
import { Fruits } from './components/fruits/fruits';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserDetails, truncatePipe, Highlight, RxjsDemo, Pagination, Trip, Fruits],
  templateUrl: './app.html',
  // template: `
  // <h1> This is content of app component </h1>
  // `,
  styleUrl: './app.css'
})
export class App {
  protected title = 'firstngapp';
  fullTextToShow = false;

  description = "rextcyviubhnjklkm nnm,xchvjhbknlcyvkhjbn,sdf ekrjawkfns,d wfjalsegh sdkjfnkarhiwth s,cma lsjwoirjweoer jsfjalsfjwoirj o fisjfl lsfjslfjf nfsflasj flkasjfliawj odflsmfl slfjweijsl sk,f asfwj lsejflaejfiawejflsj ls  jflsj flfasjf ls loj ls ls jfalserj lsdjfals fjals fjalfjsdl ffjs fjslf ljas fjals fals f askfjawerjowjdglsd jAL'3RI "

  toggleFullText() {
    this.fullTextToShow = !this.fullTextToShow;
  }

  user = {
    name: `Dheeraj Yadav`,
    address: `Indore`,
    age: 21,
    phones: [3456789023, 1276598765]
  }
  users = [
    { name: `Anshul`, address: `Himachal`, age: 21, gender: `Male`, pic: `images/bulbon`, edit: true },
    { name: `Arjith`, address: `Delhi`, age: 23, gender: `Male`, pic: `images/bulbof`, edit: false },
    { name: `Priya`, address: `Bihar`, age: 20, gender: `Female`, pic: `images/bulbon`, edit: true },
  ]

  viewMode = 'card';

  onChangeView(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.viewMode = selectElement.value;
  }

  changeTitle() {
    this.title = "Changed Title"
  }

  parentAction(data: any) {
    console.log("parent has receiveed the data", data)
    for (let i = 0; i < this.users.length; i++) {
      if (this.users[i].name === data.name) {
        this.users.splice(i, 1);
        break;
      }
    }

  }

  @ViewChild(UserDetails) user0!: ElementRef;
  @ViewChild('user0') user00!: ElementRef;
  @ViewChildren('user0') list!: QueryList<UserDetails>;

  ngAfterViewInit() {
    console.log('after view init user0 is ', this.user0);
    this.list.forEach(user => console.log(user));
  }



}
