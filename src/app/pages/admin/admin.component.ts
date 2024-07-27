import { Component } from '@angular/core';
import { DrawerComponent } from "./components/drawer/drawer.component";
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-admin',
    standalone: true,
    templateUrl: './admin.component.html',
    styles: ``,
    imports: [DrawerComponent,RouterOutlet]
})
export class AdminComponent {

}
