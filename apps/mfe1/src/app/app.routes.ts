import { Routes } from '@angular/router';
import { ProductOverviewWidget } from './components/dashboard/productoverviewwidget';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },
  {
    path: 'products',
    component: ProductOverviewWidget
  }
];

export default routes;
