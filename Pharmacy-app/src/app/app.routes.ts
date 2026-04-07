import { Routes } from '@angular/router';
import { MedicineList } from './components/medicine-list/medicine-list';
import { AddMedicine } from './components/add-medicine/add-medicine';
import { AddCategory } from './components/add-category/add-category';


export const routes: Routes = [
  { path: '', component: MedicineList },
  { path: 'add-medicine', component: AddMedicine },
    { path: 'add-category', component: AddCategory }
];