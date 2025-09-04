import { Component, input, Input, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";


@Component({
    selector: 'test-page',
    standalone: true, 
    imports:[FormsModule, CommonModule],
    templateUrl:'./page.component.html',
    styleUrl:'./page.component.css'

})

export class PageComponent implements OnInit{

    ngOnInit(): void {  }
    @Input() pages: any = [];
}