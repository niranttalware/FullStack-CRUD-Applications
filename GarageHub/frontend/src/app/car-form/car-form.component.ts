import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Car } from '../car.model';
import { CarService } from '../Services/car.service';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-car-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './car-form.component.html',
})
export class CarFormComponent implements OnInit {
  car: Car = new Car();
  carId = 0;
  saving = false;
  uploading = false;

  states = ['Maharashtra', 'Goa', 'Punjab', 'Gujarat', 'Rajasthan'];

  constructor(
    private carService: CarService,
    private route: ActivatedRoute,
    private router: Router,
    private toastService: ToastService
  ) {}

  get isEdit(): boolean {
    return this.carId > 0;
  }

  ngOnInit(): void {
    this.carId = Number(this.route.snapshot.paramMap.get('id')) || 0;
    if (this.isEdit) {
      this.carService.getCarById(this.carId).subscribe({
        next: (data) => {
          // keep older records selectable even if their state isn't in the default list
          if (data.State && !this.states.includes(data.State)) this.states.push(data.State);
          this.car = { ...data, isAgree: !!data.isAgree };
        },
        error: (err) => {
          console.error('Error loading car', err);
          this.toastService.error('Could not load car', 'It may have been deleted.');
          this.router.navigate(['/cars']);
        },
      });
    }
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file, file.name);
    this.uploading = true;
    this.carService.uploadImage(formData).subscribe({
      next: (res) => {
        this.car.ImageUrl = res.ImageUrl;
        this.uploading = false;
      },
      error: (err) => {
        console.error('Error uploading image', err);
        this.uploading = false;
        input.value = '';
        this.toastService.error('Image upload failed', err?.error?.message || 'Please try a smaller image file.');
      },
    });
  }

  removeImage() {
    this.car.ImageUrl = '';
  }

  onSubmit() {
    this.saving = true;
    const name = `${this.car.Comp_Name} ${this.car.Car_Name}`;

    const request = this.isEdit
      ? this.carService.updateCar(this.carId, this.car)
      : this.carService.addCar(this.car);

    request.subscribe({
      next: () => {
        if (this.isEdit) {
          this.toastService.success('Car updated', `${name} was updated successfully.`);
        } else {
          this.toastService.success('Car added', `${name} was added to your inventory.`);
        }
        this.router.navigate(['/cars']);
      },
      error: (err) => {
        console.error('Error saving car', err);
        this.saving = false;
        this.toastService.error(
          this.isEdit ? 'Could not update car' : 'Could not add car',
          'Please check that the server is running and try again.'
        );
      },
    });
  }
}
