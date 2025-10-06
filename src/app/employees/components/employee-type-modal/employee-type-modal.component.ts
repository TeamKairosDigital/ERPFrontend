import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeType, EmployeeTypeDto } from '../../../shared/models/employee-type.model';

@Component({
  selector: 'app-employee-type-modal',
  templateUrl: './employee-type-modal.component.html',
  styleUrls: ['./employee-type-modal.component.scss']
})
export class EmployeeTypeModalComponent {
  @Input() visible = false;
  @Input() loading = false;
  @Input() employeeType: EmployeeType | null = null;
  @Output() save = new EventEmitter<EmployeeTypeDto>();
  @Output() cancel = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', Validators.maxLength(500)]
    });
  }

  ngOnChanges() {
    if (this.employeeType) {
      this.form.patchValue({
        name: this.employeeType.name,
        description: this.employeeType.description || ''
      });
    } else {
      this.form.reset({
        name: '',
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
