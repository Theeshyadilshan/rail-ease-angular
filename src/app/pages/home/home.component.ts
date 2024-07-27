import { trigger, state, style, transition, animate } from '@angular/animations';
import { Component } from '@angular/core';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
import { FeaturesComponent } from "../../components/features/features.component";
import { RouterModule } from '@angular/router';


@Component({
    selector: 'app-home',
    standalone: true,
    templateUrl: './home.component.html',
    styleUrl: './home.component.css',
    animations: [
        trigger('fadeIn', [
            state('void', style({
                opacity: 0
            })),
            transition(':enter', [
                animate('1s ease-in', style({
                    opacity: 1
                }))
            ])
        ])
    ],
    imports: [HlmButtonDirective,RouterModule, FeaturesComponent]
})
export class HomeComponent {
  
}
