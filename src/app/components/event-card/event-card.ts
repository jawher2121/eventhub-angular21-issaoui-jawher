import { Component, input, output } from '@angular/core';
import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideHeart, LucideArrowUpRight, LucideClock, LucideMapPin } from '@lucide/angular';
import { CampusEvent } from '../../models/event.model';

@Component({
  selector: 'app-event-card',
  imports: [
    RouterLink,
    DatePipe,
    CurrencyPipe,
    UpperCasePipe,
    LucideHeart,
    LucideArrowUpRight,
    LucideClock,
    LucideMapPin,
  ],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  readonly event = input.required<CampusEvent>();
  readonly isFavorite = input(false);
  readonly favoriteToggle = output<number>();
}
