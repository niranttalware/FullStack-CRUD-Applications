import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { MoviesService } from './movies.service';

describe('MoviesService', () => {
  it('should restore a movie by clearing its deleted flag', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const http = TestBed.inject(HttpTestingController);

    TestBed.inject(MoviesService).restoreMovie('1').subscribe();

    const req = http.expectOne('http://localhost:3000/movies/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ isDeleted: false });
  });
});
