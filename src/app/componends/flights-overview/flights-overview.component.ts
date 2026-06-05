import { Component } from '@angular/core';
import { ServicesService } from '../../services/services.service';
import { SearchFilterComponent } from '../search-filter/search-filter.component';
import { FlightMapComponent } from '../flight-map/flight-map.component';
import { CommonModule, NgIf, LowerCasePipe } from '@angular/common';
import { HeaderComponent } from '../../header/header.component';

@Component({
  selector: 'app-flights-overview',
  imports: [SearchFilterComponent, FlightMapComponent, CommonModule, NgIf, LowerCasePipe, HeaderComponent],
  templateUrl: './flights-overview.component.html',
  styleUrl: './flights-overview.component.css'
})
export class FlightsOverviewComponent {
  total = 0;
  active = 0;
  delayed = 0;
  arrived = 0;
  allFlights: any[] = [];
  filteredFlights: any[] = [];
  selectedFlight: any = null;
  filterApplied = false;

  constructor(public serve: ServicesService) {}

  ngOnInit() {
    this.serve.getFlights().subscribe((data: any[]) => {
      this.allFlights = data;
      this.filteredFlights = [...data];
      this.total = data.length;
      this.active = data.filter(f => f.status === 'Active').length;
      this.delayed = data.filter(f => f.status === 'Delayed').length;
      this.arrived = data.filter(f => f.status === 'Arrived').length;
    });
  }

  onFiltered(flights: any[]) {
    this.filteredFlights = flights;
    this.selectedFlight = null;
    this.filterApplied = true;
  }

  onCleared() {
    this.filteredFlights = [...this.allFlights];
    this.selectedFlight = null;
    this.filterApplied = false;
  }

  onFlightSelected(flight: any) {
    this.selectedFlight = flight;
  }
}
