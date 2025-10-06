import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ExtraCost } from '../services/extra-costs.service';
import { UnitsService, Unit } from '../../../../inventory/services/units.service';

@Component({
  selector: 'app-extra-cost-form',
  templateUrl: './extra-cost-form.component.html',
  styleUrls: ['./extra-cost-form.component.scss']
})
export class ExtraCostFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() model: ExtraCost | null = null;
  @Input() loading = false;
  @Output() save = new EventEmitter<Partial<ExtraCost>>();
  @Output() cancel = new EventEmitter<void>();

  unitOptions: Unit[] = [];

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    unitId: [null as number | null],
    unitCost: [0, [Validators.required, Validators.min(0)]],
    isActive: [true]
  });

  constructor(
    private fb: FormBuilder,
    private unitsService: UnitsService
  ) { }

  ngOnInit(): void {
    this.loadUnits();
    this.initializeForm();
  }

  loadUnits(): void {
    this.unitsService.getAll().subscribe({
      next: (units) => {
        this.unitOptions = units.map(unit => ({
          ...unit,
          displayName: `${unit.name} (${unit.abbreviation})`
        }));
      },
      error: (err) => {
        console.error('Error loading units:', err);
        this.unitOptions = [];
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['model'] || changes['visible']) {
      this.initializeForm();
    }
  }

  initializeForm(): void {
    this.form.reset();

    if (this.model) {
      this.form.patchValue({
        name: this.model.name,
        description: this.model.description || '',
        unitId: this.model.unitId || null,
        unitCost: this.model.unitCost,
        isActive: this.model.isActive
      });
    } else {
      this.form.patchValue({
        name: '',
        description: '',
        unitId: null,
        unitCost: 0,
        isActive: true
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.save.emit(this.form.value as Partial<ExtraCost>);
    }
  }

  onCancel(): void {
    this.form.reset();
    this.cancel.emit();
  }
}
