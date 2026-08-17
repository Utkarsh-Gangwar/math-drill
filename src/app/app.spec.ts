import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { LayoutService } from './layout/layout.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the side navigation and an outlet', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-sidebar')).toBeTruthy();
    expect(compiled.querySelector('router-outlet')).toBeTruthy();

    const links = Array.from(compiled.querySelectorAll('.nav__link')).map((link) =>
      link.getAttribute('href'),
    );
    expect(links).toEqual(['/', '/squares', '/cubes', '/fractions']);
  });

  it('should collapse and expand the navigation', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const layout = TestBed.inject(LayoutService);
    const before = layout.collapsed();

    layout.toggle();
    fixture.detectChanges();

    expect(layout.collapsed()).toBe(!before);
    const shell = fixture.nativeElement.querySelector('.shell') as HTMLElement;
    expect(shell.classList.contains('shell--collapsed')).toBe(!before);
  });
});
