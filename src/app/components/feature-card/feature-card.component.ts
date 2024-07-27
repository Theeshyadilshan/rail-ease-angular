import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-feature-card',
  standalone: true,
  imports: [],
  templateUrl: './feature-card.component.html',
  styles: ``
})
export class FeatureCardComponent {
  @Input()
  img!: string;
  @Input()
  title!: string;
  @Input()
  desc!: string;
}
