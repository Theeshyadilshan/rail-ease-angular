import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMapMarkerAlt,faTrash } from '@fortawesome/free-solid-svg-icons';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';

import {
  BrnDialogContentDirective,
  BrnDialogTriggerDirective,
} from '@spartan-ng/ui-dialog-brain';
import {
  HlmDialogComponent,
  HlmDialogContentComponent,
  HlmDialogDescriptionDirective,
  HlmDialogFooterComponent,
  HlmDialogHeaderComponent,
  HlmDialogTitleDirective,
} from '@spartan-ng/ui-dialog-helm';
import { HlmInputDirective } from '@spartan-ng/ui-input-helm';
import { Location } from '../../../../types/types';
import { CapitalizeFirstDirective } from '../../../../directives/capitalize-first.directive';
import { LocationService } from '../../../../services/location.service';


@Component({
  selector: 'app-add-location-button',
  standalone: true,
  imports: [
    BrnDialogTriggerDirective,
    BrnDialogContentDirective,
    HlmButtonDirective,
    HlmDialogComponent,
    HlmDialogContentComponent,
    HlmDialogHeaderComponent,
    HlmDialogFooterComponent,
    HlmDialogTitleDirective,
    HlmDialogDescriptionDirective,
    HlmInputDirective,
    FontAwesomeModule,
    FormsModule,
    CapitalizeFirstDirective
  ],
  templateUrl: './add-location-button.component.html',
  styles: ``,
})
export class AddLocationButtonComponent {

  @Input() locations:Location[]=[]
  location=''
  error=''
  @Output() onAddLocation=new EventEmitter()
  faMapMarker = faMapMarkerAlt;
  faRemove=faTrash

  constructor(private locationService:LocationService){}

  addLocation(){
    // this.onAddLocation.emit({id:new Date().toISOString(),place:this.location})
    this.locationService.addLocation(this.location).subscribe({
      next:(location:Location)=>{
        this.locations.unshift(location)
      },
      error: (err: any) => {
        this.error = err.message || err;
        console.log(err);
      },
      complete: () => {
        console.log('Location added Successfully');
      }
    })
    this.location=''
  }
  removeLocation(id: string) {
    this.locationService.removeLocation(id).subscribe({
    error: (err: any) => {
      this.error = err.message || err;
    },
    complete: () => {
      const index = this.locations.findIndex(location => location.id === id);
        if (index !== -1) {
          this.locations.splice(index, 1); // Remove the item at the found index
        }
    }})

    }

  
}
