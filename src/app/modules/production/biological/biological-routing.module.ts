import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegionLotsListComponent } from './region-lots/region-lots-list.component';
import { ExtraCostsListComponent } from './extra-costs/extra-costs-list.component';
import { BiologicalProductsListComponent } from './biological-products/biological-products-list.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'regions',
    pathMatch: 'full'
  },
  {
    path: 'regions',
    component: RegionLotsListComponent
  },
  {
    path: 'extra-costs',
    component: ExtraCostsListComponent
  },
  {
    path: 'products',
    component: BiologicalProductsListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BiologicalRoutingModule { }
