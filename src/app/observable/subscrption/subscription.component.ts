// app.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { 
  Observable, 
  Subject, 
  BehaviorSubject, 
  Subscription, 
  interval, 
  timer, 
  fromEvent, 
  of,
  merge
} from 'rxjs';
import { 
  map, 
  filter, 
  debounceTime, 
  distinctUntilChanged, 
  switchMap, 
  takeUntil,
  tap,
  catchError,
  finalize
} from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Interface for our data models
interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

interface NotificationMessage {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
}

@Component({
  selector: 'app-subscription',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: `./subscription.component.html`,
  styleUrl: `./subscription.component.css`
})
export class SubscriptionComponent implements OnInit, OnDestroy {

  // ========================================
  // SUBSCRIPTION MANAGEMENT PROPERTIES
  // ========================================
  
  // Individual subscription references for manual management
  private basicTimerSubscription: Subscription | null = null;
  private searchSubscription: Subscription | null = null;
  
  // Container for multiple subscriptions - BETTER APPROACH
  private subscriptions = new Subscription();
  
  // Subject for takeUntil pattern - BEST APPROACH
  private destroy$ = new Subject<void>();
  
  // Arrays to track different types of subscriptions for demonstration
   leakedSubscriptions: Subscription[] = [];
    safeSubscriptions: Subscription[] = [];
  
  // ========================================
  // DATA PROPERTIES FOR UI
  // ========================================
  
  // Basic timer demonstration
  basicTimerValue = 0;
  basicTimerStatus = 'Stopped';
  
  // HTTP request demonstration
  users: User[] = [];
  isLoading = false;
  httpError = '';
  
  // Search functionality
  private searchSubject = new Subject<string>();
  currentSearchTerm = '';
  searchResults: User[] = [];
  
  // Multiple timers demonstration
  timer1Value = 0;
  timer2Value = 0;
  timer3Value = 0;
  
  // Notification system using Subjects
  private notificationSubject = new BehaviorSubject<NotificationMessage[]>([]);
  notifications: NotificationMessage[] = [];
  
  // Cleanup patterns demonstration
  cleanupResults: string[] = [];
  
