import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-category.html'
})
export class AddCategory {

  category = {
    name: ''
  };

  constructor(private categoryService: CategoryService) {}

  submit(): void {

    if (!this.category.name) {
      alert("Enter category name");
      return;
    }

    this.categoryService.create(this.category).subscribe({
      next: () => {
        alert("Category added");
        this.category = { name: '' };
      },
      error: (err) => {
        console.error(err);
        alert("Error adding category");
      }
    });
  }
}