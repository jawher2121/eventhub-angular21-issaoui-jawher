# EventHub

EventHub is an Angular 21 event catalog for students in and around Tunis. Search by title, category or venue, narrow the results to one category, and save events for later. The 12 sample events, their hosts, dates and prices are fictional.

![EventHub catalog with the first three events](docs/catalog.webp)

## Run locally

The project was built and tested with Node.js 24.22.2, npm 11.19.1, Angular 21.2.28, Angular CLI 21.2.34 and TypeScript 5.9.3. The lockfile pins the dependency tree. From the directory containing `package.json`, run

```sh
npm ci
npm start
```

Open [the catalog](http://localhost:4200/events). To use another port, run `npm start -- --host 127.0.0.1 --port 4211` and open [port 4211](http://127.0.0.1:4211/events). Stop the server with Ctrl+C.

| Command | Result |
| --- | --- |
| `npm test -- --watch=false` | Runs all 11 tests once with Vitest and jsdom. |
| `npm run build` | Writes the production site to `dist/eventhub-jawher-issaoui/browser/`. |

The app runs entirely in the browser. It requires no API, database, login or environment variables. Fonts, icons and artwork are served locally. If deployed to a static host, redirect requests for unknown paths to `index.html` so Angular can resolve deep links.

## How the application works

| Component | Responsibility |
| --- | --- |
| `App` | Holds the header, a skip-to-content button, the router outlet and the footer. |
| `Header` | Uses `routerLink` and `routerLinkActive` for navigation and shows the shared saved count. |
| `EventList` | Initializes a Signal from the local event array. A computed Signal combines the selected category, text query, saved status and order before rendering the cards. |
| `EventCard` | Receives an event and favorite status through `input()`. The heart emits the event ID through `output()`, while the title links to its details. |
| `EventDetails` | Receives the route ID through `withComponentInputBinding()` and displays the matching event or a missing-event message. |
| `EventRegistration` | Opens a registration demo for the selected event, validates sample contact details and updates the ticket total. |
| `About` | Introduces the student association’s guide and loads on demand with `loadComponent()`. |
| `NotFound` | Provides a way back to the catalog for unmatched URLs. |

### Data and state

- `src/app/data/events.data.ts` is the shared source for the list and details. Each event follows the `CampusEvent` interface. Dates are local wall times in Tunis and prices are in TND.
- `EventList` uses `@for` with `track event.id`, an `@empty` block, and `set()` for filter changes. Press **/** to focus search. Sort by earliest date, latest date, lowest price or title.
- `EventCard` binds the photo through `[src]`. It uses date, uppercase and currency pipes and an `@if` branch for free events.
- When a card emits an ID, the parent calls `FavoritesService.toggle()`. The service calls `update()` with a new Set, so the computed count and saved list refresh together. The details page uses the same service.
- Saved IDs persist under `eventhub.saved.v1` in localStorage for this browser and origin. If storage is blocked, saved events remain available until the page reloads. Switching host or port starts a separate list.

### Angular forms

The catalog uses a **template-driven form** for a single search field. In [event-list.html](src/app/pages/event-list/event-list.html), `name="query"` registers the input with the form and `[(ngModel)]="searchQuery"` binds the field to a writable Signal. Typing updates the computed results. Resetting the Signal clears the field. The component imports `FormsModule`.

The registration demo uses **Reactive Forms** for multiple fields with validation. [EventRegistration](src/app/components/event-registration/event-registration.ts) defines the `FormGroup`, its three `FormControl` instances and their validators. The [template](src/app/components/event-registration/event-registration.html) connects them using `[formGroup]` and `formControlName`. Invalid fields show feedback after blur, and submission stays disabled until the form is valid.

The ticket control emits each selection through the `valueChanges` Observable. `toSignal()` exposes the current quantity to `computed()`, which multiplies it by the event price. Closing the dialog clears all fields. The app never transmits or persists registration details, reserves seats or sends email.

## Live demonstration

| Action | Expected result |
| --- | --- |
| Open `/` | The app redirects to `/events`, highlights Explore and shows 12 cards across five categories. |
| Select Workshops and search for **clay** | Only Pottery & Clay Studio remains. |
| Replace the search with **basketball** | The page shows “No events available”. Reset filters restores all 12 events. |
| Sort by Latest first | A Sky Full of Signals moves to the top. |
| Save two events and refresh | The Saved counter stays at two. Open `/saved` and remove one. The card disappears and the count drops to one. |
| Click the Pottery & Clay Studio title | `/events/2` shows the time, venue, host, 25 TND price and description. Its heart updates the header count. |
| Open **Registration demo**. Enter **Alex Chen** for Name and **abc** for Email, then move focus to Tickets. | The email error appears and **Submit demo** stays disabled. |
| Correct the email to **alex@example.com** and select two tickets. | The total becomes 50 TND. Submit the demo, click Done and reopen it to see the cleared fields. |
| Open **Registration demo** for Rooftop Sessions. | The total stays Free for all ticket quantities. |
| Open `/events/999`, then `/missing` | The first URL displays an unavailable event. The second displays the 404 page. |
| Reload `/events` and open DevTools → Network → JS | Clear the log, click About and look for the new JavaScript chunk. Return to Explore and click About again. The loaded page code is reused. |
| Switch to a phone viewport | Cards stack into one column. Search, filters, sorting, details and saved events remain accessible. |

## More screenshots

### Event details

![Details for Pottery and Clay Studio with the event saved](docs/details.webp)

### About

![About page with a student meetup on a terrace](docs/about.webp)

### Mobile catalog

<img src="docs/mobile.webp" width="340" alt="Mobile catalog with category filters and the first event">

## Design and assets

Plus Jakarta Sans and Instrument Serif come from Fontsource. Icons come from Lucide. The original collage and illustrative event photos were generated with ImageGen and exported as WebP. See the [artwork notes and prompts](docs/artwork.md).