  // Mock data for demonstrations
  private mockUsers: User[] = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', isActive: true },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', isActive: false },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', isActive: true },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', isActive: true },
    { id: 5, name: 'Edward Norton', email: 'edward@example.com', isActive: false }
  ];

  constructor(private http: HttpClient) {}

  // ========================================
  // LIFECYCLE HOOKS
  // ========================================
  
  ngOnInit() {
    console.log('🚀 Component initialized - setting up subscriptions');
    
    // Set up search functionality with proper subscription management
    this.setupSearchSubscription();
    
    // Set up notification system
    this.setupNotificationSystem();
    
    // Monitor subscription count for demonstration
    this.startSubscriptionMonitoring();
  }

  ngOnDestroy() {
    console.log('💥 Component destroying - cleaning up subscriptions');
    
    // CRITICAL: Clean up all subscriptions to prevent memory leaks
    
    // Method 1: Manual cleanup (error-prone but necessary for individual subscriptions)
    if (this.basicTimerSubscription) {
      this.basicTimerSubscription.unsubscribe();
      console.log('✅ Basic timer subscription cleaned up');
    }
    
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
      console.log('✅ Search subscription cleaned up');
    }
    
    // Method 2: Subscription container cleanup (better for multiple subscriptions)
    this.subscriptions.unsubscribe();
    console.log('✅ All container subscriptions cleaned up');
    
    // Method 3: takeUntil pattern cleanup (BEST - automatic cleanup)
    this.destroy$.next();
    this.destroy$.complete();
    console.log('✅ All takeUntil subscriptions cleaned up');
    
    // Clean up demonstration subscriptions
    this.cleanupAllSubscriptions();
  }

  // ========================================
  // COMPUTED PROPERTY FOR ACTIVE SUBSCRIPTIONS COUNT
  // ========================================
  
  get activeSubscriptions(): number {
    // Count active subscriptions for demonstration
    let count = 0;
    if (this.basicTimerSubscription && !this.basicTimerSubscription.closed) count++;
    if (this.searchSubscription && !this.searchSubscription.closed) count++;
    count += this.leakedSubscriptions.filter(sub => !sub.closed).length;
    count += this.safeSubscriptions.filter(sub => !sub.closed).length;
    return count;
  }

  // ========================================
  // 1. BASIC SUBSCRIPTION EXAMPLE
  // ========================================
  
  startBasicTimer() {
    // Always clean up existing subscription before creating new one
    if (this.basicTimerSubscription) {
      this.basicTimerSubscription.unsubscribe();
    }
    
    console.log('⏰ Starting basic timer subscription');
    this.basicTimerStatus = 'Running';
    
    // Create interval observable that emits every 1000ms (1 second)
    const timer$ = interval(1000);
    
    // Subscribe to the observable
    // IMPORTANT: Store the subscription reference for cleanup
    this.basicTimerSubscription = timer$.subscribe({
      next: (value) => {
        // Handle each emitted value
        this.basicTimerValue = value;
        console.log(`⏰ Timer tick: ${value}`);
      },
      error: (error) => {
        // Handle any errors (rare with interval)
        console.error('❌ Timer error:', error);
        this.basicTimerStatus = 'Error';
      },
      complete: () => {
        // Handle completion (interval never completes naturally)
        console.log('✅ Timer completed');
        this.basicTimerStatus = 'Completed';
      }
    });
  }
  
  stopBasicTimer() {
    if (this.basicTimerSubscription) {
      // Manually unsubscribe to stop the timer
      this.basicTimerSubscription.unsubscribe();
      this.basicTimerSubscription = null;
      
      this.basicTimerStatus = 'Stopped';
      console.log('⏹️ Basic timer stopped');
    }
  }

  // ========================================
  // 2. HTTP REQUEST SUBSCRIPTIONS
  // ========================================
  
  fetchUsers() {
    console.log('🌐 Starting HTTP request subscription');
    this.isLoading = true;
    this.httpError = '';
    this.users = [];
    
    // Simulate HTTP request with Observable.of and delay
    // In real app, you'd use: this.http.get<User[]>('/api/users')
    const httpRequest$ = of(this.mockUsers).pipe(
      // Add delay to simulate network request
      tap(() => console.log('🔄 HTTP request in progress...')),
      map(users => users.filter(u => u.isActive)), // Filter active users
      catchError(error => {
        // Handle HTTP errors gracefully
        console.error('❌ HTTP Error:', error);
        this.httpError = error.message || 'Failed to fetch users';
        return of([]); // Return empty array as fallback
      }),
      finalize(() => {
        // Always executed, whether success or error
        this.isLoading = false;
        console.log('🏁 HTTP request completed');
      })
    );
    
    // HTTP observables automatically complete, so no manual cleanup needed
    // But it's still good practice to handle errors and loading states
    httpRequest$.subscribe({
      next: (users) => {
        this.users = users;
        console.log(`✅ Received ${users.length} users`);
      },
      error: (error) => {
        // This should not execute if catchError is used properly
        this.httpError = 'Unexpected error occurred';
        console.error('❌ Unexpected HTTP error:', error);
      }
    });
  }
  
  fetchUsersWithError() {
    console.log('💥 Demonstrating HTTP error handling');
    this.isLoading = true;
    this.httpError = '';
    this.users = [];
    
    // Simulate HTTP request that fails
    const failingRequest$ = timer(1000).pipe(
      switchMap(() => {
        // Simulate server error
        throw new Error('Server temporarily unavailable (Demo Error)');
      }),
      catchError(error => {
        this.httpError = error.message;
        return of([]); // Fallback to empty array
      }),
      finalize(() => this.isLoading = false)
    );
    
    failingRequest$.subscribe({
      next: (users) => {
        this.users = users;
      }
    });
  }

  // ========================================
  // 3. FORM INPUT SUBSCRIPTIONS (SEARCH)
  // ========================================
  
  private setupSearchSubscription() {
    console.log('🔍 Setting up search subscription with proper cleanup');
    
    // Create search observable with debouncing and deduplication
    this.searchSubscription = this.searchSubject.pipe(
      // Wait 300ms after user stops typing
      debounceTime(300),
      
      // Only emit if the search term actually changed
      distinctUntilChanged(),
      
      // Transform the search term
      map(term => term.trim().toLowerCase()),
      
      // Only search if term has content
      filter(term => term.length > 0),
      
      // Switch to new search, canceling previous ones
      switchMap(term => this.performSearch(term)),
      
      // IMPORTANT: Use takeUntil for automatic cleanup
      takeUntil(this.destroy$),
      
      // Log search activity
      tap(results => console.log(`🔍 Search completed: ${results.length} results`))
      
    ).subscribe({
      next: (results) => {
        this.searchResults = results;
      },
      error: (error) => {
        console.error('❌ Search error:', error);
        this.searchResults = [];
      }
    });
  }
  
  onSearchInput(event: any) {
    const searchTerm = event.target.value;
    this.currentSearchTerm = searchTerm;
    
    // Emit search term to the subject
    this.searchSubject.next(searchTerm);
    
    // Clear results if search term is empty
    if (!searchTerm.trim()) {
      this.searchResults = [];
    }
  }
  
  private performSearch(term: string): Observable<User[]> {
    // Simulate search API call
    return of(this.mockUsers).pipe(
      map(users => users.filter(user => 
        user.name.toLowerCase().includes(term) || 
        user.email.toLowerCase().includes(term)
      )),
      // Add small delay to simulate network request
      tap(() => console.log(`🔍 Searching for: "${term}"`))
    );
  }
  
  clearSearch() {
    this.currentSearchTerm = '';
    this.searchResults = [];
    // Clear the input field (in real app, you'd use a form control)
  }

  // ========================================
  // 4. MULTIPLE SUBSCRIPTIONS MANAGEMENT
  // ========================================
  
  startMultipleSubscriptions() {
    console.log('⏰ Starting multiple timer subscriptions');
    
    // Clean up existing subscriptions first
    this.stopAllSubscriptions();
    
    // Timer 1: Every 1 second
    const timer1Sub = interval(1000).pipe(
      takeUntil(this.destroy$) // Automatic cleanup when component destroys
    ).subscribe(value => {
      this.timer1Value = value;
      console.log(`⏰ Timer 1: ${value}`);
    });
    
    // Timer 2: Every 2 seconds  
    const timer2Sub = interval(2000).pipe(
      takeUntil(this.destroy$)
    ).subscribe(value => {
      this.timer2Value = value;
      console.log(`⏰ Timer 2: ${value}`);
    });
    
    // Timer 3: Every 3 seconds
    const timer3Sub = interval(3000).pipe(
      takeUntil(this.destroy$)
    ).subscribe(value => {
      this.timer3Value = value;
      console.log(`⏰ Timer 3: ${value}`);
    });
    
    // Add subscriptions to container for group management
    this.subscriptions.add(timer1Sub);
    this.subscriptions.add(timer2Sub);
    this.subscriptions.add(timer3Sub);
    
    console.log('✅ Multiple subscriptions started and added to container');
  }
  
  stopAllSubscriptions() {
    // Unsubscribe all subscriptions in the container
    this.subscriptions.unsubscribe();
    
    // Create new subscription container for future subscriptions
    this.subscriptions = new Subscription();
    
    // Reset timer values
    this.timer1Value = 0;
    this.timer2Value = 0;
    this.timer3Value = 0;
    
    console.log('⏹️ All multiple subscriptions stopped');
  }

  // ========================================
  // 5. SUBJECT SUBSCRIPTIONS (NOTIFICATIONS)
  // ========================================
  
  private setupNotificationSystem() {
    console.log('🔔 Setting up notification system');
    
    // Subscribe to notification subject
    // Subjects need manual cleanup - they don't auto-complete
    this.notificationSubject.pipe(
      takeUntil(this.destroy$) // Automatic cleanup
    ).subscribe(notifications => {
      this.notifications = notifications;
    });
  }
  
  sendNotification(type: 'info' | 'success' | 'warning' | 'error') {
    const messages = {
      info: 'This is an informational message',
      success: 'Operation completed successfully!',
      warning: 'Please check your input data',
      error: 'An error occurred while processing'
    };
    
    const newNotification: NotificationMessage = {
      id: Date.now().toString(),
      message: messages[type],
      type: type,
      timestamp: new Date()
    };
    
    // Get current notifications and add new one
    const currentNotifications = this.notificationSubject.value;
    const updatedNotifications = [newNotification, ...currentNotifications].slice(0, 5); // Keep only 5 recent
    
    // Emit updated notifications
    this.notificationSubject.next(updatedNotifications);
    
    console.log(`🔔 ${type.toUpperCase()} notification sent:`, newNotification.message);
  }

  // ========================================
  // 6. SUBSCRIPTION CLEANUP PATTERNS
  // ========================================
  
  demonstrateCleanupPatterns() {
    this.cleanupResults = [];
    
    // Pattern 1: Manual unsubscribe (ERROR-PRONE)
    this.cleanupResults.push(`
      <strong>❌ Pattern 1: Manual Unsubscribe (Error-prone)</strong><br>
      <code>
      private subscription: Subscription;<br>
      ngOnInit() { this.subscription = observable.subscribe(); }<br>
      ngOnDestroy() { this.subscription?.unsubscribe(); }
      </code><br>
      <em>Problems: Easy to forget, verbose, error-prone</em>
    `);
    
    // Pattern 2: Subscription container (BETTER)
    this.cleanupResults.push(`
      <strong>⚠️ Pattern 2: Subscription Container (Better)</strong><br>
      <code>
      private subs = new Subscription();<br>
      ngOnInit() { this.subs.add(observable.subscribe()); }<br>
      ngOnDestroy() { this.subs.unsubscribe(); }
      </code><br>
      <em>Better: Groups subscriptions, single cleanup point</em>
    `);
    
    // Pattern 3: takeUntil (BEST)
    this.cleanupResults.push(`
      <strong>✅ Pattern 3: takeUntil Pattern (BEST)</strong><br>
      <code>
      private destroy$ = new Subject();<br>
      ngOnInit() { observable.pipe(takeUntil(this.destroy$)).subscribe(); }<br>
      ngOnDestroy() { this.destroy$.next(); this.destroy$.complete(); }
      </code><br>
      <em>Best: Automatic cleanup, declarative, impossible to forget</em>
    `);
    
    console.log('📋 Subscription cleanup patterns demonstrated');
  }

  // ========================================
  // 7. MEMORY LEAK DEMONSTRATION
  // ========================================
  
  createMemoryLeak() {
    console.log('💥 Creating memory leak (for demonstration)');
    
    // BAD: Create subscription without cleanup
    const leakySubscription = interval(500).subscribe(value => {
      console.log(`💧 Leaked subscription tick: ${value}`);
    });
    
    // Store in leaked subscriptions array for tracking
    this.leakedSubscriptions.push(leakySubscription);
    
    console.log(`⚠️ Created memory leak! Total leaked: ${this.leakedSubscriptions.length}`);
  }
  
  createSafeSubscription() {
    console.log('✅ Creating safe subscription');
    
    // GOOD: Create subscription with automatic cleanup
    const safeSubscription = interval(500).pipe(
      takeUntil(this.destroy$) // Will automatically unsubscribe when component destroys
    ).subscribe(value => {
      console.log(`✅ Safe subscription tick: ${value}`);
    });
    
    // Store in safe subscriptions array for tracking
    this.safeSubscriptions.push(safeSubscription);
    
    console.log(`✅ Created safe subscription! Total safe: ${this.safeSubscriptions.length}`);
  }
  
  cleanupAllSubscriptions() {
    console.log('🧹 Cleaning up all demonstration subscriptions');
    
    // Clean up leaked subscriptions manually
    this.leakedSubscriptions.forEach(sub => {
      if (!sub.closed) {
        sub.unsubscribe();
      }
    });
    this.leakedSubscriptions = [];
    
    // Safe subscriptions will be cleaned up automatically by takeUntil
    // but we'll clear the tracking array
    this.safeSubscriptions = [];
    
    console.log('✅ All demonstration subscriptions cleaned up');
  }
  
  private startSubscriptionMonitoring() {
    // Monitor subscription count every 2 seconds for demonstration
    interval(2000).pipe(
      takeUntil(this.destroy$)
    ).subscribe(() => {
      const activeCount = this.activeSubscriptions;
      if (activeCount > 5) {
        console.warn(`⚠️ High subscription count detected: ${activeCount}`);
      }
    });
  }
}
