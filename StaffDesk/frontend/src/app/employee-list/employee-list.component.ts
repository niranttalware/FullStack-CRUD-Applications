import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[];  

  constructor(private employeeService: EmployeeService, private router: Router, private toastService: ToastService) { }

  ngOnInit(): void {

    this.getEmployees();
  }

  private getEmployees()  {
    this.employeeService.getEmployeesList().subscribe(data => {
      this.employees = data;
    });
  }

  employeeDetails(id: number) {
    this.router.navigate(['employee-details', id]);
  }

  updateEmployee(id: number) {
    this.router.navigate(['update-employee', id]);
  }

  employeeToDelete: Employee | null = null;

  openDeleteConfirm(employee: Employee) {
    this.employeeToDelete = employee;
  }

  cancelDelete() {
    this.employeeToDelete = null;
  }

  confirmDelete() {
    if (!this.employeeToDelete) { return; }
    const employee = this.employeeToDelete;
    this.employeeToDelete = null;
    this.deleteEmployee(employee.id, `${employee.firstName} ${employee.lastName}`);
  }

  deleteEmployee(id: number, name: string = 'Employee') {
    this.employeeService.deleteEmployee(id).subscribe(data => {
      console.log(data);
      this.toastService.success('Employee deleted', `${name} was deleted successfully.`);
      this.getEmployees();
    }, error => {
      console.log(error);
      this.toastService.error('Could not delete employee', 'Please try again.');
    });
  }
}
