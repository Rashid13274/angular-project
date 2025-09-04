import { Component, input, Input, OnInit } from "@angular/core";
import { AbstractControl, FormControl, FormGroup, FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { MathValidators } from "./class/math-validators";
import { delay, filter, scan } from "rxjs";

@Component({
    selector: 'app-mathform',
    standalone: true, 
    imports:[FormsModule, CommonModule, ReactiveFormsModule],
    templateUrl:'./equation.component.html',
    styleUrl:'./equation.component.css'

})

export class MathformComponent implements OnInit{
    secondsPerSoluation = 0;

    mathForm = new FormGroup({
        a: new FormControl(this.randomNumber()),
        b: new FormControl(this.randomNumber()),
        answer: new FormControl('')
    }, 
        [MathValidators.addition('answer', 'a', 'b')]
)
    constructor() { }

    ngOnInit() { 
        this.mathForm.statusChanges
        .pipe(
            filter(value => value === 'VALID'),
            delay(100),
            scan(
                acc =>{
                    return {
                        numberSolved: acc.numberSolved + 1,
                        startTime: acc.startTime
                    }
                },
                {numberSolved: 0, startTime: new Date()})
        )
        .subscribe(({ numberSolved, startTime}) =>{
            numberSolved++;
            this.secondsPerSoluation = 
            (new Date().getTime() - startTime.getTime())/numberSolved/ 1000;

            this.mathForm.setValue({
                a: this.randomNumber(),
                b: this.randomNumber(),
                answer:''
            })
        })

    }

    randomNumber(){
        return Math.floor(Math.random() * 10); 
    }
    
    get a (){
        return this.mathForm.value.a;
    }
}


