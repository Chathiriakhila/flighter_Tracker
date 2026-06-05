import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-flight-details',
  imports: [NgIf],
  templateUrl: './flight-details.component.html',
  styleUrl: './flight-details.component.css'
})
export class FlightDetailsComponent implements OnChanges {
  @Input() fltdetails: any;

  ngOnChanges(changes: SimpleChanges) {
    console.log(this.fltdetails);
  }
}
