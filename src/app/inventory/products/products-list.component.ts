import { Component, OnInit } from '@angular/core';
import { TablePageEvent } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { FormBuilder } from '@angular/forms';
import { ProductsService } from '../services/products.service';
import { Product, ProductType } from '../models/product.models';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss']
})
export class ProductsListComponent implements OnInit {
  loading = false;
  data: any = null;
  page = 1;
  pageSize = 10;

  filterForm = this.fb.group({
    search: [''],
    type: [''],
    isActive: ['']
  });

  showForm = false;
  editing: Product | null = null;

  typeOptions = [
    { label: 'Todos', value: '' },
    { label: 'Materia Prima', value: ProductType.RawMaterial },
    { label: 'Producto Terminado', value: ProductType.FinishedProduct },
    { label: 'Materia Prima y Producto Terminado', value: ProductType.RawMaterialAndFinishedProduct },
    { label: 'Servicio', value: ProductType.Service },
    { label: 'Producto Biológico', value: ProductType.BiologicalProduct },
    { label: 'Materiales e Insumos', value: ProductType.MaterialsAndSupplies }
  ];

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
    const { search, type, isActive } = this.filterForm.value;
    this.productsService
      .getAll()
      .subscribe({
        next: (res: any) => {
          // Simular paginación en el frontend por ahora
          const items = Array.isArray(res) ? res : (res.items || []);
          this.data = {
            items: items,
            totalItems: items.length,
            page: 1,
            pageSize: this.pageSize
          };
          this.loading = false;
        },
        error: (err: unknown) => {
          console.error('Error loading products', err);
          this.loading = false;
        }
      });
  }

  onPage(event: TablePageEvent) {
    const newPage = Math.floor((event.first || 0) / (event.rows || this.pageSize)) + 1;
    this.load(newPage);
  }

  applyFilters() {
    this.load(1);
  }

  clearFilters() {
    this.filterForm.reset({ search: '', type: '', isActive: '' });
    this.load(1);
  }

  exportCsv() {
    // Implementar exportación CSV
    console.log('Export CSV');
  }

  newProduct() {
    this.editing = null;
    this.showForm = true;
  }

  editProduct(p: Product) {
    this.editing = p;
    this.showForm = true;
  }

  deleteProduct(p: Product) {
    if (!confirm('¿Eliminar este producto?')) return;
    this.loading = true;
    this.productsService.delete(p.id).subscribe({
      next: () => { 
        this.msg.add({severity:'success', summary:'Eliminado', detail:'Producto eliminado'}); 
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
        this.msg.add({severity:'success', summary:'Guardado', detail:'Producto guardado'});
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
      this.editing = null; // Limpiar el modelo de edición
      this.showForm = false;
    }
  }
}
