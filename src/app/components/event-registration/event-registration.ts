import {
  Component,
  computed,
  ElementRef,
  input,
  OnChanges,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideCheck, LucideTicket, LucideX } from '@lucide/angular';
import { CampusEvent } from '../../models/event.model';

@Component({
  selector: 'app-event-registration',
  imports: [ReactiveFormsModule, LucideTicket, LucideX, LucideCheck],
  templateUrl: './event-registration.html',
  styleUrl: './event-registration.css',
})
export class EventRegistration implements OnChanges {
  readonly event = input.required<CampusEvent>();
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('registration');
  readonly completed = signal(false);
  readonly ticketOptions = [1, 2, 3, 4];
  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S.*\S/), Validators.maxLength(80)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, Validators.maxLength(254)],
    }),
    tickets: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(4)],
    }),
  });

  readonly controls = this.form.controls;
  readonly quantity = toSignal(this.controls.tickets.valueChanges, {
    initialValue: this.controls.tickets.value,
  });
  readonly total = computed(() => this.quantity() * this.event().price);

  ngOnChanges() {
    // Angular can reuse EventDetails when only the route ID changes.
    const dialog = this.dialog()?.nativeElement;
    if (dialog?.open) dialog.close();
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.completed.set(true);
  }

  reset() {
    this.form.reset();
    this.completed.set(false);
  }
}
