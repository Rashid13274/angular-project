import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { DateFormControl } from '../date-form-control';
import { InputComponent } from '../input/input.component';
@Component({
  selector: 'app-card-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputComponent],
  templateUrl: './card-form.component.html',
  styleUrl: './card-form.component.css'
})
export class CardFormComponent implements OnInit {
  cardForm  = new FormGroup({
    name : new FormControl('', [Validators.required, Validators.minLength(3)] ),
    cardNumber : new FormControl('',
       [ Validators.required,
         Validators.minLength(16),
         Validators.maxLength(16),
        ]),
    expiration: new DateFormControl('', [
      Validators.required,
      Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/),
    ]),
    securityCode: new FormControl('',[
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(3)
      ]),
  })

  constructor(){
    console.log(this.cardForm.get('name'));
  }

  ngOnInit(): void {  }

  onSubmit(){
    console.log('Form is submitted');
  }

  onResetClick(){
    this.cardForm.reset();
  }




}
