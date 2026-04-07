import { Component, Input } from '@angular/core';
import { Medicine } from '../../models/medicine.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-medicine-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './medicine-card.html',
  styleUrl: './medicine-card.css'
})
export class MedicineCard {
  @Input() medicine!: Medicine;
  addToCart(): void {

  if (this.medicine.price > 1000) {
    alert('Prescription required! Please upload prescription.');
    return;
  }
  alert('Added to cart successfully');
}
}