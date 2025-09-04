import { Injectable } from '@angular/core';
import { Employee } from './crud-with-bootstrap/form/Employee';
//  ====================================== Crud-with-BootStrap =====================================//
/* 
Key Methods:

getEmployees(): 
  - Retrieves all employees from localStorage

saveEmployee(): 
  - Updates existing or adds new employee to localStorage

deleteEmployee(): 
  - Removes an employee from localStorage

generateId(): 
  - Creates unique IDs for new employees

Workflow:
  - Acts as data layer between component and localStorage
  - Handles all data persistence logic
  - Maintains data integrity in localStorage
*/

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private readonly storageKey = 'employees';

  getEmployees(): Employee[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveEmployee(employee: Employee): void {
    const employees = this.getEmployees();
    const index = employees.findIndex(e => e.id === employee.id);
    
    if (index === -1) {
      employees.push(employee);
    } else {
      employees[index] = employee;
    }
    
    localStorage.setItem(this.storageKey, JSON.stringify(employees));
  }

  deleteEmployee(id: string): void {
    const employees = this.getEmployees().filter(e => e.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(employees));
  }

  generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}

//  ====================================== Crud-with-BootStrap =====================================//
