import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServicesService {

  constructor(public http:HttpClient) { }
getFlights(){
  return this.http.get<any[]>('assets/data/flights.json');
}

}
