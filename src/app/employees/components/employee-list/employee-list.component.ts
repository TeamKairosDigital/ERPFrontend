import { Component, OnInit } from '@angular/core';
import { TablePageEvent } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { FormBuilder } from '@angular/forms';
// Correct relative path: current file path depth (app/employees/components/employee-list)
// Service is at app/employees/core/services
import { EmployeesService } from '../../core/services/employees.service';
import { Employee } from '../../../shared/models/employee.model';
import { PagedResult } from '../../../shared/models/paged-result.model';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent implements OnInit {
  loading = false;
  data: PagedResult<Employee> | null = null;
  page = 1;
  pageSize = 10;

  filterForm = this.fb.group({
    search: [''],
    position: [''],
    isAlsoCustomer: ['']
  });

  showForm = false;
  editing: Employee | null = null;

  constructor(private fb: FormBuilder, private employeesService: EmployeesService, private msg: MessageService) {}

  ngOnInit(): void {
    this.load();
  }

  load(page: number = this.page): void {
    this.loading = true;
    const { search, position, isAlsoCustomer } = this.filterForm.value;
    this.employeesService
      .getPaged({
        page,
        pageSize: this.pageSize,
        search: search || undefined,
        position: position || undefined,
        isAlsoCustomer: (isAlsoCustomer as any) === '' ? undefined : (isAlsoCustomer as any)
      })
      .subscribe({
        next: (res: PagedResult<Employee>) => {
          this.data = res;
          this.page = res.page;
          this.pageSize = res.pageSize;
          this.loading = false;
        },
        error: (err: unknown) => {
          console.error('Error loading employees', err);
          this.loading = false;
        }
      });
  }

  onPage(event: TablePageEvent) {
    // PrimeNG paginator provides 'first' (index of first record) and 'rows'. Derive 1-based page.
    const newPage = Math.floor((event.first || 0) / (event.rows || this.pageSize)) + 1;
    this.load(newPage);
  }

  applyFilters() {
    this.load(1);
  }

  clearFilters() {
    this.filterForm.reset({ search: '', position: '', isAlsoCustomer: '' });
    this.load(1);
  }

  exportCsv() {
    this.employeesService.exportCsv().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `employees_${new Date().toISOString().replace(/[:.]/g, '-')}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err: unknown) => console.error('Export failed', err)
    });
  }

  newEmployee() {
    this.editing = null;
    this.showForm = true;
  }

  editEmployee(e: Employee) {
    this.editing = e;
    this.showForm = true;
  }

  deleteEmployee(e: Employee) {
    if (!confirm('¿Eliminar este empleado?')) return;
    this.loading = true;
    this.employeesService.delete(e.id).subscribe({
      next: () => { this.msg.add({severity:'success', summary:'Eliminado', detail:'Empleado eliminado'}); this.load(this.page); },
      error: err => { console.error(err); this.msg.add({severity:'error', summary:'Error', detail:'No se pudo eliminar'}); this.loading = false; }
    });
  }

  onFormSave(payload: Partial<Employee>) {
    this.loading = true;
    const obs: any = this.editing
      ? this.employeesService.update(this.editing.id, payload)
      : this.employeesService.create(payload);
    (obs as any).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Guardado', detail:'Empleado guardado'});
        this.showForm = false;
        this.load(this.page);
      },
      error: (err: any) => { console.error(err); this.msg.add({severity:'error', summary:'Error', detail:'No se pudo guardar'}); this.loading = false; },
      complete: () => { this.loading = false; }
    });
  }

  onFormCancel() {
    if (!this.loading) this.showForm = false;
  }
}