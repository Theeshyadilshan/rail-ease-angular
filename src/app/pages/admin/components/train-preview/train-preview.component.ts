import { Component,  Input } from '@angular/core';

@Component({
  selector: 'app-train-preview',
  standalone: true,
  imports: [],
  templateUrl: './train-preview.component.html',
  styles: ``
})
export class TrainPreviewComponent {
  @Input() seats: number = 4;
  @Input() coaches: number = 2;
  @Input() type: number = 3;

}
