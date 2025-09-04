import { Component, input, Input, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { PageComponent } from "./pages/page.component";
import { SearchComponent } from "./search/search.component";
import { WsserviceService } from "../wsservice.service";


@Component({
    selector: 'app-test',
    standalone: true, 
    imports:[FormsModule, CommonModule, PageComponent, SearchComponent],
    templateUrl:'./test.component.html',
    styleUrl:'./test.component.css'

})

export class TestComponent implements OnInit{
    pages: any = [];
    constructor(private wsserviceService: WsserviceService) { }

    ngOnInit(): void {  }

    onTerm(term: string){
        const results = this.wsserviceService.search(term).subscribe((response:any) =>{
            this.pages = response.query.search;
        })
    }
}