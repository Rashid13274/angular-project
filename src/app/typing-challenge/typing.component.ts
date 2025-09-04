import { Component, OnInit } from "@angular/core";
import {FormsModule} from '@angular/forms'
import { CommonModule } from "@angular/common";
import { faker } from '@faker-js/faker';

@Component({
    selector: 'typing-challenge',
    standalone: true,
    imports:[FormsModule, CommonModule],
    templateUrl: './typing.component.html',
    styleUrl: './typing.component.css'
})

export class TypingChallengeComponent implements OnInit {
    userInput:string = '';
    randomSentence: string = '';
    // isSuccess: boolean  = false;

    someSentence = 'here is random text we are testing here !';
    constructor() { }

    ngOnInit(): void { 
        this.generateSentence();
    }

    generateSentence(): void {
        this.randomSentence  = faker.lorem.sentence();
        this.userInput = ''; // clear the userInput for new Sentence.
    }

    compare(letter:string, enteredCharacter:string): string{
        if(!enteredCharacter){
            return 'pending';
        }

        return letter === enteredCharacter ? 'correct': 'incorrect';
    }

    get isSuccess():boolean {
        return this.randomSentence === this.userInput;
    }







}