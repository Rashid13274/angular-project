// app.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subject, BehaviorSubject, of, from, interval, timer, throwError } from 'rxjs';
import { 
  map, 
  filter, 
  debounceTime, 
  distinctUntilChanged, 
  switchMap, 
  mergeMap, 
  concatMap, 
  exhaustMap,
  catchError, 
  retry, 
  takeUntil, 
  startWith, 
  combineLatest,
  withLatestFrom,
  share,
  shareReplay,
  tap,
  finalize,
  combineLatestWith
} from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiResponse {
  data: any;
  status: string;
}

interface Settings {
  theme: string;
  notifications: boolean;
}

@Component({
  selector: 'app-rxjs-operators',
    standalone: true,
    imports: [CommonModule, FormsModule],
  templateUrl: './rxjs-operator-basic.component.html',
  styleUrls: ['./rxjs-operator-basic.component.css']
})
export class RxjsOperatorBasicComponent implements OnInit, OnDestroy {
  // Subjects for managing streams
  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();
  private userSubject = new BehaviorSubject<User>({ id: 1, name: 'John Doe', email: 'john@example.com' });
  private settingsSubject = new BehaviorSubject<any>({ theme: 'dark', notifications: true });

  // Display properties
  searchResults: User[] = [];
  httpResults: string[] = [];
  apiStatus = 'Ready';
  errorMessage = '';
  combinedData = '';
  sharedDataCalls = 0;

  // Simulated data
  private mockUsers: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com' }
  ];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.setupSearch();
    this.setupDataCombination();
  }

  ngOnDestroy() {
    // CRITICAL: Always clean up subscriptions
    this.destroy$.next();
    this.destroy$.complete();
  }

  // 1. SEARCH IMPLEMENTATION
  private setupSearch() {
    this.searchSubject.pipe(
      debounceTime(300),        // Wait 300ms after user stops typing
      distinctUntilChanged(),   // Only emit if value changed
      map(term => term.toLowerCase().trim()),
      filter(term => term.length > 0), // Only search if term exists
      switchMap(term => this.searchUsers(term)), // Cancel previous search
      takeUntil(this.destroy$)  // Prevent memory leaks
    ).subscribe(results => {
      this.searchResults = results;
    });
  }

  onSearchInput(event: any) {
    this.searchSubject.next(event.target.value);
  }

  private searchUsers(term: string): Observable<User[]> {
    // Simulate API delay
    return timer(200).pipe(
      map(() => this.mockUsers.filter(user => 
        user.name.toLowerCase().includes(term) || 
        user.email.toLowerCase().includes(term)
      ))
    );
  }

  // 2. HTTP REQUEST STRATEGIES

  // switchMap: Cancels previous request (BEST for search/navigation)
  demonstrateSwitchMap() {
    this.httpResults = [];
    from([1, 2, 3]).pipe(
      switchMap(id => this.simulateApiCall(`switchMap-${id}`)),
      takeUntil(this.destroy$)
    ).subscribe(result => {
      this.httpResults.push(result);
    });
    // Only the last request (id=3) will complete
  }

  // mergeMap: Runs requests in parallel (BEST for independent operations)
  demonstrateMergeMap() {
    this.httpResults = [];
    from([1, 2, 3]).pipe(
      mergeMap(id => this.simulateApiCall(`mergeMap-${id}`)),
      takeUntil(this.destroy$)
    ).subscribe(result => {
      this.httpResults.push(result);
    });
    // All requests run in parallel, results may arrive out of order
  }

  // concatMap: Runs requests sequentially (BEST for ordered operations)
  demonstrateConcatMap() {
    this.httpResults = [];
    from([1, 2, 3]).pipe(
      concatMap(id => this.simulateApiCall(`concatMap-${id}`)),
      takeUntil(this.destroy$)
    ).subscribe(result => {
      this.httpResults.push(result);
    });
    // Requests run one after another in order
  }

  // exhaustMap: Ignores new requests while one is active (BEST for form submissions)
  demonstrateExhaustMap() {
    this.httpResults = [];
    from([1, 2, 3]).pipe(
      exhaustMap(id => this.simulateApiCall(`exhaustMap-${id}`)),
      takeUntil(this.destroy$)
    ).subscribe(result => {
      this.httpResults.push(result);
    });
    // Only the first request (id=1) will execute
  }

  private simulateApiCall(data: string): Observable<string> {
    return timer(1000).pipe(
      map(() => `Response: ${data} at ${new Date().toLocaleTimeString()}`)
    );
  }

  // 3. ERROR HANDLING
  demonstrateErrorHandling() {
    this.apiStatus = 'Loading...';
    this.errorMessage = '';

    this.simulateErrorApi().pipe(
      retry(2), // Retry failed requests 2 times
      catchError(error => {
        this.errorMessage = error.message;
        return of('Fallback data'); // Provide fallback
      }),
      finalize(() => {
        // Always runs, like finally
        console.log('Request completed');
      }),
      takeUntil(this.destroy$)
    ).subscribe(
      result => {
        this.apiStatus = `Success: ${result}`;
      },
      error => {
        this.apiStatus = `Error: ${error.message}`;
      }
    );
  }

  private simulateErrorApi(): Observable<string> {
    return timer(1000).pipe(
      switchMap(() => throwError(new Error('API temporarily unavailable')))
    );
  }

  // 4. DATA COMBINATION
 private setupDataCombination() {
  this.userSubject.pipe(
    combineLatestWith(this.settingsSubject),
    map(([user, settings]: [User, Settings]) => ({
      user,
      settings,
      displayName: `${user.name} (${settings.theme} theme)`
    })),
    takeUntil(this.destroy$)
  ).subscribe((combined) => {
    this.combinedData = JSON.stringify(combined, null, 2);
  });
}

  demonstrateCombineLatest() {
    // Update user data
    this.userSubject.next({
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com'
    });

    // Update settings
    setTimeout(() => {
      this.settingsSubject.next({
        theme: 'light',
        notifications: false
      });
    }, 1000);
  }

  // 5. SHARING AND MEMORY MANAGEMENT
  demonstrateSharing() {
    this.sharedDataCalls = 0;

    const expensiveOperation$ = timer(1000).pipe(
      tap(() => {
        this.sharedDataCalls++;
        console.log('Expensive operation executed');
      }),
      map(() => 'Expensive data'),
      shareReplay(1) // Cache the result for subsequent subscribers
    );

    // Multiple subscriptions to the same shared observable
    expensiveOperation$.subscribe(data => console.log('Subscriber 1:', data));
    expensiveOperation$.subscribe(data => console.log('Subscriber 2:', data));
    expensiveOperation$.subscribe(data => console.log('Subscriber 3:', data));
    
    // Only one API call is made, result is shared
  }
}

