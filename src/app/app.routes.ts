import { Routes } from '@angular/router';
import { FlightDetailsComponent } from './componends/flight-details/flight-details.component';
import { FlightMapComponent } from './componends/flight-map/flight-map.component';
import { FlightsOverviewComponent } from './componends/flights-overview/flights-overview.component';

export const routes: Routes = [
   { path: '', redirectTo: 'flight', pathMatch: 'full' },
  { path: 'flight', component: FlightsOverviewComponent }
];
