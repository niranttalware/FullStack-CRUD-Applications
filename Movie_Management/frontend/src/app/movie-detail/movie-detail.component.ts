import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Movie } from '../movie.model';

export type DetailAction = 'edit' | 'remove' | 'restore';

@Component({
  selector: 'app-movie-detail',
  standalone: false,
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.css'
})
export class MovieDetailComponent {

  constructor(@Inject(MAT_DIALOG_DATA) public movie: Movie) { }

}
