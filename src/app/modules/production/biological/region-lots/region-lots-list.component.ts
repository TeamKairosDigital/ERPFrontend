import { Component, OnInit } from '@angular/core';
import { TablePageEvent } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { FormBuilder } from '@angular/forms';
import { RegionLotsService, RegionLot } from '../services/region-lots.service';

@Component({
  selector: 'app-region-lots-list',
  templateUrl: './region-lots-list.component.html',
  styleUrls: ['./region-lots-list.component.scss']
})
export class RegionLotsListComponent implements OnInit {
  loading = false;
  data: any = null;
  page = 1;
  pageSize = 10;

  filterForm = this.fb.group({
    search: [''],
    isActive: ['']
  });

  showForm = false;
  editing: RegionLot | null = null;

  constructor(
    private fb: FormBuilder,
    private regionLotsService: RegionLotsService,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(page: number = this.page): void {
    this.loading = true;
    this.regionLotsService
      .getAll()
      .subscribe({
        next: (data) => {
          this.data = data;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.msg.add({severity:'error', summary:'Error', detail:'No se pudieron cargar las regiones/lotes'});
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

  newRegionLot() {
    this.editing = null;
    this.showForm = true;
  }

  editRegionLot(rl: RegionLot) {
    this.editing = rl;
    this.showForm = true;
  }

  deleteRegionLot(rl: RegionLot) {
    if (!confirm('¿Eliminar esta región/lote?')) return;
    this.loading = true;
    this.regionLotsService.delete(rl.id).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Eliminado', detail:'Región/Lote eliminado'});
        this.load(this.page);
      },
      error: err => {
        console.error(err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo eliminar'});
        this.loading = false;
      }
    });
  }

  onFormSave(payload: Partial<RegionLot>) {
    this.loading = true;
    const obs: any = this.editing
      ? this.regionLotsService.update(this.editing.id, payload as any)
      : this.regionLotsService.create(payload as any);
    (obs as any).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Guardado', detail:'Región/Lote guardado'});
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
