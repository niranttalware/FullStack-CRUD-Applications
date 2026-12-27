import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie, MovieInput } from '../movie.model';

@Injectable({
  providedIn: 'root'
})
export class MoviesService {

  private apiUrl = "http://localhost:3000/movies";

  constructor(private http: HttpClient) { }

  // get all the movies
  getMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.apiUrl);
  }

  // get movie by ID
  getMovieById(id: string): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/${id}`);
  }

  // Create new movie
  createMovie(movie: MovieInput): Observable<unknown> {
    return this.http.post(this.apiUrl, movie);
  }

  // Update movie by ID
  updateMovie(id: string, movie: Partial<Movie>): Observable<Movie> {
    return this.http.put<Movie>(`${this.apiUrl}/${id}`, movie);
  }

  // Delete movie by ID (the API only flags it as deleted)
  deleteMovie(id: string): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Bring a deleted movie back
  restoreMovie(id: string): Observable<Movie> {
    return this.updateMovie(id, { isDeleted: false });
  }

}
