import { Component, OnInit } from '@angular/core';
import { Activity, ActivityDto } from '../../../shared/models/activity.model';
import { Unit } from '../../../shared/models/unit.model';
import { ActivitiesService } from '../../../core/services/activities.service';
import { UnitsService } from '../../../core/services/units.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-activities-list',
  templateUrl: './activities-list.component.html',
  styleUrls: ['./activities-list.component.scss']
})
export class ActivitiesListComponent implements OnInit {
  activities: Activity[] = [];
  units: Unit[] = [];
  loading = false;
  searchTerm = '';
  showForm = false;
  formLoading = false;
  selectedActivity: Activity | null = null;

  constructor(
    private activitiesService: ActivitiesService,
    private unitsService: UnitsService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.loadActivities();
    this.loadUnits();
  }

  loadActivities(): void {
    this.loading = true;
    this.activitiesService.getAll().subscribe({
      next: (activities) => {
        this.activities = activities;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading activities:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar las actividades'
        });
        this.loading = false;
      }
    });
  }

  loadUnits(): void {
    this.unitsService.getAll().subscribe({
      next: (units) => {
        this.units = units.filter(unit => unit.isActive);
      },
      error: (error) => {
        console.error('Error loading units:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar las unidades'
        });
      }
    });
  }

  onSearch(): void {
    // La búsqueda se maneja en el template con el pipe
  }

  onDelete(activity: Activity): void {
    if (confirm(`¿Estás seguro de que quieres eliminar la actividad "${activity.name}"?`)) {
      this.activitiesService.delete(activity.id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Actividad eliminada correctamente'
          });
          this.loadActivities();
        },
        error: (error) => {
          console.error('Error deleting activity:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al eliminar la actividad'
          });
        }
      });
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES');
  }

  showActivityForm(): void {
    this.selectedActivity = null;
    this.showForm = true;
  }

  editActivity(activity: Activity): void {
    this.selectedActivity = activity;
    this.showForm = true;
  }

  onSave(activity: Partial<Activity>): void {
    this.formLoading = true;
    
    if (this.selectedActivity) {
      // Update existing activity
      this.activitiesService.update(this.selectedActivity.id, activity as ActivityDto).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Actividad actualizada correctamente'
          });
          this.loadActivities();
          this.onCancel();
        },
        error: (error) => {
          console.error('Error updating activity:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al actualizar la actividad'
          });
          this.formLoading = false;
        }
      });
    } else {
      // Create new activity
      this.activitiesService.create(activity as ActivityDto).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Actividad creada correctamente'
          });
          this.loadActivities();
          this.onCancel();
        },
        error: (error) => {
          console.error('Error creating activity:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al crear la actividad'
          });
          this.formLoading = false;
        }
      });
    }
  }

  onCancel(): void {
    this.showForm = false;
    this.formLoading = false;
    this.selectedActivity = null;
  }
}
