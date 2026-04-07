import { Component } from '@angular/core';
import { MedicineService } from '../../services/medicine.service';
import { Medicine } from '../../models/medicine.model';
import { CategoryFilter } from '../category-filter/category-filter';
import { MedicineCard } from '../medicine-card/medicine-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-medicine-list',
  standalone: true,
  imports: [CommonModule, CategoryFilter, MedicineCard],
  templateUrl: './medicine-list.html'
})
export class MedicineList {

  medicines: Medicine[] = [];

  constructor(private medicineService: MedicineService) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.medicineService.getAll().subscribe((res: Medicine[]) => {
      console.log('Medicines:', res);
      this.medicines = res;
    });
  }

  onCategoryChange(categoryId: number): void {
    if (categoryId === 0) {
      this.loadAll();
    } else {
      this.medicineService.getByCategory(categoryId)
        .subscribe((res: Medicine[]) => {
          this.medicines = res;
        });
    }
  }
}