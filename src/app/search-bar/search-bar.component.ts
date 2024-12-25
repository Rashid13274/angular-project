import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  imports: [],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css',
})
export class SearchBarComponent implements OnInit {
  term = '';
  @Output() submitted = new EventEmitter<string>();

  constructor() {}

  ngOnInit(): void {}

  onInput(event: any) {
    let input = event.target as HTMLInputElement;
    if (input) {
      this.term = input.value;
    }
  }

  OnFormSubmit(event: any) {
    event.preventDefault();
    this.submitted.emit(this.term);
  }
}
