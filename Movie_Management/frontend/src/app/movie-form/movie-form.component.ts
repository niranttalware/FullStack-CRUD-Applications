import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

import { MoviesService } from '../services/movies.service';

const FIRST_FILM_YEAR = 1888;

function notBlank(control: AbstractControl): ValidationErrors | null {
  return String(control.value ?? '').trim() ? null : { required: true };
}

@Component({
  selector: 'app-movie-form',
  standalone: false,
  templateUrl: './movie-form.component.html',
  styleUrl: './movie-form.component.css'
})
export class MovieFormComponent implements OnInit {

  readonly minYear = FIRST_FILM_YEAR;
  readonly maxYear = new Date().getFullYear() + 10;

  formbuilder = inject(FormBuilder);
  movieForm: FormGroup = this.formbuilder.group({
    name: ['', [notBlank]],
    year: ['', [Validators.required, Validators.min(this.minYear), Validators.max(this.maxYear), Validators.pattern(/^\d{4}$/)]],
    desc: ['', [notBlank]],
  });

  movieService = inject(MoviesService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  snackBar = inject(MatSnackBar);

  editMovieId?: string;
  saving = false;
  loadFailed = false;

  ngOnInit() {
    this.editMovieId = this.route.snapshot.params['id'];
    if (this.editMovieId) {
      this.movieService.getMovieById(this.editMovieId).subscribe({
        next: movie => this.movieForm.patchValue(movie),
        error: () => this.loadFailed = true,
      });
    }
  }

  showError(field: string): boolean {
    const control = this.movieForm.get(field);
    return !!control && control.invalid && control.touched;
  }

  // Add a new movie or update the existing one
  save() {
    if (this.movieForm.invalid) {
      this.movieForm.markAllAsTouched();
      return;
    }

    const { name, year, desc } = this.movieForm.value;
    const movie = { name: name.trim(), year: Number(year), desc: desc.trim() };
    const editing = this.editMovieId;

    this.saving = true;
    const request = editing
      ? this.movieService.updateMovie(editing, movie)
      : this.movieService.createMovie(movie);

    request.subscribe({
      next: () => {
        this.snackBar.open(`${movie.name} ${editing ? 'updated' : 'added'}`, 'Close', { duration: 4000 });
        this.router.navigateByUrl('/');
      },
      error: () => {
        this.saving = false;
        this.snackBar.open(`Couldn't save ${movie.name}. Check that the API is running and try again.`, 'Close', { duration: 6000 });
      },
    });
  }
}
