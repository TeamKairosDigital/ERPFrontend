import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { RegionLot } from '../services/region-lots.service';

@Component({
  selector: 'app-region-lot-form',
  templateUrl: './region-lot-form.component.html',
  styleUrls: ['./region-lot-form.component.scss']
})
export class RegionLotFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() model: RegionLot | null = null;
  @Input() loading = false;
  @Output() save = new EventEmitter<Partial<RegionLot>>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.group({
    name: ['', Validators.required],
    region: ['', Validators.required],
    area: [0, [Validators.required, Validators.min(0.01)]],
    location: ['', Validators.required],
    isActive: [true]
  });

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initializeForm();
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
        region: this.model.region,
        area: this.model.area,
        location: this.model.location,
        isActive: this.model.isActive
      });
    } else {
      this.form.patchValue({
        name: '',
        region: '',
        area: 0,
        location: '',
        isActive: true
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.save.emit(this.form.value as Partial<RegionLot>);
    }
  }

  onCancel(): void {
    this.form.reset();
    this.cancel.emit();
  }
}
