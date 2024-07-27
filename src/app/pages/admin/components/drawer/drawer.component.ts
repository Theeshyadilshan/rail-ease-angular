import { Component } from '@angular/core';
import { DrawerItemComponent } from '../drawer-item/drawer-item.component';
import { faHome,faPen } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-drawer',
  standalone: true,
  templateUrl: './drawer.component.html',
  styles: ``,
  imports: [DrawerItemComponent],
})
export class DrawerComponent {
  drawerCards = [
    {
      icon: faHome,
      name: 'Dashboard',
      url:'dashboard'
    },
    {
      icon: faPen,
      name: 'Add',
      url:'add-train'
    },
  ];
}
