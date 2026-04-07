import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { MedicineService } from '../../services/medicine.service';
import { Category } from '../../models/category.model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-medicine',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-medicine.html'
})
export class AddMedicine {

  medicine = {
    name: '',
    price: 0,
    stock: 0,
    categoryId: 0
  };

  categories: Category[] = [];

  constructor(
    private medicineService: MedicineService,
    private categoryService: CategoryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.categoryService.getAll().subscribe((res: Category[]) => {
      this.categories = res;
    });
  }

  submit(): void {

    console.log("Submitting:", this.medicine);

    // 🔴 Validation
    if (
      !this.medicine.name ||
      this.medicine.price <= 0 ||
      this.medicine.stock < 0 ||
      this.medicine.categoryId === 0
    ) {
      alert("Fill all fields correctly");
      return;
    }

    // 🔥 API CALL
    this.medicineService.create(this.medicine).subscribe({
      next: () => {
        alert('Medicine added successfully');
        this.router.navigate(['/']);

        // reset form
        this.medicine = {
          name: '',
          price: 0,
          stock: 0,
          categoryId: 0
        };
      },
      error: (err) => {
        console.error("ERROR:", err);
        alert("Failed to add medicine");
      }
    });
  }
}