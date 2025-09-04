import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConversionPipe } from './conversion.pipe';

@Component({
  selector: 'app-pipe-practice',
  imports: [CommonModule, FormsModule, ConversionPipe],
  standalone: true,
  templateUrl: './pipe-practice.component.html',
  styleUrl: './pipe-practice.component.css'
})
export class PipePracticeComponent {
  username:any;
  date!:any;
  height!:number;
  miles!:number;
  amount!:number;

  onNameChange(event: any){
    const input = event.target as HTMLInputElement;
    const value = input.value;
    this.username = value;
  }

  onDateChange(event: any){
    const input = event.target as HTMLInputElement;
    const value = input.value;
    this.date = value;
  }
  onAmountChange(event: any){
    const input = event.target as HTMLInputElement;
    const value = input.value;
    this.amount = parseFloat(value);
  }
  onHeightChange(event: any){
    const input = event.target as HTMLInputElement;
    const value = input.value;
    this.height = parseFloat(value);
  }
  onMilesChange(event: any){
    const input = event.target as HTMLInputElement;
    const value = input.value;
    this.miles = parseFloat(value);
  }

}
