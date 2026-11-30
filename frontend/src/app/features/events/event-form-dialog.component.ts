import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { EventService } from '../../core/services/event.service';
import { ChurchEvent, RecurringEventResult } from '../../core/models/event.model';
import { apiErrorMessage, fromIsoDate, toIsoDate } from '../../core/utils';

export interface EventDialogData {
  event?: ChurchEvent;
}

@Component({
  selector: 'app-event-form-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatSlideToggleModule
  ],
  templateUrl: './event-form-dialog.component.html',
  styleUrl: './event-form-dialog.component.scss'
})
export class EventFormDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly events = inject(EventService);
  private readonly ref = inject(MatDialogRef<EventFormDialogComponent, ChurchEvent | RecurringEventResult>);
  readonly data = inject<EventDialogData>(MAT_DIALOG_DATA);

  readonly saving = signal(false);
  readonly error = signal('');
  readonly isEdit = !!this.data.event;

  readonly days = [
    { value: 0, label: 'Sunday' },
    { value: 1, label: 'Monday' },
    { value: 2, label: 'Tuesday' },
    { value: 3, label: 'Wednesday' },
    { value: 4, label: 'Thursday' },
    { value: 5, label: 'Friday' },
    { value: 6, label: 'Saturday' }
  ];

  readonly form = this.fb.nonNullable.group(
    {
      name: [this.data.event?.name ?? '', [Validators.required, Validators.maxLength(150)]],
      description: [this.data.event?.description ?? ''],
      isRecurring: [false],
      recurringDay: [0],
      recurringDuration: ['month'],
      serviceMode: ['single'],
      firstServiceStartTime: ['09:00'],
      firstServiceEndTime: ['11:00'],
      secondServiceStartTime: ['16:00'],
      secondServiceEndTime: ['18:00'],
      isMultiDay: [this.data.event?.isMultiDay ?? false],
      startDate: [fromIsoDate(this.data.event?.startDate) as Date | null],
      endDate: [fromIsoDate(this.data.event?.endDate) as Date | null]
    },
    { validators: eventFormValid }
  );

  get isRecurring(): boolean {
    return this.form.controls.isRecurring.value;
  }

  get isMultiDay(): boolean {
    return this.form.controls.isMultiDay.value;
  }

  get isTwoServices(): boolean {
    return this.form.controls.serviceMode.value === 'two';
  }

  get selectedDayLabel(): string {
    return this.days.find((day) => day.value === this.form.controls.recurringDay.value)?.label ?? 'selected day';
  }

  toggleRecurring(): void {
    this.form.updateValueAndValidity();
  }

  toggleMultiDay(): void {
    if (!this.isMultiDay) {
      this.form.controls.endDate.setValue(this.form.controls.startDate.value);
    }
    this.form.updateValueAndValidity();
  }

  toggleServiceMode(): void {
    this.form.updateValueAndValidity();
  }

  submit(): void {
    this.error.set('');
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving()) {
      return;
    }

    const value = this.form.getRawValue();
    if (value.isRecurring) {
      this.submitRecurring(value);
      return;
    }

    const startDate = toIsoDate(value.startDate);
    const endDate = value.isMultiDay ? toIsoDate(value.endDate) : startDate;
    if (!startDate || !endDate) {
      this.error.set('Choose a valid date.');
      return;
    }

    const payload = {
      name: value.name.trim(),
      description: value.description.trim() || null,
      isMultiDay: value.isMultiDay,
      startDate,
      endDate
    };

    this.saving.set(true);
    const request = this.data.event
      ? this.events.update(this.data.event.id, payload)
      : this.events.create(payload);

    request.subscribe({
      next: (event) => {
        this.saving.set(false);
        this.ref.close(event);
      },
      error: (error: unknown) => {
        this.saving.set(false);
        this.error.set(apiErrorMessage(error, 'Could not save this event.'));
      }
    });
  }

  private submitRecurring(value: {
    name: string;
    description: string;
    recurringDay: number;
    recurringDuration: string;
    serviceMode: string;
    firstServiceStartTime: string;
    firstServiceEndTime: string;
    secondServiceStartTime: string;
    secondServiceEndTime: string;
  }): void {
    this.saving.set(true);
    this.events
      .createRecurring({
        name: value.name.trim(),
        description: value.description.trim() || null,
        dayOfWeek: value.recurringDay,
        duration: value.recurringDuration as 'month' | 'year',
        serviceMode: value.serviceMode as 'single' | 'two',
        firstServiceStartTime: value.firstServiceStartTime,
        firstServiceEndTime: value.firstServiceEndTime,
        secondServiceStartTime: value.serviceMode === 'two' ? value.secondServiceStartTime : null,
        secondServiceEndTime: value.serviceMode === 'two' ? value.secondServiceEndTime : null
      })
      .subscribe({
        next: (result) => {
          this.saving.set(false);
          this.ref.close(result);
        },
        error: (error: unknown) => {
          this.saving.set(false);
          this.error.set(apiErrorMessage(error, 'Could not generate the recurring events.'));
        }
      });
  }

  cancel(): void {
    this.ref.close();
  }
}

function eventFormValid(control: AbstractControl): ValidationErrors | null {
  const isRecurring = control.get('isRecurring')?.value as boolean;
  if (isRecurring) {
    const firstStart = control.get('firstServiceStartTime')?.value as string;
    const firstEnd = control.get('firstServiceEndTime')?.value as string;
    const secondStart = control.get('secondServiceStartTime')?.value as string;
    const secondEnd = control.get('secondServiceEndTime')?.value as string;
    const serviceMode = control.get('serviceMode')?.value as string;
    if (!firstStart || !firstEnd) {
      return { firstServiceRequired: true };
    }
    if (firstEnd <= firstStart) {
      return { firstServiceInvalid: true };
    }
    if (serviceMode === 'two') {
      if (!secondStart || !secondEnd) {
        return { secondServiceRequired: true };
      }
      if (secondEnd <= secondStart) {
        return { secondServiceInvalid: true };
      }
      if (secondStart < firstEnd) {
        return { serviceOverlap: true };
      }
    }
    return null;
  }

  const start = control.get('startDate')?.value as Date | null;
  if (!start) {
    return { startDateRequired: true };
  }

  const isMultiDay = control.get('isMultiDay')?.value as boolean;
  if (!isMultiDay) {
    return null;
  }
  const end = control.get('endDate')?.value as Date | null;
  if (!end) {
    return { dateRangeRequired: true };
  }
  return start <= end ? null : { dateRangeInvalid: true };
}
