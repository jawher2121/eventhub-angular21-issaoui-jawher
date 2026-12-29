import { computed, Injectable, signal } from '@angular/core';
import { EVENTS } from '../data/events.data';

const key = 'eventhub.saved.v1';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly ids = signal(this.load());
  readonly count = computed(() => this.ids().size);

  has(id: number) {
    return this.ids().has(id);
  }

  toggle(id: number) {
    this.ids.update((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    try {
      localStorage.setItem(key, JSON.stringify([...this.ids()]));
    } catch {
      // Storage may be disabled. Favorites still work during this visit.
    }
  }

  private load(): Set<number> {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
      if (Array.isArray(saved)) {
        return new Set(EVENTS.map((event) => event.id).filter((id) => saved.includes(id)));
      }
    } catch {
      // Ignore unavailable storage or malformed data.
    }
    return new Set();
  }
}
