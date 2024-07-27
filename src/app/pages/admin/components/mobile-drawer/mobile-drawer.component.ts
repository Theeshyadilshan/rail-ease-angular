import { Component, EventEmitter, Input, Output } from '@angular/core';
import { faHome, faPen,faClose } from '@fortawesome/free-solid-svg-icons';
import { DrawerItemComponent } from "../drawer-item/drawer-item.component";
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-mobile-drawer',
  standalone: true,
  imports: [DrawerItemComponent,FontAwesomeModule],
  templateUrl: './mobile-drawer.component.html',
  styles: ``,
  animations: [
    trigger('drawerAnimation', [
      state('open', style({
        transform: 'translateX(0)'
      })),
      state('closed', style({
        transform: 'translateX(-100%)'
      })),
      transition('closed => open', [
        animate('300ms ease-in')
      ]),
      transition('open => closed', [
        animate('300ms ease-out')
      ])
    ])
  ]
  
})
export class MobileDrawerComponent {
  @Output() drawerEvent = new EventEmitter();
  @Input() isOpen!:boolean;
  faClose=faClose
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

  closeDrawer(){
    this.drawerEvent.emit()
  }
}
