import { Component, OnInit } from '@angular/core';
import { ProductClassification } from '../../../shared/models/product-classification.model';
import { ProductClassificationsService } from '../../../core/services/product-classifications.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-product-classifications-list',
  templateUrl: './product-classifications-list.component.html',
  styleUrls: ['./product-classifications-list.component.scss']
})
export class ProductClassificationsListComponent implements OnInit {
  classifications: ProductClassification[] = [];
  loading = false;
  searchTerm = '';
  showForm = false;
  formLoading = false;
  selectedClassification: ProductClassification | null = null;

  constructor(
    private classificationsService: ProductClassificationsService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.loadClassifications();
  }

  loadClassifications(): void {
    this.loading = true;
    this.classificationsService.getAll().subscribe({
      next: (data) => {
        this.classifications = data.filter(classification =>
          classification.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          (classification.description && classification.description.toLowerCase().includes(this.searchTerm.toLowerCase()))
        );
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading classifications:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar las clasificaciones'
        });
        this.loading = false;
      }
    });
  }

  deleteClassification(id: number): void {
    this.classificationsService.delete(id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Clasificación eliminada correctamente'
        });
        this.loadClassifications();
      },
      error: (error) => {
        console.error('Error deleting classification:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al eliminar la clasificación'
        });
      }
    });
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES');
  }

  showClassificationForm(): void {
    this.selectedClassification = null;
    this.showForm = true;
  }

  editClassification(classification: ProductClassification): void {
    this.selectedClassification = classification;
    this.showForm = true;
  }

  onSave(classification: Partial<ProductClassification>): void {
    this.formLoading = true;
    
    if (this.selectedClassification) {
      // Update existing classification
      this.classificationsService.update(this.selectedClassification.id, classification as any).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Clasificación actualizada correctamente'
          });
          this.loadClassifications();
          this.onCancel();
        },
        error: (error) => {
          console.error('Error updating classification:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al actualizar la clasificación'
          });
          this.formLoading = false;
        }
      });
    } else {
      // Create new classification
      this.classificationsService.create(classification as any).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Clasificación creada correctamente'
          });
          this.loadClassifications();
          this.onCancel();
        },
        error: (error) => {
          console.error('Error creating classification:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al crear la clasificación'
          });
          this.formLoading = false;
        }
      });
    }
  }

  onCancel(): void {
    this.showForm = false;
    this.formLoading = false;
    this.selectedClassification = null;
  }
}
