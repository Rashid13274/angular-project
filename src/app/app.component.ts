import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardFormComponent } from './card-form/card-form.component';
import { InputComponent } from './input/input.component';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CardFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'credit-card';
}
