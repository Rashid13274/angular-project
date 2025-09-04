# =================== practice - angular ===================================================#
1. Typing challenge
2. Card
3. wikipedia search
4. pipe - practice
5. password - generator
6. template form
7. pagination (basic)

# =================== practice - angular ===================================================#




## Angular 19+ Standalone Components Approach

In Angular 17+ (including Angular 19), the framework has moved to a standalone components approach by default. Here's how to implement file routing and module structure in Angular 19:

### Key Differences in Angular 19

- **No NgModule**
    - Remove `app.module.ts`
    - Components are standalone by default
    - Configuration moved to `app.config.ts`

- **Component Imports**
    - Each component specifies its own imports
    ```typescript
    @Component({
        standalone: true,
        imports: [CommonModule, RouterModule]
    })
    ```

- **Route Definitions**
    - Routes are defined in a separate `app.routes.ts` file
    - Use `provideRouter` in configuration

- **Bootstrap Process**
    - Uses `bootstrapApplication` in `main.ts`
    - Configuration passed via `appConfig`

- **Service Providers**
    - Add services to `app.config.ts` providers array:
    ```typescript
    // app.config.ts
    providers: [
        provideRouter(routes),
        provideHttpClient(),
        DataService
    ]
    ```

### Advantages of Angular 19 Structure

- Reduced boilerplate code
- Better tree-shaking
- More explicit dependencies
- Faster compilation
- Better code organization

This modern approach maintains all Angular functionality while being more aligned with current web development practices. The core CRUD operations and localStorage usage remain similar to previous versions, but the architectural organization is more modular and explicit.


### Some Points in angular
1. Propery binding:-  we can directly apply condition in template in case of property binding.
- <li [appClass]="{disabled : currentPage === images.length -1}" ></li>

- <h4 [appClass]="'orange'"> {{'hello' + name }}</h4>>

2. Event Binding:- we can directly set value in case of event binding or can call a function.
    <a (click)="currentPage = currentPage  + 1">Next</a>

