import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { AppModule } from '../app.module';
import { MoviesService } from '../services/movies.service';
import { MoviesComponent } from './movies.component';

describe('MoviesComponent', () => {
  let component: MoviesComponent;
  let fixture: ComponentFixture<MoviesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [{
        provide: MoviesService,
        useValue: {
          getMovies: () => of([
            { _id: '1', name: 'Heat', year: 1995, desc: 'A heist in Los Angeles' },
            { _id: '2', name: 'Alien', year: '1979', desc: 'In space' },
            { _id: '3', name: 'Tron', year: 1982, desc: 'Inside a computer', isDeleted: true },
          ]),
        },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(MoviesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const names = () => component.visibleMovies.map(m => m.name);

  it('should list the library with the latest entry first', () => {
    expect(names()).toEqual(['Alien', 'Heat']);
  });

  it('should search title, year and description', () => {
    component.search = 'heist 1995';
    expect(names()).toEqual(['Heat']);
  });

  it('should keep removed movies in their own tab', () => {
    component.showRemoved = true;
    expect(names()).toEqual(['Tron']);
  });

  it('should sort by release year', () => {
    component.sort = 'newest';
    expect(names()).toEqual(['Heat', 'Alien']);
  });
});
