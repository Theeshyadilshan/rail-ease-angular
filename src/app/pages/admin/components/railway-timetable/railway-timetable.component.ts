import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { HlmInputDirective } from '@spartan-ng/ui-input-helm';
import {  faTrainSubway,faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconButtonComponent } from "../../../../components/icon-button/icon-button.component";
import { Location, Routes, TrainRoutes } from '../../../../types/types';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-railway-timetable',
  standalone: true,
  imports: [HlmInputDirective, FontAwesomeModule, IconButtonComponent,FormsModule],
  templateUrl: './railway-timetable.component.html',
  styles: ``
})
export class RailwayTimetableComponent {
  @ViewChild('timeInput') timeInput!: HTMLInputElement;

  @Output() onAddStation=new EventEmitter()
  @Output() onRemoveTrainRoute=new EventEmitter()
  @Output() onRemoveTrainStation=new EventEmitter()

  @Input() index=1;
  @Input() routeId!:string;
  @Input() trainStations:Routes[]=[];
  @Input() locations:Location[]=[];


  faRemove=faTrash
  faTrainSubway=faTrainSubway

  addStation(){
    this.onAddStation.emit(this.routeId)
  }
  removeTrainRoute(){
    this.onRemoveTrainRoute.emit(this.routeId)
  }
  removeTrainStation(id:string){
    console.log('clicked');
    
    this.onRemoveTrainStation.emit(id)
  }
  getLocationNameById(id:string){
    return this.locations.find(location=>location.id===id)?.place
  }
}
