import { Component, OnInit } from '@angular/core';
import { TablePageEvent } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { FormBuilder } from '@angular/forms';
import { ExtraCostsService, ExtraCost } from '../services/extra-costs.service';

@Component({
  selector: 'app-extra-costs-list',
  templateUrl: './extra-costs-list.component.html',
  styleUrls: ['./extra-costs-list.component.scss']
})
export class ExtraCostsListComponent implements OnInit {
  loading = false;
  data: any = null;
  page = 1;
  pageSize = 10;

  filterForm = this.fb.group({
    search: [''],
    isActive: ['']
  });

  showForm = false;
  editing: ExtraCost | null = null;

  constructor(
    private fb: FormBuilder,
    private extraCostsService: ExtraCostsService,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(page: number = this.page): void {
    this.loading = true;
    this.extraCostsService
      .getAll()
      .subscribe({
        next: (data) => {
          this.data = data;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.msg.add({severity:'error', summary:'Error', detail:'No se pudieron cargar los costos extras'});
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

  newExtraCost() {
    this.editing = null;
    this.showForm = true;
  }

  editExtraCost(ec: ExtraCost) {
    this.editing = ec;
    this.showForm = true;
  }

  deleteExtraCost(ec: ExtraCost) {
    if (!confirm('¿Eliminar este costo extra?')) return;
    this.loading = true;
    this.extraCostsService.delete(ec.id).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Eliminado', detail:'Costo extra eliminado'});
        this.load(this.page);
      },
      error: err => {
        console.error(err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo eliminar'});
        this.loading = false;
      }
    });
  }

  onFormSave(payload: Partial<ExtraCost>) {
    this.loading = true;
    const obs: any = this.editing
      ? this.extraCostsService.update(this.editing.id, payload as any)
      : this.extraCostsService.create(payload as any);
    (obs as any).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Guardado', detail:'Costo extra guardado'});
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
}
