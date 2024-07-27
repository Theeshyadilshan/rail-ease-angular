import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmInputDirective } from '@spartan-ng/ui-input-helm';
import { HlmLabelDirective } from '@spartan-ng/ui-label-helm';
import { BrnSelectImports } from '@spartan-ng/ui-select-brain';
import { HlmSelectImports } from '@spartan-ng/ui-select-helm';
import { TrainPreviewComponent } from '../train-preview/train-preview.component';
import { AddLocationButtonComponent } from '../add-location-button/add-location-button.component';
import { Location, Response, TrainRoutes } from '../../../../types/types';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faRoad } from '@fortawesome/free-solid-svg-icons';
import { IconButtonComponent } from '../../../../components/icon-button/icon-button.component';
import { RailwayTimetableComponent } from '../railway-timetable/railway-timetable.component';
import { LocationService } from '../../../../services/location.service';
import { HttpClientModule } from '@angular/common/http';
import { TrainService } from '../../../../services/train.service';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
import { Utils } from '../../../../utils/utils';

interface TrainClass {
  coaches: string;
  seats: string;
  type: string;
  trainClass: string;
}
interface TrainDetails {
  name: string;
  price: string;
  firstClass: TrainClass;
  secondClass: TrainClass;
  thirdClass: TrainClass;
}

@Component({
  selector: 'app-train-add-form',
  standalone: true,
  imports: [
    HlmInputDirective,
    HlmLabelDirective,
    BrnSelectImports,
    HlmSelectImports,
    HlmButtonDirective,
    FormsModule,
    TrainPreviewComponent,
    AddLocationButtonComponent,
    FontAwesomeModule,
    IconButtonComponent,
    RailwayTimetableComponent,
  ],
  templateUrl: './train-add-form.component.html',
  styles: ``,
})
export class TrainAddFormComponent implements OnInit {
  faMap = faRoad;
  locations: Location[] = [];
  trainRoutes: TrainRoutes[] = [];
  trainDetails: TrainDetails = {
    name: '',
    price: '',
    firstClass: {
      coaches: '01',
      seats: '02',
      type: '2',
      trainClass: 'firstClass',
    },
    secondClass: {
      coaches: '01',
      seats: '02',
      type: '2',
      trainClass: 'secondClass',
    },
    thirdClass: {
      coaches: '01',
      seats: '02',
      type: '2',
      trainClass: 'thirdClass',
    },
  };
  error: string | undefined;
  constructor(
    private locationService: LocationService,
    private trainService: TrainService,
    private utils: Utils
  ) {}

  ngOnInit(): void {
    this.getLocations();
  }
  getLocations() {
    this.locationService.getLocations().subscribe({
      next: (data: Location[]) => {
        this.locations = data;
      },
      error: (err: any) => {
        this.error = err.message || err;
 
        
      },
      complete: () => {
        console.log('Location data retrieval complete.');
      },
    });
  }

  validateInput(event: Event, trainClass: keyof TrainDetails) {
    const inputElement = event.target as HTMLInputElement;
    const inputName = inputElement.name as keyof TrainClass;
    let value = parseInt(inputElement.value, 10);
    if (isNaN(value) || value < 1) {
      (this.trainDetails[trainClass] as TrainClass)[inputName] = '0';
      inputElement.value = '0';
    } else {
      (this.trainDetails[trainClass] as TrainClass)[inputName] =
        inputElement.value;
    }
  }
  addLocation(location: Location) {
    this.locations.unshift(location);
  }
  addTrainRoute() {
    this.trainRoutes.push({
      id: new Date().toISOString(),
      routes: [
        {
          id: new Date().toISOString(),
          from: {
            id: '',
            departureTime: '',
          },
          to: {
            id: '',
            arriveTime: '',
          },
          distance: '0',
        },
      ],
    });
  }
  addTrainStation(id: string) {
    const route = this.trainRoutes.find((route) => route.id === id);
    route?.routes.push({
      id: new Date().toISOString(),
      from: {
        id: '',
        departureTime: '',
      },
      to: {
        id: '',
        arriveTime: '',
      },
      distance: '0',
    });
  }
  removeTrainRoute(id: string) {
    this.trainRoutes = this.trainRoutes.filter((route) => route.id !== id);
  }
  removeTrainStation(id: string) {
    this.trainRoutes = this.trainRoutes
      .map((st) => {
        const filteredRoutes = st.routes.filter((route) => route.id !== id);
        return { ...st, routes: filteredRoutes } as TrainRoutes;
      })
      .filter((st) => st.routes.length > 0);
  }
  addTrain() {
    console.log({
      trainDetails: this.trainDetails,
      trainRoutes: this.trainRoutes,
    })
    this.trainService
      .addTrain({
        trainDetails: this.trainDetails,
        trainRoutes: this.trainRoutes,
      })
      .subscribe({
        next: (data: Response<any>) => {
          this.utils.showSuccessToast(data);
        },
        error: (err: any) => {
          this.utils.showErrorToast(err);
        },
        complete: () => {
          this.trainRoutes = [];
          this.trainDetails = {
            name: '',
            price: '',
            firstClass: {
              coaches: '01',
              seats: '02',
              type: '2',
              trainClass: 'firstClass',
            },
            secondClass: {
              coaches: '01',
              seats: '02',
              type: '2',
              trainClass: 'secondClass',
            },
            thirdClass: {
              coaches: '01',
              seats: '02',
              type: '2',
              trainClass: 'thirdClass',
            },
          };
        },
      });
  }
}
