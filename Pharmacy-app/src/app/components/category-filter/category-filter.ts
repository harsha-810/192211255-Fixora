import { Component, EventEmitter, Output } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category-filter.html'
})
export class CategoryFilter {

  categories: Category[] = [];
  selectedCategoryId: number = 0;

  @Output() categoryChanged = new EventEmitter<number>();

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.categoryService.getAll().subscribe((res: Category[]) => {
      console.log('Categories:', res);
      this.categories = res;
    });
  }

  onChange(): void {
    this.categoryChanged.emit(this.selectedCategoryId);
  }
}