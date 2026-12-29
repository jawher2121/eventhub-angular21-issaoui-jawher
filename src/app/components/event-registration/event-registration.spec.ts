import { TestBed } from '@angular/core/testing';
import { EVENTS } from '../../data/events.data';
import { EventRegistration } from './event-registration';

describe('EventRegistration', () => {
  function setup(eventId = 2) {
    const fixture = TestBed.createComponent(EventRegistration);
    fixture.componentRef.setInput(
      'event',
      EVENTS.find((event) => event.id === eventId),
    );
    fixture.detectChanges();
    return fixture;
  }

  it('blocks invalid submissions and only displays errors after interaction', () => {
    const fixture = setup();
    const registration = fixture.componentInstance;
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('#name-error')?.textContent?.trim()).toBe('');
    registration.form.patchValue({ name: '   ', email: 'bad-address' });
    registration.submit();
    fixture.detectChanges();
    expect(registration.completed()).toBe(false);
    expect(root.querySelector('#name-error')?.textContent).toContain('Enter a name');
    expect(root.querySelector('#email-error')?.textContent).toContain('valid email');
    expect(root.querySelector<HTMLButtonElement>('button[type=submit]')?.disabled).toBe(true);
  });

  it('recalculates the total, validates ticket limits and clears the demo on reset', () => {
    const registration = setup().componentInstance;
    registration.form.setValue({ name: 'Alex', email: 'alex@example.com', tickets: 2 });
    expect(registration.form.valid).toBe(true);
    expect(registration.total()).toBe(50);
    registration.controls.tickets.setValue(5);
    expect(registration.form.invalid).toBe(true);
    registration.controls.tickets.setValue(0);
    expect(registration.form.invalid).toBe(true);
    registration.controls.tickets.setValue(3);
    registration.submit();
    expect(registration.completed()).toBe(true);
    registration.reset();
    expect(registration.form.getRawValue()).toEqual({ name: '', email: '', tickets: 1 });
    expect(registration.form.untouched).toBe(true);
    expect(registration.completed()).toBe(false);
    expect(registration.total()).toBe(25);
  });

  it('keeps admission free when the ticket count changes for a free event', () => {
    const registration = setup(1).componentInstance;
    registration.controls.tickets.setValue(4);
    expect(registration.total()).toBe(0);
  });
});
