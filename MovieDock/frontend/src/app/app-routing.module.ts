import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MoviesComponent } from './movies/movies.component';
import { MovieFormComponent } from './movie-form/movie-form.component';

const routes: Routes = [
  { path: '', component: MoviesComponent },
  { path: 'movies/add', component: MovieFormComponent },
  { path: 'movies/:id', component: MovieFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
