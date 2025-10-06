import { Component, OnInit } from '@angular/core';
import { TablePageEvent } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { FormBuilder } from '@angular/forms';
import { WarehousesService } from '../services/warehouses.service';
import { Warehouse } from '../models/warehouse.models';

@Component({
  selector: 'app-warehouses-list',
  templateUrl: './warehouses-list.component.html',
  styleUrls: ['./warehouses-list.component.scss']
})
export class WarehousesListComponent implements OnInit {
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
  editing: Warehouse | null = null;

  typeOptions = [
    { label: 'Todos', value: '' },
    { label: 'Principal', value: 'Principal' },
    { label: 'Secundario', value: 'Secundario' },
    { label: 'Temporal', value: 'Temporal' }
  ];

  constructor(
    private fb: FormBuilder, 
    private warehousesService: WarehousesService, 
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(page: number = this.page): void {
    this.loading = true;
    const { search, type, isActive } = this.filterForm.value;
    this.warehousesService
      .getPaged(1, 100, search || undefined)
      .subscribe({
        next: (res: any) => {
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
          console.error('Error loading warehouses', err);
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
    console.log('Export CSV');
  }

  newWarehouse() {
    this.editing = null;
    this.showForm = true;
  }

  editWarehouse(w: Warehouse) {
    this.editing = w;
    this.showForm = true;
  }

  deleteWarehouse(w: Warehouse) {
    if (!confirm('¿Eliminar este almacén?')) return;
    this.loading = true;
    this.warehousesService.delete(w.id).subscribe({
      next: () => { 
        this.msg.add({severity:'success', summary:'Eliminado', detail:'Almacén eliminado'}); 
        this.load(this.page); 
      },
      error: err => { 
        console.error(err); 
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo eliminar'}); 
        this.loading = false; 
      }
    });
  }

  onFormSave(payload: Partial<Warehouse>) {
    this.loading = true;
    const obs: any = this.editing
      ? this.warehousesService.update(this.editing.id, payload as any)
      : this.warehousesService.create(payload as any);
    (obs as any).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Guardado', detail:'Almacén guardado'});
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
    if (!this.loading) this.showForm = false;
  }
}
