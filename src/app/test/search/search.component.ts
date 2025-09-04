import { Component, EventEmitter, input, Input, OnInit, Output } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";


@Component({
    selector: 'test-search',
    standalone: true, 
    imports:[FormsModule, CommonModule],
    templateUrl:'./search.component.html',
    styleUrl:'./search.component.css'

})

export class SearchComponent implements OnInit{
    term = '';
    @Output() submitted  = new EventEmitter<string>();
    
    constructor( ) { };

    ngOnInit(): void {  }

    onInput(event: Event){
        const input = event.target as HTMLInputElement;
        if(input){
            this.term = input.value;
        }
    }

    onFormSubmit(event:Event){
        event.preventDefault();
        this.submitted.emit(this.term);
    }
}