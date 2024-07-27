import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Utils } from '../utils/utils';
import { Observable } from 'rxjs';
import { Location } from '../types/types';

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  constructor(private http: HttpClient) { }

  getLocations(): Observable<Location[]> {
    return this.http.get<Location[]>(Utils.SERVER_URL+'/locations');
  }
  addLocation(place :string): Observable<Location> {
    return this.http.post<Location>(Utils.SERVER_URL+'/locations', {place});
  }
  removeLocation(id :string): Observable<void> {
    return this.http.delete<void>(Utils.SERVER_URL+'/locations/'+id);
  }
}
