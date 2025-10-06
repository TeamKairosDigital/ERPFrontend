import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Warehouse } from '../models/warehouse.models';

@Component({
  selector: 'app-warehouse-form',
  templateUrl: './warehouse-form.component.html',
  styleUrls: ['./warehouse-form.component.scss']
})
export class WarehouseFormComponent implements OnInit {
  @Input() visible = false;
  @Input() model: Warehouse | null = null;
  @Input() loading = false;
  @Output() save = new EventEmitter<Partial<Warehouse>>();
  @Output() cancel = new EventEmitter<void>();

  typeOptions = [
    { label: 'Principal', value: 'Principal' },
    { label: 'Secundario', value: 'Secundario' },
    { label: 'Temporal', value: 'Temporal' }
  ];

  form = this.fb.group({
    name: ['', Validators.required],
    type: [''],
    location: [''],
    responsiblePerson: [''],
    isActive: [true],
    description: ['']
  });

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    if (this.model) {
      this.form.patchValue(this.model);
    } else {
      this.form.reset({
        name: '',
        type: '',
        location: '',
        responsiblePerson: '',
        isActive: true,
        description: ''
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.save.emit(this.form.value as Partial<Warehouse>);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}