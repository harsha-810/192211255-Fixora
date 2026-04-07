import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Medicine } from '../models/medicine.model';

@Injectable({ providedIn: 'root' })
export class MedicineService {

  private baseUrl = 'http://localhost:5198/api/medicines';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Medicine[]>(this.baseUrl);
  }

  getByCategory(categoryId: number) {
    return this.http.get<Medicine[]>(`${this.baseUrl}/category/${categoryId}`);
  }

  create(data: any) {
    return this.http.post(this.baseUrl, data);
  }
}