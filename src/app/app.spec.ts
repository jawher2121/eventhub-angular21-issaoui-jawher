import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { EventList } from './pages/event-list/event-list';
import { EventDetails } from './pages/event-details/event-details';
import { NotFound } from './pages/not-found/not-found';
import { FavoritesService } from './services/favorites.service';
import { EVENTS } from './data/events.data';

describe('EventHub', () => {
  let harness: RouterTestingHarness;
  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    harness = await RouterTestingHarness.create();
  });

  it('redirects to the full catalog and meets the dataset minimums', async () => {
    const page = await harness.navigateByUrl('/', EventList);
    expect(page.filteredEvents().length).toBeGreaterThanOrEqual(6);
    expect(new Set(EVENTS.map((e) => e.category)).size).toBeGreaterThanOrEqual(3);
    expect(EVENTS.filter((e) => !e.price).length).toBeGreaterThanOrEqual(2);
    expect(new Set(EVENTS.map((e) => e.id)).size).toBe(EVENTS.length);
    expect(harness.routeNativeElement?.querySelectorAll('article')).toHaveLength(EVENTS.length);
  });

  it('keeps the template-driven search field and the query Signal in sync', async () => {
    const list = await harness.navigateByUrl('/events', EventList);
    await harness.fixture.whenStable();
    const search = harness.routeNativeElement!.querySelector<HTMLInputElement>('#search')!;
    search.value = 'clay';
    search.dispatchEvent(new Event('input'));
    await harness.fixture.whenStable();
    expect(list.searchQuery()).toBe('clay');
    expect(list.filteredEvents().map((event) => event.id)).toEqual([2]);
    list.reset();
    await harness.fixture.whenStable();
    expect(search.value).toBe('');
  });

  it('combines filters, renders the empty block and resets the catalog', async () => {
    const page = await harness.navigateByUrl('/events', EventList);
    page.selectedCategory.set('Workshop');
    page.searchQuery.set('  CLAY ');
    expect(page.filteredEvents().map((e) => e.id)).toEqual([2]);
    page.searchQuery.set('basketball');
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('No events available');
    page.reset();
    expect(page.filteredEvents()).toHaveLength(EVENTS.length);
  });

  it('sorts a copy without changing the original event order', async () => {
    const page = await harness.navigateByUrl('/events', EventList);
    page.sortOrder.set('latest');
    expect(page.filteredEvents()[0].id).toBe(12);
    expect(EVENTS[0].id).toBe(1);
  });

  it('shares selections across card, details and saved pages', async () => {
    const list = await harness.navigateByUrl('/events', EventList);
    harness
      .routeNativeElement!.querySelector('button[aria-label^="Add to favorites"]')!
      .dispatchEvent(new MouseEvent('click'));
    expect(list.favorites.count()).toBe(1);
    const details = await harness.navigateByUrl('/events/1', EventDetails);
    expect(details.favorites.has(1)).toBe(true);
    const saved = await harness.navigateByUrl('/saved', EventList);
    expect(saved.filteredEvents().map((e) => e.id)).toEqual([1]);
    saved.toggleFavorite(1);
    expect(saved.favorites.count()).toBe(0);
    expect(saved.filteredEvents()).toHaveLength(0);
  });

  it('restores valid unique favorites and ignores stale IDs or malformed storage', () => {
    localStorage.setItem('eventhub.saved.v1', '[1,1,9000,"bad"]');
    expect(new FavoritesService().count()).toBe(1);
    localStorage.setItem('eventhub.saved.v1', '{bad json');
    expect(new FavoritesService().count()).toBe(0);
  });

  it('updates the details on a parameter change and handles invalid IDs', async () => {
    const page = await harness.navigateByUrl('/events/1', EventDetails);
    expect(page.event()?.title).toBe('Rooftop Sessions');
    await harness.navigateByUrl('/events/2', EventDetails);
    expect(page.event()?.id).toBe(2);
    await harness.navigateByUrl('/events/unknown', EventDetails);
    expect(page.event()).toBeUndefined();
  });

  it('distinguishes the wildcard page from a missing event', async () => {
    await harness.navigateByUrl('/unknown', NotFound);
    expect(harness.routeNativeElement?.textContent).toContain('Page not found');
  });
});
