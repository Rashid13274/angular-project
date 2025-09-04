import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css'
})
export class InputComponent implements OnInit {
  @Input() control!: FormControl;   // ✅ change AbstractControl → FormControl
  @Input() label!: string;

  constructor() {}

  ngOnInit(): void {}

  showErrors(): boolean {
    if (!this.control) return false;
    const { dirty, touched, errors } = this.control;
    return !!(dirty && touched && errors);
  }
}
