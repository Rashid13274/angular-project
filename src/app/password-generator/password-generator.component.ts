import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-password-generator',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './password-generator.component.html',
  styleUrl: './password-generator.component.css'
})
export class PasswordGeneratorComponent {
  newlyGeneratedPassword : string = '';
    isNumberClicked: boolean = false;
    isStringClicked: boolean = false;
    isCharacterClicked: boolean = false;
    passwordLen:number = 0;


    constructor() { }

    ngOnInit(): void {  }

    onInputChange(event:Event){
        const input = event.target as HTMLInputElement;
        const value = parseFloat(input.value);
        this.passwordLen = value;
    }

    onSpecialCharacterCheckBoxChange(){
        this.isCharacterClicked = !this.isCharacterClicked;
    }

    onStringCharacterCheckBoxChange(){
        this.isStringClicked = !this.isStringClicked;
    }

    onNumberCharacterCheckBoxChange(){
        this.isNumberClicked = !this.isNumberClicked
    }

    onSubmitClick(){
        this.newlyGeneratedPassword = '';
        
        const numberChar = '1234567890';
        const letter = 'abcdefghijklmopqrstuvwxyzABCDEFGHIJKLMOPQRSTUVWXYZ'
        const specialChar = '!@#$%^&*';
        // if passwordLen >= 3 then password combination have atleast one char in  all format.
        if(this.passwordLen >= 3){
            this.newlyGeneratedPassword += numberChar[Math.floor(Math.random() * numberChar.length)];
            this.newlyGeneratedPassword += letter[Math.floor(Math.random() * letter.length)];
            this.newlyGeneratedPassword += specialChar[Math.floor(Math.random() * specialChar.length)];
        }

        const combine =   numberChar + letter + specialChar;
        for(let i = this.newlyGeneratedPassword.length; i <= this.passwordLen; i++){
            this.newlyGeneratedPassword  += combine[Math.floor(Math.random() * combine.length)]; 
        }



    }
}