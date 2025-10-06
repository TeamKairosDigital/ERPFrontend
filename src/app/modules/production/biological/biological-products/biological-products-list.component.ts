import { Component, OnInit } from '@angular/core';
import { TablePageEvent } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { FormBuilder } from '@angular/forms';
import { ProductsService } from '../../../../inventory/services/products.service';
import { Product, ProductType } from '../../../../inventory/models/product.models';

@Component({
  selector: 'app-biological-products-list',
  templateUrl: './biological-products-list.component.html',
  styleUrls: ['./biological-products-list.component.scss']
})
export class BiologicalProductsListComponent implements OnInit {
  loading = false;
  data: any = null;
  page = 1;
  pageSize = 10;

  filterForm = this.fb.group({
    search: [''],
    isActive: ['']
  });

  showForm = false;
  editing: Product | null = null;
  showPhases = false;
  selectedProduct: Product | null = null;

  constructor(
    private fb: FormBuilder,
    private productsService: ProductsService,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(page: number = this.page): void {
    this.loading = true;
    this.productsService
      .getAll()
      .subscribe({
        next: (data) => {
          // Filtrar solo productos biológicos
          this.data = data.filter((product: Product) => product.type === ProductType.BiologicalProduct);
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.msg.add({severity:'error', summary:'Error', detail:'No se pudieron cargar los productos biológicos'});
          this.loading = false;
        }
      });
  }

  onPage(event: TablePageEvent) {
    this.page = (event.first / event.rows) + 1;
    this.pageSize = event.rows;
    this.load(this.page);
  }

  applyFilters() {
    this.load(1);
  }

  clearFilters() {
    this.filterForm.reset({
      search: '',
      isActive: ''
    });
    this.load(1);
  }

  exportCsv() {
    console.log('Export CSV');
  }

  newBiologicalProduct() {
    this.editing = null;
    this.showForm = true;
  }

  editBiologicalProduct(product: Product) {
    this.editing = product;
    this.showForm = true;
  }

  deleteBiologicalProduct(product: Product) {
    if (!confirm('¿Eliminar este producto biológico?')) return;
    this.loading = true;
    this.productsService.delete(product.id).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Eliminado', detail:'Producto biológico eliminado'});
        this.load(this.page);
      },
      error: err => {
        console.error(err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo eliminar'});
        this.loading = false;
      }
    });
  }

  onFormSave(payload: Partial<Product>) {
    this.loading = true;
    const obs: any = this.editing
      ? this.productsService.update(this.editing.id, payload as any)
      : this.productsService.create(payload as any);
    (obs as any).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Guardado', detail:'Producto biológico guardado'});
        this.showForm = false;
        this.load(this.page);
      },
      error: (err: any) => {
        console.error(err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo guardar'});
        this.loading = false;
      },
      complete: () => { this.loading = false; }
    });
  }

  onFormCancel() {
    if (!this.loading) {
      this.editing = null;
      this.showForm = false;
    }
  }

  viewPhases(product: Product) {
    this.selectedProduct = product;
    this.showPhases = true;
  }

  onPhasesClose() {
    this.showPhases = false;
    this.selectedProduct = null;
  }
}
