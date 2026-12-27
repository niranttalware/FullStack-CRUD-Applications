import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { MoviesService } from '../services/movies.service';
import { Movie } from '../movie.model';
import { ConfirmData, DialogComponent } from '../dialog/dialog.component';
import { DetailAction, MovieDetailComponent } from '../movie-detail/movie-detail.component';

type SortKey = 'added' | 'title' | 'newest' | 'oldest';

@Component({
  selector: 'app-movies',
  standalone: false,
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css',
})
export class MoviesComponent implements OnInit {

  movies: Movie[] = [];
  status: 'loading' | 'ready' | 'error' = 'loading';

  search = '';
  sort: SortKey = 'added';
  showRemoved = false;

  readonly placeholders = Array.from({ length: 5 });

  constructor(
    private movieService: MoviesService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.getMovies();
  }

  // Get all movies
  getMovies(): void {
    this.status = 'loading';
    this.movieService.getMovies().subscribe({
      next: movies => {
        this.movies = movies;
        this.status = 'ready';
      },
      error: () => this.status = 'error',
    });
  }

  get removedCount(): number {
    return this.movies.filter(m => m.isDeleted).length;
  }

  get libraryCount(): number {
    return this.movies.length - this.removedCount;
  }

  // Movies in the current tab that match the search, sorted
  get visibleMovies(): Movie[] {
    const words = this.search.toLowerCase().split(/\s+/).filter(Boolean);
    const found = this.movies.filter(m => {
      const text = `${m.name} ${m.year} ${m.desc}`.toLowerCase();
      return !!m.isDeleted === this.showRemoved && words.every(w => text.includes(w));
    });

    switch (this.sort) {
      case 'title': return found.sort((a, b) => String(a.name).localeCompare(String(b.name)));
      case 'newest': return found.sort((a, b) => Number(b.year) - Number(a.year));
      case 'oldest': return found.sort((a, b) => Number(a.year) - Number(b.year));
      default: return found.reverse(); // API returns oldest entry first
    }
  }

  // Second line of the marquee sign
  signLine(count: number): string {
    if (this.status === 'loading') return 'Loading';
    if (this.status === 'error') return 'Closed for now';
    if (this.search.trim()) return count === 1 ? '1 match' : `${count} matches`;
    const noun = count === 1 ? 'movie' : 'movies';
    return this.showRemoved ? `${count} ${noun} removed` : `${count} ${noun} in the library`;
  }

  openDetails(movie: Movie): void {
    this.dialog.open<MovieDetailComponent, Movie, DetailAction>(MovieDetailComponent, {
      data: movie, width: '680px', maxWidth: '94vw', autoFocus: 'dialog',
    }).afterClosed().subscribe(action => {
      if (action === 'edit') this.router.navigate(['/movies', movie._id]);
      if (action === 'remove') this.delete(movie);
      if (action === 'restore') this.restore(movie);
    });
  }

  // Delete movie (it moves to the Removed tab)
  delete(movie: Movie): void {
    this.dialog.open<DialogComponent, ConfirmData, boolean>(DialogComponent, {
      width: '420px',
      data: {
        title: `Remove ${movie.name}?`,
        message: 'It leaves your library, and you can restore it any time from the Removed tab.',
        confirmLabel: 'Remove',
      },
    }).afterClosed().subscribe(confirmed => {
      if (!confirmed) return;
      this.movieService.deleteMovie(movie._id).subscribe({
        next: () => {
          movie.isDeleted = true;
          this.snackBar.open(`${movie.name} removed`, 'Undo', { duration: 6000 })
            .onAction().subscribe(() => this.restore(movie));
        },
        error: () => this.notify(`Couldn't remove ${movie.name}. Check that the API is running and try again.`),
      });
    });
  }

  restore(movie: Movie): void {
    this.movieService.restoreMovie(movie._id).subscribe({
      next: () => {
        movie.isDeleted = false;
        this.notify(`${movie.name} restored`);
      },
      error: () => this.notify(`Couldn't restore ${movie.name}. Check that the API is running and try again.`),
    });
  }

  private notify(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 5000 });
  }

  // Track movies by their ID
  trackById(index: number, movie: Movie): string {
    return movie._id;
  }
}
