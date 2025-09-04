import { Component, input, Input, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { WsserviceService } from "../wsservice.service";



@Component({
    selector: 'app-photo-fetching',
    standalone: true, 
    imports:[FormsModule, CommonModule],
    templateUrl:'./photo-fetching.component.html',
    styleUrl:'./photo-fetching.component.css'

})

export class PhotoFetchingComponent implements OnInit{
    imageUrl !: string;
    constructor(private wsserviceService: WsserviceService) { }

    ngOnInit(): void {  }

    onClick(){ 
        const results = this.wsserviceService.getPhoto().subscribe((response) =>{
            this.imageUrl = response.urls.regular;
        })
    }
}