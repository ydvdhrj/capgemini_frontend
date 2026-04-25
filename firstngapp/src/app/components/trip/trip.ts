import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-trip',
  imports: [JsonPipe, FormsModule],
  templateUrl: './trip.html',
  styleUrl: './trip.css',
})
export class Trip {
  globalCollapse = false;

  showAll() {
    this.globalCollapse = false;
  }
  collapseAll() {
    this.globalCollapse = true;
  }
  onSubmit(tripForm: any) {
    console.log("Form Submitted", this.trip);
    this.trips.push(this.trip);

  }
  trip = {
    "collapse": true, "tripid": 0, "title": "", "detail": "", toggleIndividualCollapse() {
      this.collapse = !this.collapse
    }
  }
  trips = [
    {
      "collapse": true,
      "tripid": 1,
      "title": "Delhi to Shimla",
      "detail": "on april 27 via charted bus we start our journey from Delhi at 8pm and in the morning 9am we will be at shimla, this is a 1 week trip in which we will explore 2 treks and few adventures activities.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    },
    {
      "collapse": true,
      "tripid": 2,
      "title": "Mumbai to Goa",
      "detail": "on may 15 via train we start our journey from Mumbai at 10pm and in the morning 8am we will be at Goa, this is a 5 days trip in which we will explore beaches and water sports.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    },
    {
      "collapse": true,
      "tripid": 3,
      "title": "Bangalore to Coorg",
      "detail": "on june 10 via personal car we start our journey from Bangalore at 6am and by 12pm we will be at Coorg, this is a weekend trip to enjoy the coffee plantations and waterfalls.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    },
    {
      "collapse": true,
      "tripid": 4,
      "title": "Delhi to Manali",
      "detail": "on july 5 via volvo bus we start our journey from Delhi at 5pm and next day morning 8am we will be at Manali, a 4 days trip experiencing snow activities and local culture.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    },
    {
      "collapse": true,
      "tripid": 5,
      "title": "Kolkata to Darjeeling",
      "detail": "on august 12 via overnight train we leave Kolkata at 8pm and arrive at New Jalpaiguri by 8am, heading towards Darjeeling for a 5-day trip covering tiger hill and historic tea estates.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    },
    {
      "collapse": true,
      "tripid": 6,
      "title": "Chennai to Ooty",
      "detail": "on september 20 via luxury sleeper bus we leave Chennai at 9pm and reach Ooty by 7am, a 3 days relaxing trip among the botanical gardens, lakes, and misty hills.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    },
    {
      "collapse": true,
      "tripid": 7,
      "title": "Pune to Lonavala",
      "detail": "on october 5 via personal car we start at 7am from Pune and reach Lonavala by 9am, it's a short 2 days weekend getaway highlighting the Karla caves and Tiger point.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    },
    {
      "collapse": true,
      "tripid": 8,
      "title": "Ahmedabad to Udaipur",
      "detail": "on november 18 we take an early morning bus from Ahmedabad at 6am to reach Udaipur by 12pm, embarking on a 4 days exploration of stunning palaces and romantic lakes.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    },
    {
      "collapse": true,
      "tripid": 9,
      "title": "Guwahati to Shillong",
      "detail": "on december 2 we hire a cab from Guwahati airport at 10am to reach Shillong by 1pm, planning a 6 days adventurous tour deep into Meghalaya to see living root bridges and serene waterfalls.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    },
    {
      "collapse": true,
      "tripid": 10,
      "title": "Hyderabad to Hampi",
      "detail": "on january 15 via overnight bus we depart Hyderabad at 9pm and arrive in Hampi by 6am, a 3 days historical expedition through the ancient ruins, unique boulder landscapes, and magnificent temples.",
      toggleIndividualCollapse() {
        this.collapse = !this.collapse
      }
    }
  ]


}
