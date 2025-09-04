import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-basic-of-pagination',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './basic-of-pagination.component.html',
  styleUrl: './basic-of-pagination.component.css'
})
export class BasicOfPaginationComponent {

  currentPage = 0;
  images  = [
    {
    title: 'At the Beach', 
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVhY2h8ZW58MHx8MHx8fDA%3D'
    },
    {
    title: 'At the Forest', 
    url: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJlYWNofGVufDB8fDB8fHww'
    },
    {
    title: 'At the Sea', 
    url:'https://images.unsplash.com/photo-1509233725247-49e657c54213?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGJlYWNofGVufDB8fDB8fHww'
    },
    {
    title: 'At the River', 
    url:'https://images.unsplash.com/photo-1520454974749-611b7248ffdb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fGJlYWNofGVufDB8fDB8fHww'
    },
    {
    title: 'At the Jungle', 
    url:'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJlYWNofGVufDB8fDB8fHww'
    },
    {
      title: 'At the Beach', 
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVhY2h8ZW58MHx8MHx8fDA%3D'
      }
  ]

  windowIndex(index: number){
    return Math.floor(this.currentPage - index) < 4;
  }

  goToPrevPage() {
    this.currentPage = Math.max(0, this.currentPage - 1);
  }

  goToNextPage() {
    this.currentPage = Math.min(this.images.length - 1, this.currentPage + 1);
  }
}
