import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { from, fromEvent, map, Observable, of } from "rxjs";

@Component({
    selector: 'app-observable',
    standalone: true, 
    imports: [FormsModule, CommonModule],
    templateUrl: './basic-observable.component.html',
    styleUrl: './basic-observable.component.css'
})
export class ObservableComponent implements OnInit {
    data: any = [];
    arr1 = [1,2,3,4,5];
    arr2 = [6,7,8,9,10];
    str = 'some random string';
    
    constructor() { }
    
    ngOnInit(): void {
    }
    
    // CREATE AN OBSERVABLE
    // myobservable = new Observable((observer) => {
        //  =============== ex-1 ======================================================= //

        // observer.next([1, 2, 3, 4, 5, 6, 7]);
        // observer.complete(); // Don't forget to complete the observable
        //  =============== ex-2 ======================================================= //
        // observer.next(1);
        // observer.next(2);
        // observer.next(3);
        // observer.next(4);
        // observer.next(5);
        // })
        
        //  =============== ex -3 ======================================================= //

    // CREATE AN OBSERVABLE
    // myobservable = new Observable((anything) =>{
    //     setTimeout(() => { anything.next(1)}, 1000);
    //     setTimeout(() => { anything.next(2)}, 2000);
    //     setTimeout(() => { anything.next(3)}, 3000);
    //     setTimeout(() => { anything.next(4)}, 4000);
    //     setTimeout(() => { anything.next(5)}, 5000);
    // })
    

        //  =============== Of Operator ======================================================= //
        // myobservable = of(this.arr1, this.arr2, this.str, 10, 20, true, 'print');

        //  =============== from operator ======================================================= //

        // myobservable = from(this.arr1);
        myobservable = from(this.str);




    GetAsyncData() {
        // OBSERVER
        this.myobservable.subscribe((val: any) => {
            // this.data = val;
            this.data.push(val);
        })
    }
    
    // Performance optimization for *ngFor
    trackByFn(index: number, item: any): number {
        return index;
    }

    
}