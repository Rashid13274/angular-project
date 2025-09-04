// app.component.ts
import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable, of, from, throwError, EMPTY, timer, Subject, BehaviorSubject } from 'rxjs';
import { 
  map, 
  catchError, 
  switchMap, 
  mergeMap, 
  delay, 
  tap, 
  startWith, 
  takeUntil,
  concatMap,
  filter,
  defaultIfEmpty
} from 'rxjs/operators';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

interface ApiResponse<T> {
  data: T;
  status: 'success' | 'error';
  message: string;
}

@Component({
  selector: 'app-of-observable',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './of-observable.component.html',
  styles: [`./of-observable.component.css`]
})
export class ofObservableComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  // Display properties
  basicResults: string[] = [];
  errorResult = 'Ready to test API fallback';
  conditionalResults: string[] = [];
  defaultResults: string[] = [];
  mockResults: User[] = [];
  configResults: string[] = [];
  transformResults: string[] = [];
  antiPatternResults: string[] = [];
  
  // State
  currentUserType: 'admin' | 'user' | 'guest' = 'admin';
  useMockData = false;

  ngOnInit() {
    console.log('Component initialized - demonstrating "of" operator');
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // 1. BASIC 'OF' OPERATOR USAGE
  demonstrateBasicOf() {
    this.basicResults = [];
    
    // Basic usage: Create observable from multiple values
    of('Hello', 'World', 42, true, { name: 'Angular' }).pipe(
      tap(value => console.log('Emitted:', value)),
      map(value => `Value: ${JSON.stringify(value)} (${typeof value})`),
      takeUntil(this.destroy$)
    ).subscribe(result => {
      this.basicResults.push(result);
    });

    // Single value
    of('Single Value').pipe(
      delay(500),
      takeUntil(this.destroy$)
    ).subscribe(result => {
      this.basicResults.push(`Delayed: ${result}`);
    });

    // Empty 'of' creates completed observable immediately
    of().pipe(
      startWith('Observable with no values'),
      defaultIfEmpty('Default value for empty observable'),
      takeUntil(this.destroy$)
    ).subscribe(result => {
      this.basicResults.push(result);
    });
  }

  // 2. ERROR HANDLING & FALLBACK VALUES
  demonstrateErrorFallback() {
    this.errorResult = 'Loading...';

    // Simulate API call that might fail
    this.simulateApiCall('users').pipe(
      catchError(error => {
        console.error('API Error:', error);
        // 'of' provides fallback data when API fails
        return of({
          data: [
            { id: 1, name: 'Offline User', email: 'offline@example.com', role: 'guest' as const }
          ],
          status: 'success' as const,
          message: 'Using cached/fallback data'
        });
      }),
      takeUntil(this.destroy$)
    ).subscribe(
      response => {
        this.errorResult = `Success: ${response.message} - Found ${response.data.length} users`;
      },
      error => {
        this.errorResult = `Unexpected Error: ${error.message}`;
      }
    );
  }

  private simulateApiCall(endpoint: string): Observable<ApiResponse<User[]>> {
    // Simulate random API failure
    const shouldFail = Math.random() > 0.3;
    
    return timer(1000).pipe(
      switchMap(() => {
        if (shouldFail) {
          return throwError(new Error(`API ${endpoint} is temporarily unavailable`));
        }
        return of({
          data: [
            { id: 1, name: 'John Doe', email: 'john@api.com', role: 'user' as const },
            { id: 2, name: 'Jane Smith', email: 'jane@api.com', role: 'admin' as const }
          ],
          status: 'success' as const,
          message: 'Data fetched successfully'
        });
      })
    );
  }

  // 3. CONDITIONAL DATA FLOW
  setUserType(type: 'admin' | 'user' | 'guest') {
    this.currentUserType = type;
  }

  demonstrateConditionalFlow() {
    this.conditionalResults = [];

    // Use 'of' to return different data based on conditions
    this.getUserPermissions(this.currentUserType).pipe(
      switchMap(permissions => {
        // Based on permissions, load different data
        if (permissions.includes('admin')) {
          return of('Admin Dashboard', 'User Management', 'System Settings', 'Analytics');
        } else if (permissions.includes('write')) {
          return of('User Dashboard', 'Create Content', 'My Profile');
        } else {
          return of('Limited Access', 'View Only Content');
        }
      }),
      takeUntil(this.destroy$)
    ).subscribe(menuItem => {
      this.conditionalResults.push(`📋 ${menuItem}`);
    });
  }

  private getUserPermissions(role: string): Observable<string[]> {
    // 'of' is perfect for returning static permission sets
    switch (role) {
      case 'admin':
        return of(['read', 'write', 'delete', 'admin']);
      case 'user':
        return of(['read', 'write']);
      case 'guest':
      default:
        return of(['read']);
    }
  }

  // 4. DEFAULT VALUES & EMPTY STATES
  demonstrateDefaultValues() {
    this.defaultResults = [];

    // Simulate getting user preferences that might be empty
    this.getUserPreferences().pipe(
      switchMap(prefs => {
        // If no preferences, use defaults with 'of'
        return prefs.length > 0 
          ? from(prefs) 
          : of('Default Theme: Light', 'Default Language: English', 'Default Notifications: On');
      }),
      takeUntil(this.destroy$)
    ).subscribe(preference => {
      this.defaultResults.push(`⚙️ ${preference}`);
    });
  }

  private getUserPreferences(): Observable<string[]> {
    // Randomly return empty preferences to demonstrate defaults
    const hasPrefs = Math.random() > 0.5;
    
    return of(hasPrefs ? [
      'Theme: Dark',
      'Language: Spanish', 
      'Notifications: Off'
    ] : []).pipe(delay(300));
  }

  // 5. TESTING & MOCKING DATA
  demonstrateMocking() {
    this.mockResults = [];

    const dataSource = this.useMockData 
      ? this.getMockUsers() 
      : this.getRealUsers();

    dataSource.pipe(
      takeUntil(this.destroy$)
    ).subscribe(users => {
      this.mockResults = users;
    });
  }

  private getMockUsers(): Observable<User[]> {
    // 'of' is perfect for mock data in testing
    return of([
      { id: 1, name: '🧪 Mock Admin', email: 'admin@mock.com', role: 'admin' },
      { id: 2, name: '🧪 Mock User', email: 'user@mock.com', role: 'user' },
      { id: 3, name: '🧪 Mock Guest', email: 'guest@mock.com', role: 'guest' }
    ]);
  }

  private getRealUsers(): Observable<User[]> {
    // Simulate real API call
    return timer(800).pipe(
      map(() => [
        { id: 1, name: '🌐 Real Admin', email: 'admin@real.com', role: 'admin' as const },
        { id: 2, name: '🌐 Real User', email: 'user@real.com', role: 'user' as const }
      ])
    );
  }

  // 6. CONFIGURATION & CONSTANTS
  demonstrateConfiguration() {
    this.configResults = [];

    // 'of' is excellent for app configuration
    this.getAppConfiguration().pipe(
      mergeMap(config => from(Object.entries(config))),
      map(([key, value]) => `${key}: ${value}`),
      takeUntil(this.destroy$)
    ).subscribe(configItem => {
      this.configResults.push(`⚙️ ${configItem}`);
    });
  }

  private getAppConfiguration(): Observable<Record<string, any>> {
    // Static configuration using 'of'
    return of({
      appName: 'Angular RxJS Demo',
      version: '1.0.0',
      apiUrl: 'https://api.example.com',
      enableLogging: true,
      maxRetries: 3,
      timeout: 5000,
      features: ['darkMode', 'notifications', 'analytics']
    });
  }

  // 7. DATA TRANSFORMATION WITH 'OF'
  demonstrateTransformation() {
    this.transformResults = [];

    // Using 'of' to create data for transformation pipeline
    of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).pipe(
      filter(n => n % 2 === 0),           // Even numbers only
      map(n => n * n),                    // Square them
      map(n => `Square: ${n}`),           // Format
      tap(result => console.log('Transformed:', result)),
      takeUntil(this.destroy$)
    ).subscribe(result => {
      this.transformResults.push(result);
    });

    // Transform object data
    of(
      { name: 'Apple', price: 1.20 },
      { name: 'Banana', price: 0.80 },
      { name: 'Orange', price: 1.50 }
    ).pipe(
      map(item => ({ 
        ...item, 
        formattedPrice: `$${item.price.toFixed(2)}`,
        category: 'Fruit'
      })),
      map(item => `${item.category}: ${item.name} - ${item.formattedPrice}`),
      delay(500),
      takeUntil(this.destroy$)
    ).subscribe(result => {
      this.transformResults.push(result);
    });
  }

  // 8. COMMON ANTI-PATTERNS
  demonstrateAntiPatterns() {
    this.antiPatternResults = [];

    // WRONG: Using 'of' with arrays
    this.antiPatternResults.push("WRONG: of([1,2,3]) emits the entire array as one value");
    
    // CORRECT: Use 'from' for arrays
    this.antiPatternResults.push("CORRECT: from([1,2,3]) emits each element separately");

    // WRONG: Using 'of' with promises
    this.antiPatternResults.push("WRONG: of(Promise.resolve('data')) emits a Promise object");
    
    // CORRECT: Convert promises properly
    this.antiPatternResults.push("CORRECT: from(Promise.resolve('data')) unwraps the promise");

    // WRONG: Overusing 'of' in complex flows
    this.antiPatternResults.push("WRONG: Nesting multiple 'of' calls creates unnecessary complexity");

    // WRONG: Using 'of' when you need EMPTY
    this.antiPatternResults.push("WRONG: Using 'of()' when you mean 'EMPTY' for no emissions");

    // Show correct usage
    setTimeout(() => {
      // Demonstrate correct 'from' usage
      from([1, 2, 3]).pipe(
        map(n => `Correct from() usage: ${n}`),
        takeUntil(this.destroy$)
      ).subscribe(result => {
        console.log(result);
      });

      // Demonstrate EMPTY vs of()
      EMPTY.pipe(
        startWith('EMPTY emits nothing'),
        defaultIfEmpty('This is the default for EMPTY'),
        takeUntil(this.destroy$)
      ).subscribe(result => {
        console.log('EMPTY result:', result);
      });
    }, 1000);
  }
}

