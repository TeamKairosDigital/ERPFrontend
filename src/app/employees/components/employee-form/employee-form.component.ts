import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Employee } from '../../../shared/models/employee.model';
import { Position, PositionDto } from '../../../shared/models/position.model';
import { EmployeeType, EmployeeTypeDto } from '../../../shared/models/employee-type.model';
// import { PaymentPeriod, PaymentPeriodOptions } from '../../../shared/models/payment-period.model';
import { PositionsService } from '../../../core/services/positions.service';
import { EmployeeTypesService } from '../../../core/services/employee-types.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnChanges, OnInit {
  @Input() visible = false;
  @Input() loading = false;
  @Input() model: Employee | null = null;
  @Output() save = new EventEmitter<Partial<Employee>>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.maxLength(100)]],
    lastName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: [''],
    employeeNumber: ['', Validators.required],
    positionId: [null as number | null],
    employeeTypeId: [null as number | null],
    salary: [0 as number, [Validators.required, Validators.min(0)]],
    paymentPeriod: ['Monthly'],
    hireDate: [new Date().toISOString().substring(0,10), Validators.required],
    rfc: [''],
    address: [''],
    isAlsoClient: [false],
    commercialName: [''],
    clientEmail: [''],
    clientPhone: [''],
    clientRfc: [''],
    clientAddress: ['']
  });

  // Datos para los dropdowns
  positions: Position[] = [];
  employeeTypes: EmployeeType[] = [];
  paymentPeriodOptions = [
    { label: 'Por Hora', value: 'Hourly' },
    { label: 'Diario', value: 'Daily' },
    { label: 'Semanal', value: 'Weekly' },
    { label: 'Quincenal', value: 'BiWeekly' },
    { label: 'Mensual', value: 'Monthly' }
  ];

  // Estados de los modales
  positionModalVisible = false;
  employeeTypeModalVisible = false;
  positionModalLoading = false;
  employeeTypeModalLoading = false;
  editingPosition: Position | null = null;
  editingEmployeeType: EmployeeType | null = null;

  constructor(
    private fb: FormBuilder,
    private positionsService: PositionsService,
    private employeeTypesService: EmployeeTypesService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loadPositions();
    this.loadEmployeeTypes();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['model']) {
      if (this.model) {
        const { id, createdAt, updatedAt, organizationId, clientId, positionName, employeeTypeName, ...rest } = this.model;
        this.form.patchValue({
          ...rest,
          hireDate: (this.model.hireDate || '').substring(0,10)
        });
      } else {
        this.form.reset({
          firstName: '', lastName: '', email: '', phoneNumber: '', employeeNumber: '', 
          positionId: null, employeeTypeId: null, salary: 0, paymentPeriod: 'Monthly', 
          hireDate: new Date().toISOString().substring(0,10), rfc: '', address: '', 
          isAlsoClient: false, commercialName: '', clientEmail: '', clientPhone: '', 
          clientRfc: '', clientAddress: ''
        });
      }
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.save.emit(this.form.getRawValue() as Partial<Employee>);
  }

  // Métodos para cargar datos
  loadPositions() {
    this.positionsService.getAll().subscribe({
      next: (positions) => this.positions = positions,
      error: (error: any) => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al cargar puestos' })
    });
  }

  loadEmployeeTypes() {
    this.employeeTypesService.getAll().subscribe({
      next: (types) => this.employeeTypes = types,
      error: (error: any) => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al cargar tipos de empleado' })
    });
  }

  // Métodos para manejar modales de Position
  openPositionModal(position?: Position) {
    this.editingPosition = position || null;
    this.positionModalVisible = true;
  }

  closePositionModal() {
    this.positionModalVisible = false;
    this.editingPosition = null;
  }

  savePosition(positionDto: PositionDto) {
    this.positionModalLoading = true;
    
    if (this.editingPosition) {
      this.positionsService.update(this.editingPosition.id, positionDto).subscribe({
        next: () => {
          this.messageService.add({ 
            severity: 'success', 
            summary: 'Éxito', 
            detail: 'Puesto actualizado' 
          });
          this.loadPositions();
          this.closePositionModal();
        },
        error: (error: any) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al guardar puesto' });
        },
        complete: () => {
          this.positionModalLoading = false;
        }
      });
    } else {
      this.positionsService.create(positionDto).subscribe({
        next: () => {
          this.messageService.add({ 
            severity: 'success', 
            summary: 'Éxito', 
            detail: 'Puesto creado' 
          });
          this.loadPositions();
          this.closePositionModal();
        },
        error: (error: any) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al guardar puesto' });
        },
        complete: () => {
          this.positionModalLoading = false;
        }
      });
    }
  }

  deletePosition(position: Position) {
    if (confirm(`¿Estás seguro de eliminar el puesto "${position.name}"?`)) {
      this.positionsService.delete(position.id).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Puesto eliminado' });
          this.loadPositions();
        },
        error: (error: any) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al eliminar puesto' });
        }
      });
    }
  }

  // Métodos para manejar modales de EmployeeType
  openEmployeeTypeModal(employeeType?: EmployeeType) {
    this.editingEmployeeType = employeeType || null;
    this.employeeTypeModalVisible = true;
  }

  closeEmployeeTypeModal() {
    this.employeeTypeModalVisible = false;
    this.editingEmployeeType = null;
  }

  saveEmployeeType(employeeTypeDto: EmployeeTypeDto) {
    this.employeeTypeModalLoading = true;
    
    if (this.editingEmployeeType) {
      this.employeeTypesService.update(this.editingEmployeeType.id, employeeTypeDto).subscribe({
        next: () => {
          this.messageService.add({ 
            severity: 'success', 
            summary: 'Éxito', 
            detail: 'Tipo de empleado actualizado' 
          });
          this.loadEmployeeTypes();
          this.closeEmployeeTypeModal();
        },
        error: (error: any) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al guardar tipo de empleado' });
        },
        complete: () => {
          this.employeeTypeModalLoading = false;
        }
      });
    } else {
      this.employeeTypesService.create(employeeTypeDto).subscribe({
        next: () => {
          this.messageService.add({ 
            severity: 'success', 
            summary: 'Éxito', 
            detail: 'Tipo de empleado creado' 
          });
          this.loadEmployeeTypes();
          this.closeEmployeeTypeModal();
        },
        error: (error: any) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al guardar tipo de empleado' });
        },
        complete: () => {
          this.employeeTypeModalLoading = false;
        }
      });
    }
  }

  deleteEmployeeType(employeeType: EmployeeType) {
    if (confirm(`¿Estás seguro de eliminar el tipo de empleado "${employeeType.name}"?`)) {
      this.employeeTypesService.delete(employeeType.id).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Tipo de empleado eliminado' });
          this.loadEmployeeTypes();
        },
        error: (error: any) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al eliminar tipo de empleado' });
        }
      });
    }
  }

  // Métodos de búsqueda (placeholder para funcionalidad futura)
  onPositionSearch(event: any) {
    // Implementar búsqueda en tiempo real si es necesario
  }

  onEmployeeTypeSearch(event: any) {
    // Implementar búsqueda en tiempo real si es necesario
  }
}