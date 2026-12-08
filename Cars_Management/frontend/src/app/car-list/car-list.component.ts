import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Car } from '../car.model';
import { CarService } from '../Services/car.service';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './car-list.component.html',
})
export class CarListComponent implements OnInit {
  cars: Car[] = [];
  loading = true;
  search = '';
  company = '';

  carToDelete: Car | null = null;
  previewCar: Car | null = null;

  constructor(
    private carService: CarService,
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.loadCars();
  }

  get companies(): string[] {
    return [...new Set(this.cars.map((c) => c.Comp_Name).filter(Boolean))].sort();
  }

  get cityCount(): number {
    return new Set(this.cars.map((c) => c.City).filter(Boolean)).size;
  }

  get filteredCars(): Car[] {
    const q = this.search.trim().toLowerCase();
    return this.cars.filter(
      (c) =>
        (!this.company || c.Comp_Name === this.company) &&
        (!q || [c.Comp_Name, c.Car_Name, c.Color, c.City, c.State].some((v) => (v || '').toLowerCase().includes(q)))
    );
  }

  setCompany(name: string) {
    this.company = this.company === name ? '' : name;
  }

  location(car: Car): string {
    return [car.City, car.State, car.ZipCode].filter(Boolean).join(', ');
  }

  loadCars() {
    this.carService.getCars().subscribe({
      next: (data) => {
        this.cars = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading cars', err);
        this.loading = false;
        this.toastService.error('Could not load cars', 'Please check that the server is running.');
      },
    });
  }

  editCar(car: Car) {
    this.router.navigate(['/cars/edit', car.Car_Id]);
  }

  // ---- Image preview ----
  openPreview(car: Car) {
    if (car.ImageUrl) this.previewCar = car;
  }

  closePreview() {
    this.previewCar = null;
  }

  // ---- Delete confirmation ----
  openDeleteConfirm(car: Car) {
    this.carToDelete = car;
  }

  cancelDelete() {
    this.carToDelete = null;
  }

  confirmDelete() {
    if (!this.carToDelete) return;
    const car = this.carToDelete;
    this.carToDelete = null;
    this.carService.deleteCar(car.Car_Id).subscribe({
      next: () => {
        this.cars = this.cars.filter((c) => c.Car_Id !== car.Car_Id);
        this.toastService.success('Car deleted', `${car.Comp_Name} ${car.Car_Name} was deleted successfully.`);
      },
      error: (err) => {
        console.error('Error deleting car', err);
        this.toastService.error('Could not delete car', 'Please try again.');
      },
    });
  }
}
