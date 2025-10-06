import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Activity } from '../../../shared/models/activity.model';
import { Unit } from '../../../shared/models/unit.model';

@Component({
  selector: 'app-activity-form',
  templateUrl: './activity-form.component.html',
  styleUrls: ['./activity-form.component.scss']
})
export class ActivityFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() loading = false;
  @Input() activity: Activity | null = null;
  @Input() units: Unit[] = [];
  @Output() save = new EventEmitter<Partial<Activity>>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    description: [''],
    unitId: [null as number | null],
    unitCost: [0, [Validators.required, Validators.min(0)]],
    isActive: [true]
  });

  constructor(private fb: FormBuilder) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['activity']) {
      if (this.activity) {
        const { id, organizationId, createdAt, updatedAt, unit, ...rest } = this.activity;
        this.form.patchValue(rest);
      } else {
        this.form.reset({
          name: '',
          description: '',
          unitId: null,
          unitCost: 0,
          isActive: true
        });
      }
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.save.emit(this.form.getRawValue() as Partial<Activity>);
  }
}
