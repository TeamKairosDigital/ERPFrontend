import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductClassification } from '../../../shared/models/product-classification.model';

@Component({
  selector: 'app-product-classification-form',
  templateUrl: './product-classification-form.component.html',
  styleUrls: ['./product-classification-form.component.scss']
})
export class ProductClassificationFormComponent implements OnInit {
  @Input() classification: ProductClassification | null = null;
  @Input() loading = false;
  @Output() save = new EventEmitter<Partial<ProductClassification>>();
  @Output() cancel = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', Validators.maxLength(500)],
      showInPurchases: [true],
      showInSales: [true],
      isActive: [true]
    });
  }

  ngOnInit(): void {
    if (this.classification) {
      this.form.patchValue({
        name: this.classification.name,
        description: this.classification.description,
        showInPurchases: this.classification.showInPurchases,
        showInSales: this.classification.showInSales,
        isActive: this.classification.isActive
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.save.emit(this.form.value);
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      control?.markAsTouched();
    });
  }
}
