import { Component, Input } from '@angular/core';

@Component({
  selector: 'basic-angular',
  imports: [],
  standalone: true,
  templateUrl: './basic.component.html',
//   styleUrl: './basic.component.css'
})
export class BasicComponent {
  @Input() username ='';
  @Input() imageUrl = '';
  @Input() content = '';
  @Input() title = '';
}