import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { DrawerComponent } from "../../pages/admin/components/drawer/drawer.component";
import { MobileDrawerComponent } from "../../pages/admin/components/mobile-drawer/mobile-drawer.component";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FontAwesomeModule, RouterModule, DrawerComponent, MobileDrawerComponent],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  isAdmin=true;
  isDrawerOpen=false
  faBars=faBars
  constructor(private router:Router){}
  ngOnInit(): void {
    this.router.events.subscribe((routerEvent) => {
      if (routerEvent instanceof NavigationEnd) {
        this.isAdmin=routerEvent.url.startsWith('/admin');
      }
    });
  }
  handleDrawerOpen(){
    this.isDrawerOpen=true
  }
  handleDrawerClose(){
    this.isDrawerOpen=false
  }
}
