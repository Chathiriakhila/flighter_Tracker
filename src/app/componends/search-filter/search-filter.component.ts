import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ServicesService } from '../../services/services.service';

@Component({
  selector: 'app-search-filter',
  imports: [ReactiveFormsModule],
  templateUrl: './search-filter.component.html',
  styleUrl: './search-filter.component.css',
})
export class SearchFilterComponent {
  @Output() filtered = new EventEmitter<any[]>();
  @Output() cleared  = new EventEmitter<void>();

  userform: any;
  private allFlights: any[] = [];

  constructor(public serve: ServicesService, public fb: FormBuilder) {}

  ngOnInit() {
    this.serve.getFlights().subscribe((data: any[]) => {
      this.allFlights = data;
    });
    this.userform = this.fb.group({
      Callsign: [''],
      status: [''],
      originAirport: [''],
      destinationAirport: ['']
    });
  }

  submit() {
    const { Callsign, status, originAirport, destinationAirport } = this.userform.value;
    const result = this.allFlights.filter(f => {
      const matchCallsign = !Callsign || f.callsign.toLowerCase().includes(Callsign.toLowerCase());
      const matchStatus   = !status   || f.status === status;
      const matchOrigin   = !originAirport      || f.origin.toLowerCase().includes(originAirport.toLowerCase());
      const matchDest     = !destinationAirport || f.destination.toLowerCase().includes(destinationAirport.toLowerCase());
      return matchCallsign && matchStatus && matchOrigin && matchDest;
    });
    this.filtered.emit(result);
    console.log(result,"llllllllllllll");
    
  }

  clear() {
    this.userform.reset({ Callsign: '', status: '', originAirport: '', destinationAirport: '' });
    this.cleared.emit();
  }
}
