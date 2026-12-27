import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NEVER } from 'rxjs';

import { AppModule } from '../app.module';
import { MoviesService } from '../services/movies.service';
import { MovieFormComponent } from './movie-form.component';

describe('MovieFormComponent', () => {
  let component: MovieFormComponent;
  let fixture: ComponentFixture<MovieFormComponent>;
  const createMovie = jasmine.createSpy('createMovie').and.returnValue(NEVER);

  beforeEach(async () => {
    createMovie.calls.reset();
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [{ provide: MoviesService, useValue: { createMovie } }],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should not save blank or impossible values', () => {
    component.movieForm.setValue({ name: '  ', year: '1700', desc: '' });
    component.save();
    expect(createMovie).not.toHaveBeenCalled();
    expect(component.showError('name') && component.showError('year') && component.showError('desc')).toBeTrue();
  });

  it('should save trimmed values with a numeric year', () => {
    component.movieForm.setValue({ name: ' Heat ', year: '1995', desc: 'A heist' });
    component.save();
    expect(createMovie).toHaveBeenCalledOnceWith({ name: 'Heat', year: 1995, desc: 'A heist' });
  });
});
