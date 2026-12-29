import { Routes } from '@angular/router';
import { EventList } from './pages/event-list/event-list';
import { EventDetails } from './pages/event-details/event-details';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList, title: 'Explore events · EventHub' },
  { path: 'events/:id', component: EventDetails, title: 'Event details · EventHub' },
  {
    path: 'saved',
    component: EventList,
    data: { savedOnly: true },
    title: 'Saved events · EventHub',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: 'About · EventHub',
  },
  { path: '**', component: NotFound, title: 'Page not found · EventHub' },
];
