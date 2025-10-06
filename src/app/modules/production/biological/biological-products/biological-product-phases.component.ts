import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { TablePageEvent } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { FormBuilder, Validators } from '@angular/forms';
import { BiologicalProductPhasesService, BiologicalProductPhase } from '../services/biological-product-phases.service';
import { Product } from '../../../../inventory/models/product.models';

@Component({
  selector: 'app-biological-product-phases',
  templateUrl: './biological-product-phases.component.html',
  styleUrls: ['./biological-product-phases.component.scss']
})
export class BiologicalProductPhasesComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() product: Product | null = null;
  @Output() close = new EventEmitter<void>();

  loading = false;
  phases: BiologicalProductPhase[] = [];
  showPhaseForm = false;
  editingPhase: BiologicalProductPhase | null = null;
  showWorkOrders = false;
  selectedPhase: BiologicalProductPhase | null = null;

  phaseForm = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    phaseDate: [''],
    isDefault: [false],
    isActive: [true]
  });

  constructor(
    private fb: FormBuilder,
    private phasesService: BiologicalProductPhasesService,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    if (this.product) {
      this.loadPhases();
    }
  }

  ngOnChanges(): void {
    if (this.product) {
      this.loadPhases();
    }
  }

  loadPhases(): void {
    if (!this.product) return;
    
    this.loading = true;
    this.phasesService.getByProductId(this.product.id).subscribe({
      next: (phases) => {
        this.phases = phases;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading phases:', err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudieron cargar las fases'});
        this.loading = false;
      }
    });
  }

  newPhase(): void {
    this.editingPhase = null;
    this.initializePhaseForm();
    this.showPhaseForm = true;
  }

  editPhase(phase: BiologicalProductPhase): void {
    this.editingPhase = phase;
    this.initializePhaseForm();
    this.showPhaseForm = true;
  }

  deletePhase(phase: BiologicalProductPhase): void {
    if (!confirm('¿Eliminar esta fase?')) return;
    
    this.loading = true;
    this.phasesService.delete(phase.id).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Eliminado', detail:'Fase eliminada'});
        this.loadPhases();
      },
      error: (err) => {
        console.error('Error deleting phase:', err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo eliminar la fase'});
        this.loading = false;
      }
    });
  }

  onPhaseFormSave(payload: any): void {
    if (!this.product) return;

    this.loading = true;
    const phaseData = {
      ...payload,
      productId: this.product.id
    };

    const obs: any = this.editingPhase
      ? this.phasesService.update(this.editingPhase.id, phaseData as any)
      : this.phasesService.create(phaseData as any);

    (obs as any).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Guardado', detail:'Fase guardada'});
        this.showPhaseForm = false;
        this.loadPhases();
      },
      error: (err: any) => {
        console.error('Error saving phase:', err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo guardar la fase'});
        this.loading = false;
      },
      complete: () => { this.loading = false; }
    });
  }

  onPhaseFormCancel(): void {
    this.showPhaseForm = false;
    this.editingPhase = null;
  }

  onClose(): void {
    this.close.emit();
  }

  viewWorkOrders(phase: BiologicalProductPhase): void {
    this.selectedPhase = phase;
    this.showWorkOrders = true;
  }

  onWorkOrdersClose(): void {
    this.showWorkOrders = false;
    this.selectedPhase = null;
  }

  private initializePhaseForm(): void {
    this.phaseForm.reset();

    if (this.editingPhase) {
      this.phaseForm.patchValue({
        name: this.editingPhase.name,
        description: this.editingPhase.description || '',
        phaseDate: this.editingPhase.phaseDate || '',
        isDefault: this.editingPhase.isDefault,
        isActive: this.editingPhase.isActive
      });
    } else {
      this.phaseForm.patchValue({
        name: '',
        description: '',
        phaseDate: '',
        isDefault: false,
        isActive: true
      });
    }
  }
}
