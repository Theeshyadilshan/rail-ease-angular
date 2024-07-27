import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Utils } from '../utils/utils';
import { Response } from '../types/types';

@Injectable({
  providedIn: 'root'
})
export class TrainService {

  constructor(private http: HttpClient) { }

  addTrain(place :any): Observable<Response<any>> {
    return this.http.post<Response<any>>(Utils.SERVER_URL+'/trains', place);
  }
 
}
