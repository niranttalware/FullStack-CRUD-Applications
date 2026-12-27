import { Component } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-create-employee',
  templateUrl: './create-employee.component.html',
  styleUrls: ['./create-employee.component.css']
})
export class CreateEmployeeComponent {

  employee: Employee = new Employee();
  constructor(private employeeService: EmployeeService, private router: Router, private toastService: ToastService) { }

  ngOnInit(): void {

  }

  saveEmployee() {
    this.employeeService.createEmployee(this.employee).subscribe(data => {
      console.log(data);
      this.toastService.success('Employee added', `${this.employee.firstName} ${this.employee.lastName} was added successfully.`);
      this.goToEmployeeList();
    },
    error => {
      console.log(error);
      this.toastService.error('Could not add employee', 'Please check that the server is running and try again.');
    });
  }

  goToEmployeeList() {
    this.router.navigate(['/employees'])
  }

  onSubmit() {
    console.log(this.employee);
    this.saveEmployee();
  }

}
