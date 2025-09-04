import { Component, OnInit, ElementRef, ViewChild, OnDestroy } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { fromEvent, Observable, Subscription } from "rxjs";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";

@Component({
    selector: 'app-fromevent-observable',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './fromEventObservable.component.html',
    styleUrl: './fromEventObservable.component.css'
})
export class FromEventObservableComponent implements OnInit, OnDestroy {
    
    // ViewChild references to DOM elements
  @ViewChild('clickButton') clickButton!: ElementRef;
  @ViewChild('textInput') textInput!: ElementRef;
  @ViewChild('mouseArea') mouseArea!: ElementRef;
  @ViewChild('keyInput') keyInput!: ElementRef;

  // Component properties
  clickCount = 0;
  textLength = 0;
  currentText = '';
  mouseX = 0;
  mouseY = 0;
  lastKey = '';
  keyCode = 0;

  // Subscriptions array for cleanup
  private subscriptions: Subscription[] = [];

  constructor() { }

  ngOnInit(): void {
    // Wait for ViewChild to be ready
    setTimeout(() => {
      this.setupClickCounter();
      this.setupTextLength();
      this.setupMouseTracker();
      this.setupKeyLogger();
    });
  }

  ngOnDestroy(): void {
    // Clean up all subscriptions
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  // Example 1: Button Click Counter
  setupClickCounter(): void {
    // fromEvent creates Observable from button click events
    const clickObservable = fromEvent(this.clickButton.nativeElement, 'click');
    
    // map transforms each click event into an incremented count
    const clickCounterObservable = clickObservable.pipe(
      map(() => ++this.clickCount)  // Transform click event to count
    );

    // Subscribe to get the transformed values
    const subscription = clickCounterObservable.subscribe(count => {
      console.log(`Button clicked ${count} times`);
    });

    this.subscriptions.push(subscription);
  }

  // Example 2: Input Text Length
  setupTextLength(): void {
    // fromEvent captures input events
    const inputObservable = fromEvent(this.textInput.nativeElement, 'input');
    
    // map transforms the event to extract and process the text
    const textLengthObservable = inputObservable.pipe(
      map((event: any) => {
        const text = event.target.value;
        this.currentText = text;           // Store current text
        return text.length;                // Transform to length
      })
    );

    // Subscribe to get the text length
    const subscription = textLengthObservable.subscribe(length => {
      this.textLength = length;
      console.log(`Text length: ${length}`);
    });

    this.subscriptions.push(subscription);
  }

  // Example 3: Mouse Position Tracker
  setupMouseTracker(): void {
    // fromEvent captures mousemove events
    const mouseObservable = fromEvent(this.mouseArea.nativeElement, 'mousemove');
    
    // map transforms mouse event to coordinates object
    const mousePositionObservable = mouseObservable.pipe(
      map((event: any) => {
        const rect = this.mouseArea.nativeElement.getBoundingClientRect();
        return {
          x: Math.round(event.clientX - rect.left),  // Relative X position
          y: Math.round(event.clientY - rect.top)    // Relative Y position
        };
      })
    );

    // Subscribe to get mouse coordinates
    const subscription = mousePositionObservable.subscribe(coords => {
      this.mouseX = coords.x;
      this.mouseY = coords.y;
    });

    this.subscriptions.push(subscription);
  }

  // Example 4: Key Press Logger
  setupKeyLogger(): void {
    // fromEvent captures keydown events
    const keyObservable = fromEvent(this.keyInput.nativeElement, 'keydown');
    
    // map transforms keyboard event to key information
    const keyInfoObservable = keyObservable.pipe(
      map((event: any) => {
        return {
          key: event.key,           // The key pressed (e.g., 'a', 'Enter')
          keyCode: event.keyCode    // Numeric key code
        };
      })
    );

    // Subscribe to get key information
    const subscription = keyInfoObservable.subscribe(keyInfo => {
      this.lastKey = keyInfo.key;
      this.keyCode = keyInfo.keyCode;
      console.log(`Key pressed: ${keyInfo.key} (${keyInfo.keyCode})`);
    });

    this.subscriptions.push(subscription);
  }
}