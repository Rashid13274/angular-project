## Key Features

- Single component implementation with all CRUD operations
- Reactive forms with validation
- LocalStorage integration
- Inline editing without separate routes
- Responsive design maintained from your template
- Form reset functionality
- Auto-generated employee IDs
- Edit/Delete buttons in table rows
- Form validation messages
- State management for edit mode

## Workflow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Component
    participant DataService
    participant LocalStorage

    User->>Component: Submits Form
    Component->>DataService: saveEmployee()
    DataService->>LocalStorage: Update data
    LocalStorage-->>DataService: Updated data
    DataService-->>Component: Success
    Component->>Component: loadEmployees()
    
    User->>Component: Clicks Edit
    Component->>Component: onEdit()
    Component->>Component: Patch form values
    
    User->>Component: Clicks Delete
    Component->>DataService: deleteEmployee()
    DataService->>LocalStorage: Remove entry
    Component->>Component: loadEmployees()
```

## Data Flow

### Initialization
- Component loads employees from LocalStorage
- Form is initialized with empty/default values

### Create Operation
- User fills form → Submit
- Generate ID → Save to LocalStorage → Refresh list

### Read Operation
- Automatic on component load
- After any data modification

### Update Operation
- Edit button click → Populate form
- Submit changes → Update LocalStorage → Refresh list

### Delete Operation
- Delete button click → Confirm → Remove from LocalStorage → Refresh list

## UI Interaction

- **Form Validation**: Real-time validation with error messages
- **Edit Mode**: Changes form header and submit button text
- **Responsive Table**: Automatically updates when data changes
- **State Management**: Tracks edit state using boolean flags

## LocalStorage Structure

Stores data as JSON array:

```json
[
  {
    "id": "abc123",
    "empId": "EMP001",
    "name": "John Doe",
    "email": "john@example.com",
    "contact": "123-456-7890",
    "city": "New York",
    "state": "NY",
    "pincode": "10001",
    "address": "123 Main St"
  }
]
```