// USAGE GUIDELINES AND BEST PRACTICES:

/* 
1. TRANSFORMATION OPERATORS:
   - map(): Transform data. Use for simple transformations.
   - filter(): Remove unwanted emissions. Use for conditional data.
   - tap(): Side effects, debugging. Avoid for data transformation.

2. FLATTENING OPERATORS:
   - switchMap(): Cancel previous, use for search/navigation
   - mergeMap(): Parallel execution, use for independent operations  
   - concatMap(): Sequential execution, use for ordered operations
   - exhaustMap(): Ignore new while busy, use for form submissions

3. TIMING OPERATORS:
   - debounceTime(): Wait for pause, use for search inputs
   - throttleTime(): Limit frequency, use for scroll/resize events
   - delay(): Add delay, use for UX improvements

4. COMBINATION OPERATORS:
   - combineLatest(): Use when you need latest from all sources
   - merge(): Combine multiple streams, use for event handling
   - withLatestFrom(): Trigger with latest from other stream

5. ERROR HANDLING:
   - catchError(): Always use for HTTP requests
   - retry(): Use sparingly, mainly for network errors
   - retryWhen(): Use for more complex retry logic

6. UTILITY OPERATORS:
   - share(): Share observable execution
   - shareReplay(): Cache and replay emissions
   - takeUntil(): ALWAYS use to prevent memory leaks
   - startWith(): Provide initial value

COMMON MISTAKES TO AVOID:
- Not unsubscribing (memory leaks)
- Using nested subscriptions instead of operators
- Overusing retry for server errors
- Using switchMap for critical operations
- Not handling errors in HTTP requests
- Creating observables inside operators
*/