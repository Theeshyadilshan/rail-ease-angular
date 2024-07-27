import { Component, Input, Output } from '@angular/core';
import { FontAwesomeModule, IconDefinition } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-icon-button',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './icon-button.component.html',
  styles: ``
})
export class IconButtonComponent {
  @Input() icon!: IconDefinition;
  @Input() text!: string;

  
}
