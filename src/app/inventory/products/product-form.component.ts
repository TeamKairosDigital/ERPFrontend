import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Product, ProductType, ProductCreate } from '../models/product.models';
import { ProductClassificationsService, ProductClassification } from '../services/product-classifications.service';
import { UnitsService, Unit } from '../services/units.service';
import { WarehousesService } from '../services/warehouses.service';
import { Warehouse } from '../models/warehouse.models';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() model: Product | null = null;
  @Input() loading = false;
  @Output() save = new EventEmitter<Partial<Product>>();
  @Output() cancel = new EventEmitter<void>();

  typeOptions = [
    { label: 'Materia Prima', value: ProductType.RawMaterial },
    { label: 'Producto Terminado', value: ProductType.FinishedProduct },
    { label: 'Materia Prima y Producto Terminado', value: ProductType.RawMaterialAndFinishedProduct },
    { label: 'Servicio', value: ProductType.Service },
    { label: 'Producto Biológico', value: ProductType.BiologicalProduct },
    { label: 'Materiales e Insumos', value: ProductType.MaterialsAndSupplies }
  ];

  classificationOptions: ProductClassification[] = [];
  unitOptions: Unit[] = [];
  warehouseOptions: Warehouse[] = [];

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    sku: [''],
    type: [ProductType.FinishedProduct, Validators.required],
    price: [0], // No obligatorio
    cost: [0], // No obligatorio
    stockQuantity: [0],
    minStock: [0],
    isActive: [true],
    productClassificationId: [null as number | null],
    unitId: [null as number | null],
    productFamilyId: [null as number | null],
    productSubfamilyId: [null as number | null],
    warehouseId: [null as number | null]
  });

  constructor(
    private fb: FormBuilder,
    private classificationsService: ProductClassificationsService,
    private unitsService: UnitsService,
    private warehousesService: WarehousesService
  ) { }

  ngOnInit(): void {
    this.loadOptions();
    this.initializeForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['model'] || changes['visible']) {
      this.initializeForm();
    }
  }

  loadOptions(): void {
    // Cargar clasificaciones
    this.classificationsService.getAll().subscribe({
      next: (classifications) => {
        this.classificationOptions = classifications;
      },
      error: (err) => {
        console.error('Error loading classifications:', err);
        this.classificationOptions = [];
      }
    });

    // Cargar unidades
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

    // Cargar almacenes
    this.warehousesService.getAll().subscribe({
      next: (warehouses) => {
        console.log('Warehouses loaded:', warehouses);
        this.warehouseOptions = warehouses;
      },
      error: (err) => {
        console.error('Error loading warehouses:', err);
        this.warehouseOptions = [];
      }
    });
  }

  initializeForm(): void {
    // Siempre resetear primero para limpiar cualquier valor previo
    this.form.reset();
    
    if (this.model) {
      // Modo edición: cargar datos del producto
      this.form.patchValue({
        name: this.model.name,
        description: this.model.description || '',
        sku: this.model.sku || '',
        type: this.model.type,
        price: this.model.price,
        cost: this.model.cost,
        stockQuantity: this.model.stockQuantity,
        minStock: this.model.minStock,
        isActive: this.model.isActive,
        productClassificationId: this.model.productClassificationId || null,
        unitId: this.model.unitId || null,
        productFamilyId: this.model.productFamilyId || null,
        productSubfamilyId: this.model.productSubfamilyId || null,
        warehouseId: this.model.warehouseId || null
      });
    } else {
      // Modo creación: valores por defecto
      this.form.patchValue({
        name: '',
        description: '',
        sku: '',
        type: ProductType.FinishedProduct,
        price: 0,
        cost: 0,
        stockQuantity: 0,
        minStock: 0,
        isActive: true,
        productClassificationId: null,
        unitId: null,
        productFamilyId: null,
        productSubfamilyId: null,
        warehouseId: null
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.save.emit(this.form.value as Partial<Product>);
    }
  }

  onCancel(): void {
    this.form.reset();
    this.cancel.emit();
  }
}