import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { TablePageEvent } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { FormBuilder, FormArray, FormGroup, Validators } from '@angular/forms';
import { WorkOrdersService, WorkOrder, WorkOrderCreate } from '../services/work-orders.service';
import { BiologicalProductPhase } from '../services/biological-product-phases.service';
import { BiologicalPhaseStatusService } from '../services/biological-phase-status.service';
import { ActivitiesService } from '../../../../core/services/activities.service';
import { EmployeesService } from '../../../../employees/core/services/employees.service';
import { ProductsService } from '../../../../inventory/services/products.service';
import { ExtraCostsService } from '../services/extra-costs.service';
import { RegionLotsService } from '../services/region-lots.service';
import { UnitsService } from '../../../../inventory/services/units.service';

@Component({
  selector: 'app-work-orders',
  templateUrl: './work-orders.component.html',
  styleUrls: ['./work-orders.component.scss']
})
export class WorkOrdersComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() phase: BiologicalProductPhase | null = null;
  @Output() close = new EventEmitter<void>();

  loading = false;
  workOrders: WorkOrder[] = [];
  showWorkOrderForm = false;
  editingWorkOrder: WorkOrder | null = null;

  // Opciones para los dropdowns
  activityOptions: any[] = [];
  employeeOptions: any[] = [];
  productOptions: any[] = [];
  extraCostOptions: any[] = [];
  regionLotOptions: any[] = [];
  unitOptions: any[] = [];
  statusOptions: any[] = [];

  workOrderForm = this.fb.group({
    date: ['', Validators.required],
    activityId: [null as number | null, Validators.required],
    regionLotId: [null as number | null],
    seasonStart: [''],
    seasonEnd: [''],
    isActive: [true],
    statusId: [1], // Por defecto "Pendiente"
    employees: this.fb.array([]),
    materials: this.fb.array([]),
    extraCosts: this.fb.array([])
  });

  constructor(
    private fb: FormBuilder,
    private workOrdersService: WorkOrdersService,
    private activitiesService: ActivitiesService,
    private employeesService: EmployeesService,
    private productsService: ProductsService,
    private extraCostsService: ExtraCostsService,
    private regionLotsService: RegionLotsService,
    private unitsService: UnitsService,
    private statusService: BiologicalPhaseStatusService,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.loadOptions();
    if (this.phase) {
      this.loadWorkOrders();
    }
    
    // Listener para cuando cambie la actividad seleccionada
    this.workOrderForm.get('activityId')?.valueChanges.subscribe(activityId => {
      if (activityId) {
        this.onActivityChange(activityId);
      }
    });
  }

  ngOnChanges(): void {
    if (this.phase) {
      this.loadWorkOrders();
    }
  }

  loadOptions(): void {
    // Cargar actividades con información de unidad y costo
    this.activitiesService.getAll().subscribe({
      next: (activities: any[]) => {
        this.activityOptions = activities.map((activity: any) => ({
          label: activity.name,
          value: activity.id,
          unitId: activity.unitId,
          unitCost: activity.unitCost,
          unit: activity.unit
        }));
      }
    });

    // Cargar empleados
    this.employeesService.getPaged({ page: 1, pageSize: 1000 }).subscribe({
      next: (result: any) => {
        console.log('Employees service result:', result);
        if (result && result.items && Array.isArray(result.items)) {
          this.employeeOptions = result.items.map((employee: any) => ({
            label: `${employee.firstName} ${employee.lastName}`,
            value: employee.id
          }));
          console.log('Employee options loaded:', this.employeeOptions);
        } else {
          console.log('No employees data found, result:', result);
          this.employeeOptions = [];
        }
      },
      error: (err) => {
        console.error('Error loading employees:', err);
        this.employeeOptions = [];
      }
    });

    // Cargar productos
    this.productsService.getAll().subscribe({
      next: (products) => {
        this.productOptions = products.map(product => ({
          label: product.name,
          value: product.id,
          unitId: product.unitId,
          unitCost: product.cost
        }));
      }
    });

    // Cargar costos extras
    this.extraCostsService.getAll().subscribe({
      next: (extraCosts) => {
        this.extraCostOptions = extraCosts.map(extraCost => ({
          label: extraCost.name,
          value: extraCost.id,
          unitId: extraCost.unitId,
          unitCost: extraCost.unitCost
        }));
      }
    });

    // Cargar regiones/lotes
    this.regionLotsService.getAll().subscribe({
      next: (regionLots) => {
        this.regionLotOptions = regionLots.map(regionLot => ({
          label: regionLot.name,
          value: regionLot.id
        }));
      }
    });

    // Cargar unidades
    this.unitsService.getAll().subscribe({
      next: (units) => {
        this.unitOptions = units.map(unit => ({
          label: `${unit.name} (${unit.abbreviation})`,
          value: unit.id
        }));
      }
    });

    // Cargar estatus
    this.statusService.getAll().subscribe({
      next: (statuses) => {
        console.log('Statuses loaded:', statuses);
        this.statusOptions = statuses.map(status => ({
          label: status.name,
          value: status.id,
          color: status.color
        }));
        console.log('Status options:', this.statusOptions);
      },
      error: (error) => {
        console.error('Error loading statuses:', error);
        this.msg.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar los estatus'
        });
      }
    });
  }

  loadWorkOrders(): void {
    if (!this.phase) return;
    
    this.loading = true;
    this.workOrdersService.getByPhaseId(this.phase.id).subscribe({
      next: (workOrders) => {
        this.workOrders = workOrders;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading work orders:', err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudieron cargar las órdenes de trabajo'});
        this.loading = false;
      }
    });
  }

  newWorkOrder(): void {
    this.editingWorkOrder = null;
    this.initializeWorkOrderForm();
    
    // Si la fase es de cosecha (isDefault = true), buscar y seleccionar la actividad de cosecha por defecto
    if (this.phase?.isDefault) {
      const harvestActivity = this.activityOptions.find(activity => 
        activity.label.toLowerCase().includes('cosecha') || 
        activity.label.toLowerCase().includes('harvest')
      );
      
      if (harvestActivity) {
        this.workOrderForm.patchValue({
          activityId: harvestActivity.value
        });
        // Esto activará automáticamente el onActivityChange
      }
    }
    
    this.showWorkOrderForm = true;
  }

  editWorkOrder(workOrder: WorkOrder): void {
    this.loading = true;
    // Obtener los datos completos de la orden de trabajo desde el backend
    this.workOrdersService.get(workOrder.id).subscribe({
      next: (fullWorkOrder: WorkOrder) => {
        console.log('Full work order data loaded:', fullWorkOrder);
        this.editingWorkOrder = fullWorkOrder;
        this.initializeWorkOrderForm();
        this.showWorkOrderForm = true;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error loading work order details:', err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudieron cargar los detalles de la orden de trabajo'});
        this.loading = false;
      }
    });
  }

  deleteWorkOrder(workOrder: WorkOrder): void {
    if (!confirm('¿Eliminar esta orden de trabajo?')) return;
    
    this.loading = true;
    this.workOrdersService.delete(workOrder.id).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Eliminado', detail:'Orden de trabajo eliminada'});
        this.loadWorkOrders();
      },
      error: (err) => {
        console.error('Error deleting work order:', err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo eliminar la orden de trabajo'});
        this.loading = false;
      }
    });
  }

  onWorkOrderFormSave(payload: any): void {
    if (!this.phase) return;

    this.loading = true;
    
    // Recolectar empleados válidos con sus materiales y costos extras
    const validEmployees = this.employees.controls
      .filter((employeeForm: any) => {
        const employeeId = employeeForm.get('employeeId')?.value;
        const quantity = employeeForm.get('quantity')?.value;
        return employeeId && quantity >= 0;
      });

    // Crear el objeto de datos para la orden de trabajo
    const workOrderData: WorkOrderCreate = {
      date: payload.date,
      activityId: Number(payload.activityId), // Asegurar que sea number
      regionLotId: payload.regionLotId ? Number(payload.regionLotId) : undefined,
      biologicalProductPhaseId: this.phase.id,
      seasonStart: payload.seasonStart || null,
      seasonEnd: payload.seasonEnd || null,
      isActive: Boolean(payload.isActive), // Asegurar que sea boolean
      statusId: Number(payload.statusId), // Asegurar que sea number
      employees: validEmployees.map((employeeForm: any) => {
        const employeeMaterials = employeeForm.get('materials') as FormArray;
        const employeeExtraCosts = employeeForm.get('extraCosts') as FormArray;
        
        // Recolectar materiales válidos de este empleado
        const materials = employeeMaterials.controls
          .filter((materialForm: any) => {
            const materialValue = materialForm.value;
            return materialValue.productId && materialValue.quantity >= 0;
          })
          .map((materialForm: any) => materialForm.value);
        
        // Recolectar costos extras válidos de este empleado
        const extraCosts = employeeExtraCosts.controls
          .filter((extraCostForm: any) => {
            const extraCostValue = extraCostForm.value;
            return extraCostValue.extraCostId && extraCostValue.quantity >= 0;
          })
          .map((extraCostForm: any) => extraCostForm.value);
        
        return {
          employeeId: Number(employeeForm.get('employeeId')?.value),
          unitId: Number(employeeForm.get('unitId')?.value),
          quantity: Number(employeeForm.get('quantity')?.value),
          unitCost: Number(employeeForm.get('unitCost')?.value),
          regionLotId: employeeForm.get('regionLotId')?.value ? Number(employeeForm.get('regionLotId')?.value) : undefined,
          materials: materials,
          extraCosts: extraCosts
        };
      }),
      materials: [], // Se mantienen vacíos
      extraCosts: [] // Se mantienen vacíos
    };

    console.log('Sending work order data:', workOrderData);
    console.log('Employees count:', workOrderData.employees.length);
    console.log('Materials count:', workOrderData.materials.length);
    console.log('Extra costs count:', workOrderData.extraCosts.length);
    console.log('isActive type:', typeof workOrderData.isActive, 'value:', workOrderData.isActive);
    console.log('statusId type:', typeof workOrderData.statusId, 'value:', workOrderData.statusId);

    const obs: any = this.editingWorkOrder
      ? this.workOrdersService.update(this.editingWorkOrder.id, workOrderData as any)
      : this.workOrdersService.create(workOrderData as any);

    (obs as any).subscribe({
      next: (savedWorkOrder: WorkOrder) => {
        this.msg.add({severity:'success', summary:'Guardado', detail:'Orden de trabajo guardada'});
        
        // Si el estatus es "Finalizado" (ID = 3) y la fase es de cosecha, actualizar el stock
        if (payload.statusId === 3 && this.phase?.isDefault) {
          this.msg.add({
            severity:'info', 
            summary:'Stock Actualizado', 
            detail:'El stock del producto ha sido actualizado automáticamente'
          });
        }
        
        this.showWorkOrderForm = false;
        this.loadWorkOrders();
      },
      error: (err: any) => {
        console.error('Error saving work order:', err);
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo guardar la orden de trabajo'});
        this.loading = false;
      },
      complete: () => { this.loading = false; }
    });
  }

  onWorkOrderFormCancel(): void {
    this.showWorkOrderForm = false;
    this.editingWorkOrder = null;
  }

  onClose(): void {
    this.close.emit();
  }

  initializeWorkOrderForm(): void {
    // console.log('Initializing work order form...');
    // console.log('Editing work order:', this.editingWorkOrder);
    
    // Limpiar el formulario
    this.workOrderForm.reset();
    this.employees.clear();
    
    if (this.editingWorkOrder) {
      // console.log('Loading existing work order data...');
      // console.log('Employees:', this.editingWorkOrder.employees);
      // console.log('Materials:', this.editingWorkOrder.materials);
      // console.log('Extra costs:', this.editingWorkOrder.extraCosts);
      
      // Formatear fechas correctamente
      const formatDate = (dateStr: string | undefined) => {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        return date.toISOString().split('T')[0];
      };

      // Modo edición - cargar datos existentes
      this.workOrderForm.patchValue({
        date: formatDate(this.editingWorkOrder.date),
        activityId: this.editingWorkOrder.activityId,
        regionLotId: this.editingWorkOrder.regionLotId,
        seasonStart: formatDate(this.editingWorkOrder.seasonStart),
        seasonEnd: formatDate(this.editingWorkOrder.seasonEnd),
        isActive: this.editingWorkOrder.isActive,
        statusId: this.editingWorkOrder.statusId
      });

      // Cargar empleados con sus materiales y costos extras
      this.editingWorkOrder.employees.forEach((emp, empIndex) => {
        // console.log(`Loading employee ${empIndex}:`, emp);
        const employeeForm = this.fb.group({
          employeeId: [emp.employeeId, Validators.required],
          unitId: [emp.unitId, Validators.required],
          quantity: [emp.quantity, [Validators.required, Validators.min(0.01)]],
          unitCost: [emp.unitCost, [Validators.required, Validators.min(0)]],
          regionLotId: [emp.regionLotId],
          materials: this.fb.array([]),
          extraCosts: this.fb.array([])
        });
        this.employees.push(employeeForm);

        // Cargar materiales de este empleado específico
        if (emp.materials && emp.materials.length > 0) {
          emp.materials.forEach((material, materialIndex) => {
            // console.log(`Loading material ${materialIndex} for employee ${empIndex}:`, material);
            const materialForm = this.fb.group({
              productId: [material.productId, Validators.required],
              unitId: [material.unitId, Validators.required],
              quantity: [material.quantity, [Validators.required, Validators.min(0.01)]],
              unitCost: [material.unitCost, [Validators.required, Validators.min(0)]]
            });
            this.getEmployeeMaterials(empIndex).push(materialForm);
          });
        }

        // Cargar costos extras de este empleado específico
        if (emp.extraCosts && emp.extraCosts.length > 0) {
          emp.extraCosts.forEach((extraCost, extraCostIndex) => {
            // console.log(`Loading extra cost ${extraCostIndex} for employee ${empIndex}:`, extraCost);
            const extraCostForm = this.fb.group({
              extraCostId: [extraCost.extraCostId, Validators.required],
              unitId: [extraCost.unitId, Validators.required],
              quantity: [extraCost.quantity, [Validators.required, Validators.min(0.01)]],
              unitCost: [extraCost.unitCost, [Validators.required, Validators.min(0)]]
            });
            this.getEmployeeExtraCosts(empIndex).push(extraCostForm);
          });
        }
      });

      // console.log('Form initialized with data');
      // console.log('Form value:', this.workOrderForm.value);
    } else {
      // Modo creación - agregar un empleado por defecto
      // console.log('Creating new work order form');
      this.addEmployee();
    }
  }

  // Métodos para obtener FormArrays
  getEmployees(): FormArray {
    return this.workOrderForm.get('employees') as FormArray;
  }

  getMaterials(): FormArray {
    return this.workOrderForm.get('materials') as FormArray;
  }

  getExtraCosts(): FormArray {
    return this.workOrderForm.get('extraCosts') as FormArray;
  }

  // Métodos para manejar empleados
  get employees(): FormArray {
    return this.workOrderForm.get('employees') as FormArray;
  }

  addEmployee(): void {
    // Obtener la actividad seleccionada para usar su unidad y costo por defecto
    const selectedActivityId = this.workOrderForm.get('activityId')?.value;
    const selectedActivity = this.activityOptions.find(activity => activity.value === selectedActivityId);
    
    const employeeForm = this.fb.group({
      employeeId: [null, Validators.required],
      unitId: [selectedActivity?.unitId || null, Validators.required],
      quantity: [0, [Validators.required, Validators.min(0.01)]],
      unitCost: [selectedActivity?.unitCost || 0, [Validators.required, Validators.min(0)]],
      regionLotId: [null],
      materials: this.fb.array([]),
      extraCosts: this.fb.array([])
    });
    this.employees.push(employeeForm);
  }

  removeEmployee(index: number): void {
    this.employees.removeAt(index);
  }

  // Métodos para manejar materiales por empleado
  getEmployeeMaterials(employeeIndex: number): FormArray {
    return this.employees.at(employeeIndex).get('materials') as FormArray;
  }

  addMaterialToEmployee(employeeIndex: number): void {
    const materialForm = this.fb.group({
      productId: [null, Validators.required],
      unitId: [null, Validators.required],
      quantity: [0, [Validators.required, Validators.min(0.01)]],
      unitCost: [0, [Validators.required, Validators.min(0)]]
    });
    this.getEmployeeMaterials(employeeIndex).push(materialForm);
  }

  removeMaterialFromEmployee(employeeIndex: number, materialIndex: number): void {
    this.getEmployeeMaterials(employeeIndex).removeAt(materialIndex);
  }

  // Métodos para manejar costos extras por empleado
  getEmployeeExtraCosts(employeeIndex: number): FormArray {
    return this.employees.at(employeeIndex).get('extraCosts') as FormArray;
  }

  addExtraCostToEmployee(employeeIndex: number): void {
    const extraCostForm = this.fb.group({
      extraCostId: [null, Validators.required],
      unitId: [null, Validators.required],
      quantity: [0, [Validators.required, Validators.min(0.01)]],
      unitCost: [0, [Validators.required, Validators.min(0)]]
    });
    this.getEmployeeExtraCosts(employeeIndex).push(extraCostForm);
  }

  removeExtraCostFromEmployee(employeeIndex: number, extraCostIndex: number): void {
    this.getEmployeeExtraCosts(employeeIndex).removeAt(extraCostIndex);
  }

  // Métodos para auto-poblado
  onMaterialSelected(employeeIndex: number, materialIndex: number, event: any): void {
    const selectedProductId = event.value;
    const materialForm = this.getEmployeeMaterials(employeeIndex).at(materialIndex);
    
    if (selectedProductId) {
      const selectedProduct = this.productOptions.find(p => p.value === selectedProductId);
      if (selectedProduct) {
        // Auto-poblar unidad y costo unitario del producto
        materialForm.patchValue({
          unitId: selectedProduct.unitId,
          unitCost: selectedProduct.unitCost
        });
      }
    } else {
      // Limpiar campos si no hay selección
      materialForm.patchValue({
        unitId: null,
        unitCost: 0
      });
    }
  }

  onExtraCostSelected(employeeIndex: number, extraCostIndex: number, event: any): void {
    const selectedExtraCostId = event.value;
    const extraCostForm = this.getEmployeeExtraCosts(employeeIndex).at(extraCostIndex);
    
    if (selectedExtraCostId) {
      const selectedExtraCost = this.extraCostOptions.find(ec => ec.value === selectedExtraCostId);
      if (selectedExtraCost) {
        // Auto-poblar unidad y costo unitario del costo extra
        extraCostForm.patchValue({
          unitId: selectedExtraCost.unitId,
          unitCost: selectedExtraCost.unitCost
        });
      }
    } else {
      // Limpiar campos si no hay selección
      extraCostForm.patchValue({
        unitId: null,
        unitCost: 0
      });
    }
  }

  // Calcular subtotal para empleado (solo trabajo)
  calculateEmployeeWorkSubtotal(employeeForm: any): number {
    const quantity = employeeForm.get('quantity')?.value || 0;
    const unitCost = employeeForm.get('unitCost')?.value || 0;
    return quantity * unitCost;
  }

  // Calcular subtotal para material
  calculateMaterialSubtotal(materialForm: any): number {
    const quantity = materialForm.get('quantity')?.value || 0;
    const unitCost = materialForm.get('unitCost')?.value || 0;
    return quantity * unitCost;
  }

  // Calcular subtotal para costo extra
  calculateExtraCostSubtotal(extraCostForm: any): number {
    const quantity = extraCostForm.get('quantity')?.value || 0;
    const unitCost = extraCostForm.get('unitCost')?.value || 0;
    return quantity * unitCost;
  }

  // Calcular subtotal total por empleado (trabajo + materiales + costos extras)
  calculateEmployeeTotalSubtotal(employeeForm: any): number {
    let total = this.calculateEmployeeWorkSubtotal(employeeForm);
    // console.log('Employee work subtotal:', total);
    
    // Sumar materiales del empleado
    const materials = employeeForm.get('materials') as FormArray;
    // console.log('Employee materials count:', materials.controls.length);
    materials.controls.forEach((control, index) => {
      const materialSubtotal = this.calculateMaterialSubtotal(control);
      // console.log(`Material ${index} subtotal:`, materialSubtotal);
      total += materialSubtotal;
    });
    
    // Sumar costos extras del empleado
    const extraCosts = employeeForm.get('extraCosts') as FormArray;
    // console.log('Employee extra costs count:', extraCosts.controls.length);
    extraCosts.controls.forEach((control, index) => {
      const extraCostSubtotal = this.calculateExtraCostSubtotal(control);
      // console.log(`Extra cost ${index} subtotal:`, extraCostSubtotal);
      total += extraCostSubtotal;
    });
    
    // console.log('Employee total subtotal:', total);
    return total;
  }

  // Calcular total general de toda la orden de trabajo
  calculateTotal(): number {
    let total = 0;
    // console.log('Calculating total...');
    // console.log('Number of employees:', this.employees.controls.length);
    
    // Sumar todos los empleados con sus materiales y costos extras
    this.employees.controls.forEach((control, index) => {
      const employeeTotal = this.calculateEmployeeTotalSubtotal(control);
      // console.log(`Employee ${index} total:`, employeeTotal);
      total += employeeTotal;
    });
    
    // console.log('Final calculated total:', total);
    return total;
  }


  getTotalCost(workOrder: WorkOrder): number {
    return workOrder.totalCost || 0;
  }

  getStatusName(statusId: number): string {
    const status = this.statusOptions.find(s => s.value === statusId);
    return status ? status.label : 'Desconocido';
  }

  getStatusColor(statusId: number): string {
    const status = this.statusOptions.find(s => s.value === statusId);
    return status ? status.color : '#6B7280';
  }

  updateWorkOrderStatus(workOrder: WorkOrder, newStatusId: number): void {
    this.workOrdersService.updateStatus(workOrder.id, newStatusId).subscribe({
      next: (updatedWorkOrder) => {
        // Actualizar la orden en la lista local
        const index = this.workOrders.findIndex(wo => wo.id === workOrder.id);
        if (index !== -1) {
          this.workOrders[index] = updatedWorkOrder;
        }
        
        this.msg.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Estatus de la orden actualizado correctamente'
        });
      },
      error: (error) => {
        console.error('Error updating work order status:', error);
        this.msg.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el estatus de la orden'
        });
      }
    });
  }

  onActivityChange(activityId: number): void {
    // Buscar la actividad seleccionada
    const selectedActivity = this.activityOptions.find(activity => activity.value === activityId);
    
    if (selectedActivity && selectedActivity.unitId && selectedActivity.unitCost) {
      // Actualizar todos los empleados con la unidad y costo por defecto de la actividad
      this.employees.controls.forEach(employeeControl => {
        employeeControl.patchValue({
          unitId: selectedActivity.unitId,
          unitCost: selectedActivity.unitCost
        });
      });
    }
  }
}
