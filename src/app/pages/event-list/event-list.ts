import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  LucideDynamicIcon,
  LucideLayoutGrid,
  LucidePalette,
  LucideMicVocal,
  LucideUsers,
  LucideVolleyball,
  LucideTrophy,
  LucideArrowUpDown,
  LucideChevronDown,
  LucideX,
  LucideSearch,
} from '@lucide/angular';
import { EventCard } from '../../components/event-card/event-card';
import { EVENTS } from '../../data/events.data';
import { Category } from '../../models/event.model';
import { FavoritesService } from '../../services/favorites.service';

type Filter = Category | 'All';

@Component({
  selector: 'app-event-list',
  imports: [
    FormsModule,
    EventCard,
    RouterLink,
    LucideDynamicIcon,
    LucideSearch,
    LucideChevronDown,
    LucideArrowUpDown,
    LucideX,
  ],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
  host: { '(document:keydown)': 'focusSearch($event)' },
})
export class EventList {
  readonly savedOnly = inject(ActivatedRoute).snapshot.data['savedOnly'] === true;
  readonly favorites = inject(FavoritesService);
  readonly events = signal(EVENTS);
  readonly selectedCategory = signal<Filter>('All');
  readonly searchQuery = signal('');
  readonly sortOrder = signal('soonest');
  readonly filters = [
    { category: 'All', label: 'All events', icon: LucideLayoutGrid },
    { category: 'Workshop', label: 'Workshops', icon: LucidePalette },
    { category: 'Talk', label: 'Talks', icon: LucideMicVocal },
    { category: 'Meetup', label: 'Meetups', icon: LucideUsers },
    { category: 'Sport', label: 'Sports', icon: LucideVolleyball },
    { category: 'Competition', label: 'Competitions', icon: LucideTrophy },
  ] as const;

  readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();
    const results = this.events().filter(
      (event) =>
        (!this.savedOnly || this.favorites.has(event.id)) &&
        (category === 'All' || category === event.category) &&
        [event.title, event.category, event.place].some((text) =>
          text.toLowerCase().includes(query),
        ),
    );
    const sort = this.sortOrder();
    return results.sort((a, b) => {
      if (sort === 'price') return a.price - b.price;
      if (sort === 'title') return a.title.localeCompare(b.title);
      return a.date.localeCompare(b.date) * (sort === 'latest' ? -1 : 1);
    });
  });

  toggleFavorite(id: number) {
    this.favorites.toggle(id);
  }

  reset() {
    this.selectedCategory.set('All');
    this.searchQuery.set('');
    this.sortOrder.set('soonest');
  }

  focusSearch(event: KeyboardEvent) {
    if (
      event.key === '/' &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !(event.target instanceof HTMLInputElement)
    ) {
      event.preventDefault();
      document.getElementById('search')?.focus();
    }
  }
}
