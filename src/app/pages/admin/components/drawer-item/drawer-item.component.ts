import { Component, Input, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule, IconDefinition } from '@fortawesome/angular-fontawesome';



@Component({
  selector: 'app-drawer-item',
  standalone: true,
  imports: [FontAwesomeModule,RouterModule],
  templateUrl: './drawer-item.component.html',
  styles: ``
})
export class DrawerItemComponent {
  @Input() icon!:IconDefinition
  @Input() name!:string
  @Input() url!:string

}
