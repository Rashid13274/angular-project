import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  standalone: true,
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  @Input() username ='';
  @Input() imageUrl = '';
  @Input() content = '';
  @Input() title = '';
}
