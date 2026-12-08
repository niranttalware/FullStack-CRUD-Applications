import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Car } from '../car.model';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getCars(): Observable<Car[]> {
    return this.http.get<Car[]>(this.apiUrl);
  }

  getCarById(id: number): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${id}`);
  }

  addCar(car: Car): Observable<any> {
    return this.http.post(this.apiUrl, car);
  }

  updateCar(id: number, car: Car): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, car);
  }

  uploadImage(formData: FormData): Observable<{ ImageUrl: string }> {
    return this.http.post<{ ImageUrl: string }>(`${this.apiUrl}/uploads`, formData);
  }

  deleteCar(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
