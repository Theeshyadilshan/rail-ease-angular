import { Component, OnInit } from '@angular/core';
import { LocationService } from '../../services/location.service';
import { Location } from '../../types/types';
import { FormsModule } from '@angular/forms';
import { HlmInputDirective } from '@spartan-ng/ui-input-helm';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule, HlmInputDirective, HlmButtonDirective],
  templateUrl: './search.component.html',
  styles: ``,
})
export class SearchComponent implements OnInit {
  locations: Location[] = [];
  searchItem = {
    from: '',
    to: '',
    date: '',
  };
  searchItemError = {
    from: '',
    to: '',
    date: '',
  };
  error = '';
  constructor(private locationService: LocationService) {}
  hasError() {
    let error = false;
    this.searchItemError = { from: '', to: '', date: '' };
    if (this.searchItem.to === '') {
      this.searchItemError.to = 'Please select destination';
      error = true;
    }
    if (this.searchItem.from === '') {
      this.searchItemError.from = 'Please select Start location';
      error = true;
    }
    if (this.searchItem.date === '') {
      this.searchItemError.date = 'Please select date';
      error = true;
    }
    return error;
  }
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
  search() {
    if (this.hasError()) {
      return;
    }
    this.searchItemError = { from: '', to: '', date: '' };
  }
}
