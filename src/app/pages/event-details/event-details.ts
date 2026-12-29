import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  LucideArrowLeft,
  LucideCalendarDays,
  LucideHeart,
  LucideMapPin,
  LucideTicket,
} from '@lucide/angular';
import { EVENTS } from '../../data/events.data';
import { EventRegistration } from '../../components/event-registration/event-registration';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-event-details',
  imports: [
    EventRegistration,
    RouterLink,
    CurrencyPipe,
    DatePipe,
    LucideArrowLeft,
    LucideCalendarDays,
    LucideHeart,
    LucideMapPin,
    LucideTicket,
  ],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  readonly id = input.required<string>();
  readonly event = computed(() => EVENTS.find((event) => String(event.id) === this.id()));
  readonly favorites = inject(FavoritesService);
}