/*
=== COMPREHENSIVE 'OF' OPERATOR GUIDE ===

WHAT IS 'OF'?
- Creates an Observable that emits the arguments you provide, then completes
- Synchronous emission - all values are emitted immediately
- Completes after emitting all values

BEST USE CASES:
1. ✅ Static/Known values
2. ✅ Error fallback data
3. ✅ Mock data for testing
4. ✅ Configuration constants
5. ✅ Conditional return values
6. ✅ Default values
7. ✅ Starting transformation chains

WHEN TO USE:
- You have known, static values to emit
- Need fallback data in error scenarios
- Creating mock data for testing
- Returning different static data based on conditions
- Providing default values when data is missing
- Starting a transformation pipeline with known values

WHEN TO AVOID:
- ❌ Working with arrays (use 'from' instead)
- ❌ Working with Promises (use 'from' or proper conversion)
- ❌ Need asynchronous behavior (use 'timer', 'interval', etc.)
- ❌ Need to emit nothing (use 'EMPTY' instead)
- ❌ Working with existing Observables
- ❌ Complex conditional logic (consider other operators)

COMMON PATTERNS:

1. Error Fallback:
   apiCall().pipe(
     catchError(() => of(fallbackData))
   )

2. Conditional Data:
   condition ? of(dataA) : of(dataB)

3. Mock Testing:
   const mockService = {
     getData: () => of(mockData)
   };

4. Default Values:
   dataSource.pipe(
     switchMap(data => data.length ? from(data) : of(defaultValue))
   )

ANTI-PATTERNS TO AVOID:

❌ of([1,2,3])        // Wrong: emits array as single value
✅ from([1,2,3])      // Correct: emits each element

❌ of(promise)        // Wrong: emits Promise object
✅ from(promise)      // Correct: unwraps promise

❌ of().pipe(...)     // Wrong: creates empty observable
✅ EMPTY.pipe(...)    // Correct: explicit empty observable

MEMORY CONSIDERATIONS:
- 'of' completes immediately, so no memory leaks
- Still use takeUntil() for consistency in components
- Values are held in memory until observable completes

TESTING WITH 'OF':
- Perfect for unit tests - predictable, synchronous
- Use for mocking service responses
- Great for testing error scenarios with fallback data
*/