### Comps
```markdown
### Installation

To install Semantic UI CSS, run:
```bash
npm install semantic-ui-css
```

### Generating Components and Directives

To generate a component inside a module, use the following command:
```bash
ng generate component elements/ElementsHome
```
This will generate a component inside the `elements` module.

To generate a directive, use:
```bash
ng g directive elements/Directive_Name
```

---
# ======================================================================================================= #
## Angular-Mods Project Overview

The angular-mods project is an Angular application that uses lazy loading to manage different modules and their routes. Here's a breakdown of what the code is doing:

### App Routing Module

The main routing configuration is defined in `app-routing.module.ts`. It imports necessary Angular modules and components such as `RouterModule`, `Routes`, `HomeComponent`, and `NotFoundComponent`. The routes array defines the application's routes:

- The `collection` path loads the `CollectionModule` lazily from `collection.module.ts`.
- The `elements` path loads the `ElementsModule` lazily from `elements.module.ts`.
- The `views` path loads the `ViewsModule` lazily from `views.module.ts`.
- The `mods` path loads the `ModsModule` lazily from `mods.module.ts`.
- The root path (`''`) loads the `HomeComponent`.
- The wildcard path (`'**'`) loads the `NotFoundComponent` for any undefined routes.

### Collection Module

Defined in `collection.module.ts`. Contains components like `CollectionHomeComponent`, `BiographyComponent`, `CompaniesComponent`, `PartnersComponent`, and `TabsComponent`. The routing for this module is defined in `collection-routing.module.ts`, which sets up child routes under the collection path.

### Elements Module

Defined in `elements.module.ts`. Contains components like `ElementsHomeComponent`, `PlaceholderComponent`, `SegmentComponent`, and `TimesDirective`. The routing for this module is defined in `elements-routing.module.ts`, which sets up the route for the elements path.

### Views Module

Defined in `views.module.ts`. Contains components like `ViewHomeComponent`, `StatisticsComponent`, and `ItemListComponent`. The routing for this module is defined in `views-routing.module.ts`, which sets up child routes under the views path.

### Mods Module

Defined in `mods.module.ts`. Contains components like `ModsHomeComponent`. The routing for this module is defined in `mods-routing.module.ts`, which sets up the route for the mods path.

### Home and NotFound Components

- The `HomeComponent` is loaded for the root path.
- The `NotFoundComponent` is loaded for any undefined routes.

This structure allows the application to load different modules and their components only when needed, improving performance and maintainability.

## Routing Part

The routing part in the `app-routing.module.ts` file defines the routes for the Angular application. Here's a breakdown of the routes:

1. **Collection Route:**
    ```typescript
    {
        path: 'collection',
        loadChildren: () =>
        import('./collection/collection.module').then(m => m.CollectionModule)
    }
    ```
    This route loads the `CollectionModule` lazily when the user navigates to the `/collection` path.

2. **Elements Route:**
    ```typescript
    {
        path: 'elements',
        loadChildren: () =>
        import('./elements/elements.module').then(m => m.ElementsModule)
    }
    ```
    This route loads the `ElementsModule` lazily when the user navigates to the `/elements` path.

3. **Views Route:**
    ```typescript
    {
        path: 'views',
        loadChildren: () =>
        import('./views/views.module').then(m => m.ViewsModule)
    }
    ```
    This route loads the `ViewsModule` lazily when the user navigates to the `/views` path.

4. **Mods Route:**
    ```typescript
    {
        path: 'mods',
        loadChildren: () =>
        import('./mods/mods.module').then(m => m.ModsModule)
    }
    ```
    This route loads the `ModsModule` lazily when the user navigates to the `/mods` path.

5. **Home Route:**
    ```typescript
    {
        path: '', component: HomeComponent
    }
    ```
    This route loads the `HomeComponent` when the user navigates to the root path (`/`).

6. **Not Found Route:**
    ```typescript
    {
        path: '**', component: NotFoundComponent
    }
    ```
    This wildcard route loads the `NotFoundComponent` for any undefined routes.

## ng-content and router-outlet

### ng-content

`ng-content` is a directive used in Angular to project content from a parent component into a child component. It acts as a placeholder in the child component's template where the parent component can insert its content.

**Example:**
```html
<!-- Parent Component Template -->
<child-component>
  <p>This content will be projected</p>
</child-component>

<!-- Child Component Template -->
<div>
  <ng-content></ng-content>
</div>
```
In this example, the `<p>` element from the parent component will be projected into the `<ng-content>` placeholder in the child component.

### router-outlet

`router-outlet` is a directive used in Angular to mark where the router should display the component for the activated route. It acts as a placeholder in the template where the routed component will be inserted.

**Example:**
```html
<!-- App Component Template -->
<nav>
  <a routerLink="/home">Home</a>
  <a routerLink="/about">About</a>
