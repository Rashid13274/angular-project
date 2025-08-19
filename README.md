## Development Server

Run `ng serve` for a dev server. Navigate to [http://localhost:4200/](http://localhost:4200/). The application will automatically reload if you change any of the source files.

---

## Template-Driven Form Example

### Template (`app.component.html`)

#### Form Declaration

```html
<form (ngSubmit)="onSubmit()" #emailForm="ngForm">
    <input
        class="input"
        type="email"
        pattern=".+@.+\..+"
        required
        name="email"
        [(ngModel)]="email"
        [ngClass]="{'is-danger': emailControl.invalid && emailControl.touched}"
        #emailControl="ngModel"
    />

    <ng-container *ngIf="emailControl.invalid && emailControl.touched">
        <div class="help is-danger" *ngIf="emailControl.errors?.['required']">
            You must enter an email
        </div>
        <div class="help is-danger" *ngIf="emailControl.errors?.['pattern']">
            Please enter a valid email
        </div>
    </ng-container>

    <button class="button is-primary" [disabled]="emailForm.invalid">submit</button>
</form>
```

**Key Points:**
- Uses Angular's template-driven forms (`ngForm`).
- `(ngSubmit)` binds form submission to the `onSubmit()` method.
- `#emailForm="ngForm"` creates a local template variable for the form.
- Input field uses:
    - `type="email"`: HTML5 email input.
    - `pattern=".+@.+\..+"`: Basic email validation regex.
    - `required`: Field must be filled.
    - `name="email"`: Required for `ngModel`.
    - `[(ngModel)]="email"`: Two-way binding.
    - `[ngClass]`: Adds `is-danger` class if invalid and touched.
    - `#emailControl="ngModel"`: Local variable for validation.
- Validation messages show if the input is invalid and touched.
- Submit button is disabled if the form is invalid.

---

## Explanation of Controls
- `#emailForm="ngForm"`:
Template reference variable for the form. Gives you access to the form's validity and controls.

`#emailControl="ngModel"`:
Template reference variable for the input's NgModel directive. Lets you check the validity and state of this input.

### Component (`app.component.ts`)

```typescript
import { Component } from '@angular/core';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent {
    email = '';
    onSubmit() {
        console.log(this.email);
    }
}
```

- `email`: Property bound to the input field.
- `onSubmit()`: Called on form submission; logs the email.

---

## What is a Template-Driven Form?

- Uses directives in the template (`ngModel`, `ngForm`, etc.) to manage form state and validation.
- Most logic is in the template, not the component class.
- Suitable for simple forms.

---

## How to Implement

1. Import `FormsModule` in your app module.
2. Use `ngForm` and `ngModel` in your template.
3. Bind form controls to component properties.
4. Use Angular validation attributes (`required`, `pattern`, etc.).
5. Handle form submission with `(ngSubmit)`.

---

## Best Practices

- Always add a `name` attribute to inputs using `ngModel`.
- Use local template variables (`#var="ngModel"`) for validation.
- Use `[disabled]="form.invalid"` to prevent invalid submissions.
- For complex forms, consider reactive forms instead.

