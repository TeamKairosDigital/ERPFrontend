import { Component, OnInit } from '@angular/core';
import { TablePageEvent } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { FormBuilder } from '@angular/forms';
import { SuppliersService } from '../services/suppliers.service';
import { Supplier } from '../models/supplier.models';

@Component({
  selector: 'app-suppliers-list',
  templateUrl: './suppliers-list.component.html',
  styleUrls: ['./suppliers-list.component.scss']
})
export class SuppliersListComponent implements OnInit {
  loading = false;
  data: any = null;
  page = 1;
  pageSize = 10;

  filterForm = this.fb.group({
    search: [''],
    isActive: ['']
  });

  showForm = false;
  editing: Supplier | null = null;

  constructor(
    private fb: FormBuilder, 
    private suppliersService: SuppliersService, 
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(page: number = this.page): void {
    this.loading = true;
    const { search, isActive } = this.filterForm.value;
    this.suppliersService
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
          console.error('Error loading suppliers', err);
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
    this.filterForm.reset({ search: '', isActive: '' });
    this.load(1);
  }

  exportCsv() {
    console.log('Export CSV');
  }

  newSupplier() {
    this.editing = null;
    this.showForm = true;
  }

  editSupplier(s: Supplier) {
    this.editing = s;
    this.showForm = true;
  }

  deleteSupplier(s: Supplier) {
    if (!confirm('¿Eliminar este proveedor?')) return;
    this.loading = true;
    this.suppliersService.delete(s.id).subscribe({
      next: () => { 
        this.msg.add({severity:'success', summary:'Eliminado', detail:'Proveedor eliminado'}); 
        this.load(this.page); 
      },
      error: err => { 
        console.error(err); 
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo eliminar'}); 
        this.loading = false; 
      }
    });
  }

  onFormSave(payload: Partial<Supplier>) {
    this.loading = true;
    const obs: any = this.editing
      ? this.suppliersService.update(this.editing.id, payload as any)
      : this.suppliersService.create(payload as any);
    (obs as any).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Guardado', detail:'Proveedor guardado'});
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