</nav>
<router-outlet></router-outlet>
```
In this example, when the user navigates to `/home` or `/about`, the corresponding component will be displayed in the `<router-outlet>`.

These directives are essential for creating dynamic and modular Angular applications, allowing for flexible content projection and routing.

# =========================================================================================================== #
#### collection-home.component:-

### Child Routes in collection-home.component.html

In the `collection-home.component.html` template, the child routes are set up to display different components based on the user's navigation within the `CollectionModule`. Here's how it works:

**Tab Menu:**
```html
<div class="ui vertical fluid tabular menu">
  <a
    class="item"
    [routerLink]="['./']"
    routerLinkActive="active"
    [routerLinkActiveOptions]="{ exact: true }"
    >Biography</a
  >
  <a class="item" [routerLink]="['./companies']" routerLinkActive="active">Companies</a>
  <a class="item" [routerLink]="['./partners']" routerLinkActive="active">Partners</a>
</div>
```
This menu contains links that navigate to different child routes within the `CollectionModule`.
- The `routerLink` directive specifies the path to navigate to.
- The `routerLinkActive` directive adds the active class to the link when the route is active.
- The `routerLinkActiveOptions` directive ensures that the active class is only applied when the route exactly matches the link.

**Router Outlet:**
```html
<div class="twelve wide stretched column">
  <div class="ui segment">
    <router-outlet></router-outlet>
  </div>
</div>
```
The `<router-outlet>` directive acts as a placeholder where the routed component will be displayed.
When the user clicks on a link in the tab menu, the corresponding component (e.g., `BiographyComponent`, `CompaniesComponent`, `PartnersComponent`) will be displayed in this `<router-outlet>`.

### Use of router-outlet in collection-home.component.html and app.component.html

**router-outlet in collection-home.component.html**
This `<router-outlet>` is used to display the child routes of the `CollectionModule`.
When a user navigates to a specific child route (e.g., `/collection/companies`), the corresponding component will be rendered inside this `<router-outlet>`.

**router-outlet in app.component.html**
The main `<router-outlet>` in `app.component.html` is used to display the primary routes of the application.
When a user navigates to a top-level route (e.g., `/collection`, `/elements`, `/views`, `/mods`), the corresponding module's main component will be rendered inside this `<router-outlet>`.

**Example:**
```html
<!-- app.component.html -->
<nav>
  <a routerLink="/collection">Collection</a>
  <a routerLink="/elements">Elements</a>
  <a routerLink="/views">Views</a>
  <a routerLink="/mods">Mods</a>
</nav>
<router-outlet></router-outlet>
```

**Summary**
The `<router-outlet>` directive is essential for Angular's routing mechanism, allowing the application to dynamically load and display components based on the current route.
- In `collection-home.component.html`, the `<router-outlet>` displays the child routes of the `CollectionModule`.
- In `app.component.html`, the `<router-outlet>` displays the primary routes of the application.
This setup enables a modular and dynamic navigation experience within the Angular application.

---
# =========================================================================================================================== #

## router.navigate(['/partner'])

`router.navigate(['/partner'])` is a method provided by Angular's Router service to programmatically navigate to a specific route.
It is typically used in the component's TypeScript file to navigate to a route based on some logic or user interaction.

**Example:**
```typescript
import { Router } from '@angular/router';

constructor(private router: Router) {}

navigateToPartner() {
  this.router.navigate(['/partner']);
}
```
In this example, calling `navigateToPartner()` will navigate the user to the `/partner` route.

### [routerLink]="['./']"

`[routerLink]="['./']"` is a directive used in the template to bind a link to a specific route.
It is used to create a clickable link that navigates to the specified route when clicked.
The `['./']` syntax indicates a relative path, meaning it will navigate to the current route's default child route.

**Example:**
```html
<a [routerLink]="['./']">Biography</a>
```
In this example, clicking the link will navigate to the default child route of the current route.

### Differences and Use

**Usage Context:**
- `router.navigate(['/partner'])` is used in the TypeScript code to navigate programmatically.
- `[routerLink]="['./']"` is used in the HTML template to create a clickable link for navigation.

**Syntax:**
- `router.navigate(['/partner'])` uses an absolute path to navigate to the `/partner` route.
- `[routerLink]="['./']"` uses a relative path to navigate to the current route's default child route.

**Flexibility:**
- `router.navigate(['/partner'])` allows for more complex navigation logic, such as conditional navigation or navigation based on user input.
- `[routerLink]="['./']"` is simpler and more declarative, making it easy to define navigation links directly in the template.

**Example Usage**

**Using `router.navigate` in TypeScript:**
```typescript
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-example',
  template: `<button (click)="goToPartner()">Go to Partner</button>`
})
export class ExampleComponent {
  constructor(private router: Router) {}

  goToPartner() {
    this.router.navigate(['/partner']);
  }
}
```

**Using `[routerLink]` in HTML:**
```html
<a [routerLink]="['./']">Biography</a>
<a [routerLink]="['./companies']">Companies</a>
<a [routerLink]="['./partners']">Partners</a>
```

In summary, `router.navigate(['/partner'])` is used for programmatic navigation in TypeScript, while `[routerLink]="['./']"` is used for declarative navigation in HTML templates. Both are essential for handling different navigation scenarios in an Angular application.
```