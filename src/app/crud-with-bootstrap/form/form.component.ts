import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DataService } from '../../data.service';
import { Employee } from './Employee';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ReactiveFormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  employees: Employee[] = [];
  isEditing = false;
  currentEmployeeId: string | null = null;

  employeeForm = new FormGroup({
    empId: new FormControl(''),
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    contact: new FormControl('', Validators.required),
    city: new FormControl(''),
    state: new FormControl(''),
    pincode: new FormControl(''),
    address: new FormControl('')
  });

  constructor(private dataService:  DataService) {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employees = this.dataService.getEmployees();
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) return;

    const employeeData: Employee = {
      id: this.currentEmployeeId || this.dataService.generateId(),
      ...this.employeeForm.value
    } as Employee;

    this.dataService.saveEmployee(employeeData);
    this.loadEmployees();
    this.onReset();
  }

  onEdit(employee: Employee): void {
    this.isEditing = true;
    this.currentEmployeeId = employee.id;
    this.employeeForm.patchValue(employee);
  }

  onDelete(id: string): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.dataService.deleteEmployee(id);
      this.loadEmployees();
    }
  }

  onReset(): void {
    this.employeeForm.reset();
    this.isEditing = false;
    this.currentEmployeeId = null;
  }
}

/*
a. loadEmployees()

loadEmployees(): void {
  this.employees = this.dataService.getEmployees();
}

- Populates employees array from localStorage
- Called on initialization and after every data change

b. onSubmit()

onSubmit(): void {
  if (this.employeeForm.invalid) return;

  const employeeData: Employee = {
    id: this.currentEmployeeId || this.dataService.generateId(),
    ...this.employeeForm.value
  } as Employee;

  this.dataService.saveEmployee(employeeData);
  this.loadEmployees();
  this.onReset();
}

- Handles form submission
- Creates/updates employee data
- Generates new ID for new employees
- Saves to localStorage and refreshes list

c. onEdit()

onEdit(employee: Employee): void {
  this.isEditing = true;
  this.currentEmployeeId = employee.id;
  this.employeeForm.patchValue(employee);
}

- Activates edit mode
- Populates form with selected employee's data
- Stores current employee ID
*/
