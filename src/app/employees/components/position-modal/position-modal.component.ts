import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Position, PositionDto } from '../../../shared/models/position.model';

@Component({
  selector: 'app-position-modal',
  templateUrl: './position-modal.component.html',
  styleUrls: ['./position-modal.component.scss']
})
export class PositionModalComponent {
  @Input() visible = false;
  @Input() loading = false;
  @Input() position: Position | null = null;
  @Output() save = new EventEmitter<PositionDto>();
  @Output() cancel = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      suggestedSalary: [0, [Validators.required, Validators.min(0)]],
      description: ['', Validators.maxLength(500)]
    });
  }

  ngOnChanges() {
    if (this.position) {
      this.form.patchValue({
        name: this.position.name,
        suggestedSalary: this.position.suggestedSalary,
        description: this.position.description || ''
      });
    } else {
      this.form.reset({
        name: '',
        suggestedSalary: 0,
        description: ''
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.save.emit(this.form.value);
  }
}
